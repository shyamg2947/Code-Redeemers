# Contributing to DocuQuery AI Backend

Thank you for your interest in contributing to DocuQuery AI Backend! This document provides guidelines and instructions for contributing to the project.

## 🤝 How to Contribute

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When creating a bug report, include:

- **Clear description** of the issue
- **Steps to reproduce** the problem
- **Expected behavior** vs actual behavior
- **Environment details** (Node.js version, OS, etc.)
- **Error messages** or logs if applicable

### Suggesting Enhancements

Enhancement suggestions are welcome! Please include:

- **Clear description** of the enhancement
- **Use case** or problem it solves
- **Proposed implementation** (if you have ideas)
- **Examples** of similar features in other projects

### Pull Requests

1. **Fork** the repository
2. **Create a feature branch** from `main`
3. **Make your changes** following our coding standards
4. **Add tests** for new functionality
5. **Update documentation** as needed
6. **Submit a pull request**

## 🛠️ Development Setup

### Prerequisites

- Node.js >= 18.0.0
- npm >= 8.0.0
- Git
- Google Gemini API key (for testing)

### Local Development

1. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/dockquery-backend.git
   cd dockquery-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Run tests**
   ```bash
   npm test
   ```

## 📝 Coding Standards

### Code Style

- Use **ES6+** features where appropriate
- Follow **camelCase** for variables and functions
- Use **PascalCase** for classes and constructors
- Use **UPPER_SNAKE_CASE** for constants
- Maximum line length: **100 characters**
- Use **semicolons** consistently
- Use **single quotes** for strings (except when avoiding escaping)

### File Organization

```
api/
├── v1/
│   └── hackrx/
│       └── run.js          # Main API handler
├── middleware/             # Custom middleware
├── utils/                  # Utility functions
└── tests/                  # API tests

public/
└── index.html              # Frontend interface

docs/                       # Additional documentation
config/                     # Configuration files
scripts/                    # Build and deployment scripts
```

### Commit Messages

Use the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(api): add document preview endpoint
fix(auth): resolve API key validation issue
docs(readme): update installation instructions
```

## 🧪 Testing Guidelines

### Writing Tests

- Write tests for all new features
- Maintain test coverage above 80%
- Use descriptive test names
- Group related tests using `describe` blocks
- Use `beforeEach`/`afterEach` for setup/cleanup

### Test Structure

```javascript
describe('API Endpoint', () => {
  beforeEach(() => {
    // Setup
  });

  describe('POST /process-query', () => {
    it('should return analysis result for valid input', async () => {
      // Test implementation
    });

    it('should return 400 for invalid query', async () => {
      // Test implementation
    });
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📚 Documentation

### API Documentation

- Document all endpoints using JSDoc comments
- Include request/response examples
- Specify required parameters and headers
- Document error responses

### Code Documentation

```javascript
/**
 * Processes insurance policy queries using AI analysis
 * @param {string} query - Natural language query
 * @param {string} documentText - Policy document content
 * @param {Object} userDetails - Extracted user information
 * @returns {Promise<Object>} Analysis result with decision and justification
 */
const processQuery = async (query, documentText, userDetails) => {
  // Implementation
};
```

### README Updates

- Update README for new features
- Include setup instructions for new dependencies
- Add usage examples for new APIs
- Update troubleshooting section

## 🚀 Release Process

### Version Numbering

We follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

### Release Checklist

- [ ] Update version in `package.json`
- [ ] Update `CHANGELOG.md`
- [ ] Run full test suite
- [ ] Update documentation
- [ ] Create release PR
- [ ] Tag release after merge
- [ ] Deploy to production

## 🏷️ Issue Labels

We use the following labels to categorize issues:

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `question` - Further information is requested
- `wontfix` - This will not be worked on
- `duplicate` - This issue already exists
- `invalid` - This doesn't seem right

## 🔒 Security

### Reporting Security Issues

**Do not create public issues for security vulnerabilities.**

Instead, email us at: security@docuquery-ai.com

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### Security Best Practices

- Never commit API keys or secrets
- Use environment variables for configuration
- Validate all user inputs
- Follow OWASP security guidelines
- Keep dependencies updated

## 💬 Community

### Code of Conduct

We are committed to providing a welcoming and inclusive environment. Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

### Getting Help

- **GitHub Issues**: Bug reports and feature requests
- **Discussions**: Questions and general discussion
- **Email**: contact@docuquery-ai.com

### Recognition

Contributors will be recognized in:
- README contributors section
- Release notes
- Annual contributor reports

## 📄 License

By contributing to DocuQuery AI Backend, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to DocuQuery AI Backend! 🙏