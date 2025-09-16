# 🚀 DocuQuery AI Backend

An advanced AI-powered document analysis system specifically designed for insurance policy processing and document querying. Built with Node.js, Express, and Google's Gemini AI.

![Version](https://img.shields.io/badge/version-3.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### 🤖 AI-Powered Analysis
- **Gemini AI Integration**: Advanced document understanding and analysis
- **Insurance Domain Expertise**: Specialized knowledge of insurance policies, claims, and regulations
- **Natural Language Processing**: Process complex queries in plain English
- **Confidence Scoring**: AI-generated confidence levels for each analysis

### 🔐 Security & Authentication
- **API Key Management**: Secure API key-based authentication
- **Rate Limiting**: Per-key rate limiting with customizable limits
- **CORS Protection**: Configurable cross-origin resource sharing
- **Input Validation**: Comprehensive request validation and sanitization

### 📄 Document Processing
- **Multi-Format Support**: PDF, DOC, DOCX, and TXT files
- **Text Extraction**: Automated text extraction from various document formats
- **Document Preview**: Real-time document preview in the frontend
- **File Upload API**: Secure file upload with size and type validation

### 📊 Advanced Analytics
- **Processing Metadata**: Detailed processing time and request tracking
- **Domain Rule Validation**: Insurance-specific rule validation
- **Risk Assessment**: Automated risk factor identification
- **Waiting Period Analysis**: Automatic waiting period calculations

## 🛠️ Installation

### Prerequisites
- Node.js >= 18.0.0
- npm >= 8.0.0
- Google Gemini API key

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/dockquery-backend.git
   cd dockquery-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Configure your Gemini API key**
   ```bash
   # In .env file
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Backend API: http://localhost:3000
   - Frontend Interface: http://localhost:3000 (serves static files)
   - API Status: http://localhost:3000/api/status

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `GEMINI_API_KEY` | Google Gemini AI API key | ✅ | - |
| `PORT` | Server port | ❌ | 3000 |
| `NODE_ENV` | Environment mode | ❌ | development |
| `JWT_SECRET` | JWT signing secret | ❌ | auto-generated |
| `DEFAULT_RATE_LIMIT` | Default API rate limit | ❌ | 1000 |
| `MAX_FILE_SIZE` | Max upload file size (bytes) | ❌ | 10485760 |
| `ALLOWED_ORIGINS` | CORS allowed origins | ❌ | * |

### API Keys

The system comes with pre-configured API keys for testing:

- **Live Key**: `hk_live_1a2b3c4d5e6f7g8h9i0j` (1000 req/hour)
- **Test Key**: `hk_test_9z8y7x6w5v4u3t2s1r0q` (100 req/hour)

## 📡 API Endpoints

### Core Endpoints

#### POST /process-query
Process a document query with AI analysis.

**Headers:**
```
Content-Type: application/json
X-API-Key: your_api_key_here
```

**Request Body:**
```json
{
  "query": "46-year-old male, knee surgery in Pune, 3-month-old insurance policy",
  "documentText": "Insurance policy document content..."
}
```

**Response:**
```json
{
  "decision": "APPROVED",
  "confidence": 0.85,
  "amount": 150000,
  "justification": [
    {
      "decision": "APPROVED",
      "clause": "Procedure covered under general medical benefits"
    }
  ],
  "metadata": {
    "request_id": "req_1234567890",
    "processing_time_ms": 2341,
    "model_used": "gemini-pro"
  }
}
```

#### POST /upload
Upload and process document files.

**Form Data:**
- `document`: File (PDF, DOC, DOCX, TXT)

**Response:**
```json
{
  "success": true,
  "fileId": "doc_1234567890",
  "fileName": "policy.pdf",
  "extractedText": "Document content...",
  "fileSize": 1024000
}
```

### Utility Endpoints

#### GET /health
Health check endpoint.

#### GET /api/status
API status and feature information.

#### POST /generate-api-key
Generate new API keys (development only).

## 🔐 Authentication

### API Key Format
API keys follow the format: `hk_{environment}_{32_hex_chars}`

- `hk_live_*` - Production keys
- `hk_test_*` - Development/testing keys

### Using API Keys

**Header Method (Recommended):**
```bash
curl -H "X-API-Key: hk_live_1a2b3c4d5e6f7g8h9i0j" \
     -H "Content-Type: application/json" \
     -d '{"query":"test","documentText":"content"}' \
     http://localhost:3000/process-query
```

**Bearer Token Method:**
```bash
curl -H "Authorization: Bearer hk_live_1a2b3c4d5e6f7g8h9i0j" \
     -H "Content-Type: application/json" \
     -d '{"query":"test","documentText":"content"}' \
     http://localhost:3000/process-query
```

## 📊 Rate Limiting

Rate limits are enforced per API key:

- **Live Keys**: 1000 requests/hour
- **Test Keys**: 100 requests/hour

Rate limit headers are included in responses:
- `X-RateLimit-Limit`: Total limit
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Reset time

## 🏗️ Project Structure

```
dockquery-backend/
├── api/
│   └── v1/
│       └── hackrx/
│           └── run.js          # Main API handler
├── public/
│   └── index.html              # Frontend interface
├── uploads/                    # Temporary file uploads
├── logs/                       # Application logs
├── server.js                   # Express server
├── package.json                # Dependencies
├── vercel.json                 # Vercel deployment config
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variables**
   ```bash
   vercel env add GEMINI_API_KEY
   ```

### Traditional Hosting

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   NODE_ENV=production npm start
   ```

## 🧪 Testing

### Manual Testing

1. **Test API Health**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Test Document Processing**
   ```bash
   curl -X POST http://localhost:3000/process-query \
        -H "Content-Type: application/json" \
        -H "X-API-Key: hk_test_9z8y7x6w5v4u3t2s1r0q" \
        -d '{
          "query": "Test query for 30-year-old patient",
          "documentText": "Sample insurance policy document content for testing purposes."
        }'
   ```

3. **Test File Upload**
   ```bash
   curl -X POST http://localhost:3000/upload \
        -F "document=@sample-policy.pdf"
   ```

### Automated Testing

```bash
npm test
```

## 🎯 Use Cases

### Insurance Companies
- **Policy Analysis**: Automated policy document analysis
- **Claim Processing**: AI-powered claim validation
- **Risk Assessment**: Intelligent risk factor identification
- **Compliance Checking**: Regulatory compliance validation

### Healthcare Providers
- **Coverage Verification**: Real-time insurance coverage checks
- **Pre-authorization**: Automated pre-auth request processing
- **Claim Submission**: Streamlined claim submission process

### Legal Firms
- **Document Review**: Automated legal document analysis
- **Contract Analysis**: AI-powered contract understanding
- **Compliance Auditing**: Regulatory compliance checking

## 🔧 Advanced Configuration

### Custom Insurance Rules

Edit the `INSURANCE_RULES` object in `api/v1/hackrx/run.js`:

```javascript
const INSURANCE_RULES = {
    waitingPeriods: {
        'joint surgery': 24,        // months
        'cardiac procedures': 36,
        'pre-existing conditions': 48,
        // Add your custom rules
    },
    maxCoverageAmounts: {
        'knee replacement': 200000,  // INR
        'hip replacement': 250000,
        // Add your custom amounts
    }
};
```

### Custom AI Prompts

Modify the `createEnhancedPrompt` function to customize AI behavior:

```javascript
const createEnhancedPrompt = (query, documentText, userDetails) => {
    return `Your custom prompt template...`;
};
```

## 📈 Monitoring

### Built-in Logging
- Request/response logging with Morgan
- Error logging with Winston
- Performance metrics tracking

### Health Monitoring
```bash
# Check server health
curl http://localhost:3000/health

# Check API status
curl http://localhost:3000/api/status
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Common Issues

**Issue: "Gemini API key not configured"**
- Solution: Add `GEMINI_API_KEY` to your `.env` file

**Issue: "Rate limit exceeded"**
- Solution: Wait for rate limit reset or use a different API key

**Issue: "File upload failed"**
- Solution: Check file size (<10MB) and format (PDF, DOC, DOCX, TXT)

### Getting Help

- 📧 Email: support@docuquery-ai.com
- 💬 GitHub Issues: [Create an issue](https://github.com/your-username/dockquery-backend/issues)
- 📚 Documentation: [Wiki](https://github.com/your-username/dockquery-backend/wiki)

## 🔮 Roadmap

- [ ] **Database Integration**: PostgreSQL/MongoDB support
- [ ] **Real-time Processing**: WebSocket support for live updates
- [ ] **Multi-language Support**: Support for multiple languages
- [ ] **Advanced Analytics**: Detailed analytics dashboard
- [ ] **Machine Learning**: Custom ML model training
- [ ] **Enterprise Features**: SSO, audit logs, advanced security

---

**Built with ❤️ by the DocuQuery AI Team**

*Empowering intelligent document analysis with cutting-edge AI technology.*