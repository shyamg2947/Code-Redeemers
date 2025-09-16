# 🐙 GitHub Repository Setup

Follow these steps to push your DocuQuery AI Backend to GitHub.

## 📋 Prerequisites

- GitHub account
- Git installed locally
- Repository ready to push

## 🚀 Push to GitHub

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click "New repository" or go to [https://github.com/new](https://github.com/new)
3. Fill in repository details:
   - **Repository name**: `dockquery-backend`
   - **Description**: `AI-Powered Document Query and Analysis System with Insurance Policy Intelligence`
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

### Step 2: Connect Local Repository to GitHub

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/dockquery-backend.git

# Verify remote was added
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Verify Upload

1. Go to your GitHub repository
2. Verify all files are uploaded:
   - ✅ `README.md` - Main documentation
   - ✅ `package.json` - Dependencies
   - ✅ `server.js` - Express server
   - ✅ `api/v1/hackrx/run.js` - Main API handler
   - ✅ `public/index.html` - Frontend interface
   - ✅ `.env.example` - Environment template
   - ✅ `LICENSE` - MIT License
   - ✅ `CONTRIBUTING.md` - Contribution guidelines
   - ✅ `CHANGELOG.md` - Version history
   - ✅ `DEPLOYMENT.md` - Deployment guide
   - ✅ `setup.sh` - Setup script

## 🔧 Repository Settings

### Enable GitHub Pages (Optional)

1. Go to repository Settings
2. Scroll to "Pages"
3. Select source: "Deploy from a branch"
4. Branch: `main`, folder: `/public`
5. Your frontend will be available at: `https://YOUR_USERNAME.github.io/dockquery-backend/`

### Set Repository Topics

Add these topics to help others discover your project:
- `ai`
- `document-analysis`
- `insurance`
- `gemini-ai`
- `nodejs`
- `express`
- `api`
- `backend`

### Enable Security Features

1. **Dependabot**: Go to Security > Dependabot > Enable
2. **Code scanning**: Enable CodeQL analysis
3. **Secret scanning**: Enable for API keys detection

## 🏷️ Create First Release

### Tag Current Version

```bash
# Create and push version tag
git tag -a v3.0.0 -m "🚀 Initial release: DocuQuery AI Backend v3.0.0"
git push origin v3.0.0
```

### Create GitHub Release

1. Go to repository "Releases"
2. Click "Create a new release"
3. Tag: `v3.0.0`
4. Title: `DocuQuery AI Backend v3.0.0`
5. Description: Copy from `CHANGELOG.md`
6. Publish release

## 🔐 Environment Secrets

For deployment, add these secrets in repository settings:

1. Go to Settings > Secrets and variables > Actions
2. Add repository secrets:
   - `GEMINI_API_KEY` - Your Gemini AI API key
   - `VERCEL_TOKEN` - For Vercel deployment
   - `VERCEL_ORG_ID` - Your Vercel organization ID
   - `VERCEL_PROJECT_ID` - Your Vercel project ID

## 📊 Repository Analytics

### Insights to Monitor

- **Traffic**: Views and clones
- **Community**: Issues, PRs, discussions
- **Security**: Vulnerability alerts
- **Actions**: CI/CD pipeline status

### GitHub Badges

Add these to your README:

```markdown
![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/dockquery-backend)
![GitHub forks](https://img.shields.io/github/forks/YOUR_USERNAME/dockquery-backend)
![GitHub issues](https://img.shields.io/github/issues/YOUR_USERNAME/dockquery-backend)
![GitHub license](https://img.shields.io/github/license/YOUR_USERNAME/dockquery-backend)
```

## 🤝 Community Setup

### Issue Templates

Create `.github/ISSUE_TEMPLATE/`:

1. **Bug Report** template
2. **Feature Request** template
3. **Question** template

### Pull Request Template

Create `.github/pull_request_template.md`

### Code of Conduct

GitHub will suggest adding a `CODE_OF_CONDUCT.md`

## 🔄 Continuous Integration

The repository includes GitHub Actions workflow in `.github/workflows/`:

- **Tests**: Run on every PR
- **Deploy**: Deploy to Vercel on main branch
- **Security**: Dependency scanning

## 📱 Social Integration

### Share Your Project

- **Twitter**: Share with hashtags `#AI #DocumentAnalysis #NodeJS`
- **LinkedIn**: Post about your project
- **Dev.to**: Write a blog post about the development process
- **Reddit**: Share in relevant subreddits

### README Improvements

Consider adding:
- Demo GIF or screenshots
- Live demo link
- Architecture diagram
- Performance benchmarks

## 🎯 Next Steps

After pushing to GitHub:

1. **Deploy to Vercel**: Connect repository for automatic deployments
2. **Set up monitoring**: Use services like Sentry or LogRocket
3. **Create documentation site**: Use GitHub Pages or GitBook
4. **Add tests**: Implement comprehensive test suite
5. **Community building**: Engage with users and contributors

## 🆘 Troubleshooting

### Common Issues

**Permission denied (publickey)**
```bash
# Generate SSH key
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"

# Add to SSH agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_rsa

# Add public key to GitHub
cat ~/.ssh/id_rsa.pub
# Copy output and add to GitHub SSH keys
```

**Repository already exists**
```bash
# If you need to overwrite
git push -f origin main
```

**Large file issues**
```bash
# Remove large files from history
git filter-branch --force --index-filter 'git rm --cached --ignore-unmatch large-file.zip' --prune-empty --tag-name-filter cat -- --all
```

---

🎉 **Congratulations!** Your DocuQuery AI Backend is now live on GitHub!

Repository URL: `https://github.com/YOUR_USERNAME/dockquery-backend`