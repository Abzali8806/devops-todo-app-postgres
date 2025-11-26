# DevOps Todo API - PostgreSQL Version

A comprehensive DevOps learning project featuring a REST API built with Node.js/Express and PostgreSQL, designed to help you gain hands-on experience with the full DevOps lifecycle.

## 🎯 Learning Objectives

This project will help you learn:
- **Backend Development**: Node.js, Express, PostgreSQL
- **Containerization**: Docker, Docker Compose
- **CI/CD**: GitHub Actions
- **Infrastructure as Code**: Terraform for AWS ECS
- **Configuration Management**: Ansible
- **Cloud Services**: AWS (ECS, RDS, ALB, ECR)
- **Database Management**: PostgreSQL with proper migrations

## 📋 Project Overview

### Technology Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL 15
- **ORM/Driver**: node-postgres (pg)
- **Validation**: express-validator
- **Security**: Helmet, CORS
- **Testing**: Jest, Supertest

### Architecture

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│     ALB     │  (Application Load Balancer)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  ECS Tasks  │  (Docker Containers)
│   Express   │
│     API     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│     RDS     │  (PostgreSQL)
│  Database   │
└─────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 15+
- Git

### Local Development Setup

1. **Clone the Repository**
   ```bash
   cd devops-todo-app-postgres
   ```

2. **Install Dependencies**
   ```bash
   cd app
   npm install
   ```

3. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your PostgreSQL credentials:
   ```env
   NODE_ENV=development
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=tododb
   DB_USER=postgres
   DB_PASSWORD=your_password
   ```

4. **Set Up Database**

   Create the database:
   ```bash
   psql -U postgres
   CREATE DATABASE tododb;
   \q
   ```

5. **Run Migrations**
   ```bash
   npm run migrate
   ```

6. **Start the Server**
   ```bash
   npm start       # Production
   npm run dev     # Development with hot reload
   ```

7. **Verify It's Running**
   ```bash
   curl http://localhost:3000/health
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### Health Check
```http
GET /health
```
Returns the health status of the API.

**Response:**
```json
{
  "success": true,
  "message": "API is running",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development"
}
```

#### Get All Todos
```http
GET /api/todos
```

**Query Parameters:**
- `completed` (optional): Filter by completion status (`true` or `false`)
- `priority` (optional): Filter by priority (`low`, `medium`, `high`)

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Learn Docker",
      "description": "Complete Docker tutorial",
      "completed": false,
      "priority": "high",
      "due_date": null,
      "created_at": "2024-01-15T10:00:00.000Z",
      "updated_at": "2024-01-15T10:00:00.000Z"
    }
  ]
}
```

#### Get Single Todo
```http
GET /api/todos/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Docker",
    "description": "Complete Docker tutorial",
    "completed": false,
    "priority": "high",
    "due_date": null,
    "created_at": "2024-01-15T10:00:00.000Z",
    "updated_at": "2024-01-15T10:00:00.000Z"
  }
}
```

#### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "title": "Learn Kubernetes",
  "description": "Study Kubernetes basics",
  "priority": "medium",
  "due_date": "2024-12-31T23:59:59.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "Learn Kubernetes",
    "description": "Study Kubernetes basics",
    "completed": false,
    "priority": "medium",
    "due_date": "2024-12-31T23:59:59.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Update Todo
