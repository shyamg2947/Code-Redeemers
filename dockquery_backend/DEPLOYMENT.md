# 🚀 Deployment Guide

This guide covers different deployment options for DocuQuery AI Backend.

## 🌐 Vercel (Recommended)

Vercel provides the easiest deployment experience with built-in serverless functions.

### Prerequisites
- Vercel account
- GitHub repository
- Gemini API key

### Deploy Steps

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

4. **Set Environment Variables**
   ```bash
   vercel env add GEMINI_API_KEY
   # Enter your Gemini API key when prompted
   ```

5. **Redeploy with Environment Variables**
   ```bash
   vercel --prod
   ```

### Automatic Deployment

Connect your GitHub repository to Vercel for automatic deployments:

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Set environment variables in the dashboard
5. Deploy

## 🐳 Docker Deployment

### Dockerfile

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Create uploads directory
RUN mkdir -p uploads logs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

# Start server
CMD ["npm", "start"]
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  docuquery-backend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - GEMINI_API_KEY=${GEMINI_API_KEY}
    volumes:
      - ./uploads:/app/uploads
      - ./logs:/app/logs
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### Deploy with Docker

```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## ☁️ Cloud Platforms

### AWS Lambda

1. **Install Serverless Framework**
   ```bash
   npm i -g serverless
   ```

2. **Create `serverless.yml`**
   ```yaml
   service: docuquery-backend
   
   provider:
     name: aws
     runtime: nodejs18.x
     region: us-east-1
     
   functions:
     api:
       handler: api/v1/hackrx/run.handler
       events:
         - http:
             path: /{proxy+}
             method: ANY
             cors: true
   ```

3. **Deploy**
   ```bash
   serverless deploy
   ```

### Google Cloud Functions

1. **Install gcloud CLI**
2. **Deploy function**
   ```bash
   gcloud functions deploy docuquery-backend \
     --runtime nodejs18 \
     --trigger-http \
     --allow-unauthenticated \
     --set-env-vars GEMINI_API_KEY=your_key
   ```

### Azure Functions

1. **Install Azure CLI**
2. **Create function app**
   ```bash
   az functionapp create \
     --resource-group myResourceGroup \
     --consumption-plan-location westeurope \
     --runtime node \
     --runtime-version 18 \
     --functions-version 4 \
     --name docuquery-backend
   ```

## 🖥️ Traditional Hosting

### VPS/Dedicated Server

1. **Setup Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Clone and Setup**
   ```bash
   git clone https://github.com/your-username/dockquery-backend.git
   cd dockquery-backend
   npm install --production
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Process Manager (PM2)**
   ```bash
   npm i -g pm2
   pm2 start server.js --name docuquery-backend
   pm2 startup
   pm2 save
   ```

### Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔐 SSL/HTTPS Setup

### Let's Encrypt with Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

### Cloudflare (Recommended)

1. Add your domain to Cloudflare
2. Update nameservers
3. Enable SSL/TLS encryption
4. Set SSL/TLS mode to "Full (strict)"

## 📊 Monitoring & Logging

### Production Logging

Update your production environment:

```bash
# .env
LOG_LEVEL=warn
LOG_FILE_PATH=/var/log/docuquery/app.log
```

### Health Monitoring

Set up monitoring for:
- `/health` endpoint
- Response times
- Error rates
- Memory usage

### Example monitoring script:

```bash
#!/bin/bash
# health-check.sh

URL="https://yourdomain.com/health"
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" $URL)

if [ $RESPONSE -eq 200 ]; then
    echo "Service is healthy"
else
    echo "Service is down (HTTP $RESPONSE)"
    # Send alert (email, Slack, etc.)
fi
```

## 🔧 Environment Variables

### Required Variables

```bash
GEMINI_API_KEY=your_gemini_api_key
NODE_ENV=production
```

### Optional Variables

```bash
PORT=3000
JWT_SECRET=your_jwt_secret
DEFAULT_RATE_LIMIT=1000
MAX_FILE_SIZE=10485760
ALLOWED_ORIGINS=https://yourdomain.com
```

## 🚨 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
lsof -ti:3000 | xargs kill -9
```

**Permission Denied**
```bash
sudo chown -R $USER:$USER /path/to/project
```

**Out of Memory**
```bash
# Increase Node.js memory limit
node --max-old-space-size=4096 server.js
```

### Logs Location

- **Development**: Console output
- **Production**: `/var/log/docuquery/`
- **Docker**: `docker logs container_name`
- **PM2**: `pm2 logs docuquery-backend`

## 📈 Performance Optimization

### Production Optimizations

1. **Enable Compression**
   ```javascript
   app.use(compression());
   ```

2. **Set Process Limits**
   ```bash
   ulimit -n 65536  # File descriptors
   ```

3. **Use Clustering**
   ```javascript
   const cluster = require('cluster');
   const numCPUs = require('os').cpus().length;
   
   if (cluster.isMaster) {
     for (let i = 0; i < numCPUs; i++) {
       cluster.fork();
     }
   } else {
     require('./server.js');
   }
   ```

### CDN Setup

Use Cloudflare or AWS CloudFront for:
- Static asset caching
- Global distribution
- DDoS protection
- SSL termination

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test
      
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
        vercel-args: '--prod'
```

## 📝 Deployment Checklist

- [ ] Environment variables configured
- [ ] SSL certificate installed
- [ ] Domain DNS configured
- [ ] Health checks working
- [ ] Monitoring set up
- [ ] Backups configured
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] CORS properly set
- [ ] Error logging working

---

For additional help, check our [troubleshooting guide](README.md#troubleshooting) or create an issue on GitHub.