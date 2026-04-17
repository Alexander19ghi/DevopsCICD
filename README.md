# Node.js REST API with Complete CI/CD Pipeline

A complete Node.js REST API with automated testing, Docker containerization, and GitHub Actions CI/CD pipeline.

## Project Structure

```
├── __tests__/              # Test files
├── .github/
│   └── workflows/          # GitHub Actions workflows
├── server.js               # Main Express server
├── package.json            # Dependencies and scripts
├── Dockerfile              # Docker image configuration
├── docker-compose.yml      # Docker Compose configuration
├── jest.config.js          # Jest testing configuration
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## Features

- ✅ RESTful API with Express.js
- ✅ Unit and integration tests with Jest
- ✅ Docker containerization
- ✅ GitHub Actions CI/CD pipeline
- ✅ Automated testing on push/PR
- ✅ Automated Docker image building
- ✅ Automated deployment configuration

## API Endpoints

### Health Check
- **GET** `/health` - Server health status

### Items Management
- **GET** `/api/items` - Get all items
- **GET** `/api/items/:id` - Get item by ID
- **POST** `/api/items` - Create new item
- **PUT** `/api/items/:id` - Update item
- **DELETE** `/api/items/:id` - Delete item

## Local Development

### Prerequisites
- Node.js 18+
- Docker (optional)
- Git

### Setup

1. Clone the repository
```bash
git clone <your-repo-url>
cd nodejs-rest-api
```

2. Install dependencies
```bash
npm install
```

3. Create .env file
```bash
cp .env.example .env
```

4. Start development server
```bash
npm run dev
```

5. Run tests
```bash
npm test
```

## Docker

### Build and Run Locally

```bash
# Build image
docker build -t nodejs-rest-api:latest .

# Run container
docker run -p 3000:3000 nodejs-rest-api:latest
```

### Using Docker Compose

```bash
# Build and start services
docker-compose up --build

# Stop services
docker-compose down
```

## GitHub Actions CI/CD Pipeline

The CI/CD pipeline automatically:

1. **On Push**: 
   - Runs tests
   - Builds Docker image
   - Pushes to registry (if configured)

2. **On Pull Request**:
   - Runs tests
   - Code analysis

### Workflow Triggers
- Push to main branch
- Pull requests to main branch
- Manual trigger (workflow_dispatch)

## Environment Variables

```env
PORT=3000
NODE_ENV=development
```

## Testing

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test file
npm test -- __tests__/server.test.js
```

## CI/CD Pipeline Configuration

The GitHub Actions workflow is configured in `.github/workflows/cicd.yml` and includes:

- Node.js setup and dependency installation
- Automated testing with coverage
- Docker image building and tagging
- Deployment configuration

## License

ISC

## Author

DevOps Engineer

## Support

For issues and questions, please open an issue in the repository.