```http
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Learn Kubernetes Advanced",
  "completed": true,
  "priority": "high"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "Learn Kubernetes Advanced",
    "completed": true,
    "priority": "high",
    "updated_at": "2024-01-15T11:00:00.000Z"
  }
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

#### Get Statistics
```http
GET /api/todos/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total": "10",
    "completed": "4",
    "pending": "6",
    "high_priority": "2",
    "medium_priority": "5",
    "low_priority": "3"
  }
}
```

## 🧪 Testing

Run the test suite:
```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
```

## 📖 Database Schema

### Todos Table

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| title | VARCHAR(255) | Todo title (required) |
| description | TEXT | Detailed description |
| completed | BOOLEAN | Completion status (default: false) |
| priority | VARCHAR(20) | Priority level (low/medium/high) |
| due_date | TIMESTAMP | Due date (optional) |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

**Indexes:**
- Primary key on `id`
- Index on `completed`
- Index on `priority`

**Triggers:**
- Automatic `updated_at` timestamp update

## 🛠️ Development Guide

### Project Structure

```
app/
├── src/
│   ├── config/
│   │   ├── database.js       # PostgreSQL connection config
│   │   └── migrate.js        # Database migration script
│   ├── controllers/
│   │   └── todoController.js # Request handlers
│   ├── models/
│   │   └── Todo.js           # Todo data model
│   ├── routes/
│   │   └── todoRoutes.js     # API routes
│   ├── middleware/
│   │   └── errorHandler.js   # Error handling
│   └── index.js              # Application entry point
├── tests/
│   └── todo.test.js          # Test suite
├── package.json
└── .env.example
```

### Adding New Features

1. **Add Database Schema**: Update `migrate.js`
2. **Create Model**: Add methods in `models/`
3. **Create Controller**: Add handler in `controllers/`
4. **Define Routes**: Add endpoint in `routes/`
5. **Add Tests**: Write tests in `tests/`
6. **Update Documentation**: Update this README

### Code Style

This project follows the Airbnb JavaScript Style Guide. Run linter:
```bash
npm run lint        # Check for issues
npm run lint:fix    # Auto-fix issues
```

## 🐳 Docker (Your Task)

This section is for you to complete! You'll need to create:

### Files to Create:
1. `Dockerfile` - Multi-stage build for the Node.js app
2. `docker-compose.yml` - Orchestrate app + PostgreSQL
3. `.dockerignore` - Optimize build context

### Hints:
- Use Node.js 18 Alpine for smaller image size
- Create a non-root user for security
- Use multi-stage builds to reduce final image size
- PostgreSQL official image: `postgres:15-alpine`
- Don't forget health checks!

### Expected Result:
```bash
docker-compose up -d
# App runs on http://localhost:3000
# PostgreSQL on localhost:5432
```

## ☁️ AWS Deployment (Your Task)

### Prerequisites:
- AWS Account with Free Tier
- AWS CLI configured
- Terraform installed

### Infrastructure to Create:

#### 1. Terraform Configuration
You'll need to create Terraform files for:
- **VPC**: Public/private subnets across 2 AZs
- **RDS PostgreSQL**: db.t3.micro instance
- **ECS Cluster**: Fargate launch type
- **ALB**: Application Load Balancer
- **ECR**: Container registry
- **IAM Roles**: ECS task execution role

#### 2. Cost Optimization
- Use `db.t3.micro` for RDS (Free Tier eligible)
- Single NAT Gateway for development
- ECS Fargate: 0.5 vCPU, 1GB memory
- Enable Auto Scaling (min: 1, max: 3)

### Deployment Steps (Overview):

1. **Build and Push Docker Image**
   ```bash
   # Build image
   docker build -t todo-api .

   # Tag for ECR
   docker tag todo-api:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/todo-api:latest

   # Push to ECR
   docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/todo-api:latest
   ```

2. **Deploy Infrastructure with Terraform**
   ```bash
   cd terraform
   terraform init
   terraform plan
   terraform apply
   ```

3. **Run Database Migrations**
   ```bash
   # Connect to ECS task and run migrations
   aws ecs execute-command \
     --cluster todo-api-cluster \
     --task <task-id> \
     --command "npm run migrate"
   ```

4. **Access Your API**
   ```bash
   # Get ALB DNS name from Terraform output
   terraform output alb_dns_name

   # Test the API
   curl http://<alb-dns-name>/health
   ```

### Cost Estimate (4 hours total over a week):

| Service | Cost |
|---------|------|
| ECS Fargate (0.5 vCPU, 1GB) | $0.16 |
| RDS db.t3.micro | $0.07 (or FREE with Free Tier) |
| Application Load Balancer | $0.15 |
| NAT Gateway | $0.18 |
| **Total** | **~$0.56** (or ~$0.49 with Free Tier) |

💡 **Free Tier Benefits:**
- RDS: 750 hours/month free for 12 months
- ECS: 750 Fargate hours/month free for 12 months
- ALB: 750 hours/month free for 12 months

## 🤖 CI/CD (Your Task)

### GitHub Actions Workflow to Create:

Create `.github/workflows/deploy.yml` with:
1. **Build**: Run tests, lint code
2. **Docker**: Build and push to ECR
3. **Deploy**: Update ECS service with new image

### Workflow Triggers:
- Push to `main` branch
- Pull requests (run tests only)

### Secrets to Configure:
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `ECR_REPOSITORY`

## 🔧 Ansible (Your Task)

### Configuration Management Tasks:

Create Ansible playbooks for:
1. **Server Setup**: Install Docker, AWS CLI
2. **Security**: Configure firewall, SSH hardening
3. **Monitoring**: Set up CloudWatch agent
4. **Application**: Deploy and configure the app

### Example Structure:
```
ansible/
├── playbooks/
│   ├── setup-server.yml
│   └── deploy-app.yml
├── roles/
│   ├── docker/
│   ├── security/
│   └── monitoring/
└── inventory/
    ├── development
    └── production
