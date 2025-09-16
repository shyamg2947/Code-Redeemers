// server.js
// Express server for local development and testing
// Production deployment uses Vercel serverless functions

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

// Load environment variables
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security and performance middleware
app.use(helmet({
    contentSecurityPolicy: false, // Disable for development
    crossOriginEmbedderPolicy: false
}));
app.use(compression());
app.use(morgan('combined'));

// CORS configuration
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:8080', 'http://127.0.0.1:5500', '*'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-API-Key'],
    credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files
app.use(express.static('public'));

// File upload configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.pdf', '.doc', '.docx', '.txt'];
        const fileExt = path.extname(file.originalname).toLowerCase();
        
        if (allowedTypes.includes(fileExt)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only PDF, DOC, DOCX, and TXT files are allowed.'));
        }
    }
});

// Import the main handler
const handler = require('./api/v1/hackrx/run.js').default;

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '3.0.0',
        uptime: process.uptime()
    });
});

// API status endpoint
app.get('/api/status', (req, res) => {
    res.json({
        service: 'DocuQuery AI Backend',
        version: '3.0.0',
        status: 'operational',
        endpoints: {
            'POST /process-query': 'Main document analysis endpoint',
            'POST /upload': 'File upload endpoint',
            'GET /health': 'Health check endpoint'
        },
        features: [
            'AI-powered document analysis',
            'Insurance policy processing',
            'API key authentication',
            'Rate limiting',
            'Multi-format document support'
        ]
    });
});

// File upload endpoint
app.post('/upload', upload.single('document'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                error: 'No file uploaded',
                message: 'Please select a document to upload'
            });
        }

        const file = req.file;
        const filePath = file.path;
        let extractedText = '';

        // Extract text based on file type
        if (file.mimetype === 'application/pdf') {
            const pdfParse = require('pdf-parse');
            const dataBuffer = fs.readFileSync(filePath);
            const pdfData = await pdfParse(dataBuffer);
            extractedText = pdfData.text;
        } else if (file.mimetype.includes('word') || file.originalname.endsWith('.docx')) {
            const mammoth = require('mammoth');
            const result = await mammoth.extractRawText({ path: filePath });
            extractedText = result.value;
        } else if (file.mimetype === 'text/plain') {
            extractedText = fs.readFileSync(filePath, 'utf8');
        }

        // Clean up uploaded file
        fs.unlinkSync(filePath);

        res.json({
            success: true,
            fileId: `doc_${Date.now()}`,
            fileName: file.originalname,
            fileSize: file.size,
            extractedText: extractedText.substring(0, 1000) + '...', // Preview
            fullText: extractedText // Full text for processing
        });

    } catch (error) {
        console.error('File upload error:', error);
        res.status(500).json({
            error: 'Upload failed',
            message: error.message
        });
    }
});

// Main document processing endpoint
app.post('/process-query', async (req, res) => {
    try {
        await handler(req, res);
    } catch (error) {
        console.error('Handler error:', error);
        res.status(500).json({
            error: 'Processing failed',
            message: 'Internal server error occurred during document processing'
        });
    }
});

// API key generation endpoint (for development)
app.post('/generate-api-key', async (req, res) => {
    try {
        const { generateNewApiKey } = require('./api/v1/hackrx/run.js');
        await generateNewApiKey(req, res);
    } catch (error) {
        console.error('API key generation error:', error);
        res.status(500).json({
            error: 'Key generation failed',
            message: error.message
        });
    }
});

// Catch-all for undefined routes
app.use('*', (req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested endpoint does not exist',
        availableEndpoints: [
            'POST /process-query',
            'POST /upload',
            'GET /health',
            'GET /api/status'
        ]
    });
});

// Global error handler
app.use((error, req, res, next) => {
    console.error('Global error handler:', error);
    
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                error: 'File too large',
                message: 'File size must be less than 10MB'
            });
        }
    }
    
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'An unexpected error occurred'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
🚀 DocuQuery AI Backend Server Started
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on: http://localhost:${PORT}
🌐 Frontend URL: http://localhost:${PORT}
📋 API Status: http://localhost:${PORT}/api/status
💚 Health Check: http://localhost:${PORT}/health
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔑 Environment: ${process.env.NODE_ENV || 'development'}
🤖 Gemini API: ${process.env.GEMINI_API_KEY ? '✅ Configured' : '❌ Missing'}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `);
});

module.exports = app;