```

## 📊 Monitoring & Logs

### Application Logs
- Morgan HTTP request logs
- Console logs for debugging
- Error tracking with stack traces

### AWS CloudWatch (To Configure)
- ECS container logs
- RDS database metrics
- ALB access logs
- Custom metrics for API endpoints

### Metrics to Track:
- Request latency
- Error rates
- Database connection pool
- CPU/Memory usage

## 🔒 Security Best Practices

### Implemented:
✅ Helmet for security headers
✅ CORS configuration
✅ Input validation with express-validator
✅ SQL injection prevention (parameterized queries)
✅ Non-root Docker user
✅ Environment variable secrets

### To Implement (Your Task):
- [ ] Rate limiting
- [ ] API authentication (JWT)
- [ ] HTTPS/TLS certificates
- [ ] AWS WAF rules
- [ ] Security group restrictions
- [ ] Database encryption at rest

## 🐛 Troubleshooting

### Common Issues:

#### Database Connection Failed
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT version();"

# Verify connection details in .env
# Check if database exists
psql -U postgres -l
```

#### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

#### Migrations Not Running
```bash
# Drop and recreate database
psql -U postgres
DROP DATABASE tododb;
CREATE DATABASE tododb;
\q

# Run migrations again
npm run migrate
```

## 📈 Performance Optimization

### Database Optimization:
- Indexes on frequently queried columns
- Connection pooling (max 20 connections)
- Prepared statements for common queries

### Application Optimization:
- Compression middleware
- Response caching (implement as needed)
- Efficient database queries

### Infrastructure Optimization:
- Auto-scaling based on CPU/memory
- CDN for static assets (if added)
- Database read replicas (for production)

## 📝 Next Steps

Once you've completed this PostgreSQL version:

1. ✅ Test locally with PostgreSQL
2. 📦 Create Docker configuration
3. ☁️ Deploy to AWS with Terraform
4. 🔄 Set up CI/CD pipeline
5. 🔧 Configure with Ansible
6. 📊 Add monitoring and alerting
7. 🔒 Implement additional security features
8. 📖 Compare with DynamoDB version

## 🤝 Learning Resources

### PostgreSQL:
- [PostgreSQL Official Docs](https://www.postgresql.org/docs/)
- [Node-postgres Guide](https://node-postgres.com/)

### Docker:
- [Docker Official Tutorial](https://docs.docker.com/get-started/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

### AWS:
- [AWS Free Tier](https://aws.amazon.com/free/)
- [ECS Documentation](https://docs.aws.amazon.com/ecs/)
- [RDS PostgreSQL Guide](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html)

### Terraform:
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [ECS Terraform Examples](https://github.com/terraform-aws-modules/terraform-aws-ecs)

### Ansible:
- [Ansible Documentation](https://docs.ansible.com/)
- [Ansible AWS Guide](https://docs.ansible.com/ansible/latest/scenario_guides/guide_aws.html)

## 📄 License

MIT License - Feel free to use this project for learning purposes.

## 🙋 Questions?

This is a learning project! If you get stuck:
1. Check the troubleshooting section
2. Review the AWS documentation
3. Experiment and learn from errors
4. Document your learnings

Good luck with your DevOps journey! 🚀
