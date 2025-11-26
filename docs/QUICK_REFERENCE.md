# Quick Reference Guide

Quick commands and reminders for working with both DevOps Todo API projects.

## 🚀 Common Commands

### PostgreSQL Version

```bash
# Navigate to project
cd devops-todo-app-postgres/app

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your database credentials

# Run database migration
npm run migrate

# Start development server (with hot reload)
npm run dev

# Start production server
npm start

# Run tests
npm test

# Lint code
npm run lint
npm run lint:fix
```

### DynamoDB Version

```bash
# Navigate to project
cd devops-todo-app-dynamodb/app

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Configure AWS credentials

# Create DynamoDB table
npm run setup-table

# Start development server
npm run dev

# Start production server
npm start

# Run tests
npm test

# Lint code
npm run lint
npm run lint:fix
```

## 🗄️ Database Commands

### PostgreSQL

```bash
# Connect to PostgreSQL
psql -U postgres

# List databases
\l

# Connect to database
\c tododb

# List tables
\dt

# View todos table
SELECT * FROM todos;

# View table structure
\d todos

# Exit psql
\q

# Create database
psql -U postgres -c "CREATE DATABASE tododb;"

# Drop database (careful!)
psql -U postgres -c "DROP DATABASE tododb;"

# Backup database
pg_dump -U postgres tododb > backup.sql

# Restore database
psql -U postgres tododb < backup.sql
```

### DynamoDB (AWS CLI)

```bash
# Configure AWS CLI
aws configure

# List tables
aws dynamodb list-tables

# Describe table
aws dynamodb describe-table --table-name todos

# Scan all items (view all todos)
aws dynamodb scan --table-name todos

# Get specific item
aws dynamodb get-item \
  --table-name todos \
  --key '{"id":{"S":"your-uuid-here"}}'

# Delete table (careful!)
aws dynamodb delete-table --table-name todos

# Get table item count
aws dynamodb describe-table \
  --table-name todos \
  --query 'Table.ItemCount'
```

### DynamoDB Local (Docker)

```bash
# Run DynamoDB Local
docker run -p 8000:8000 amazon/dynamodb-local

# List tables (local)
aws dynamodb list-tables --endpoint-url http://localhost:8000

# Scan table (local)
aws dynamodb scan \
  --table-name todos \
  --endpoint-url http://localhost:8000
```

## 🐳 Docker Commands (Your Tasks)

### Basic Docker Commands

```bash
# Build image
docker build -t todo-api .

# Run container
docker run -p 3000:3000 todo-api

# Run with environment variables
docker run -p 3000:3000 --env-file .env todo-api

# View running containers
docker ps

# View all containers
docker ps -a

# Stop container
docker stop <container_id>

# Remove container
docker rm <container_id>

# View logs
docker logs <container_id>

# Follow logs
docker logs -f <container_id>

# Execute command in container
docker exec -it <container_id> /bin/sh
```

### Docker Compose Commands

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs

# Follow logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild images
docker-compose build

# Rebuild and start
docker-compose up --build

# View running services
docker-compose ps

# Execute command in service
docker-compose exec api npm run migrate
```

## ☁️ AWS Commands

### AWS CLI Setup

```bash
# Configure AWS credentials
aws configure
# Enter:
# - AWS Access Key ID
# - AWS Secret Access Key
# - Default region (e.g., us-east-1)
# - Output format (json)

# Verify configuration
aws sts get-caller-identity

# List available regions
aws ec2 describe-regions --output table
```

### ECR (Container Registry)

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin \
  <account_id>.dkr.ecr.us-east-1.amazonaws.com

# Create repository
aws ecr create-repository --repository-name todo-api

# List repositories
aws ecr describe-repositories

# Tag image for ECR
docker tag todo-api:latest \
  <account_id>.dkr.ecr.us-east-1.amazonaws.com/todo-api:latest

# Push to ECR
docker push <account_id>.dkr.ecr.us-east-1.amazonaws.com/todo-api:latest

# List images in repository
aws ecr list-images --repository-name todo-api
```

### ECS Commands

```bash
# List clusters
aws ecs list-clusters

# List services in cluster
aws ecs list-services --cluster todo-api-cluster

# List tasks
aws ecs list-tasks --cluster todo-api-cluster

# Describe service
aws ecs describe-services \
  --cluster todo-api-cluster \
  --services todo-api-service

# Update service (force new deployment)
aws ecs update-service \
  --cluster todo-api-cluster \
  --service todo-api-service \
  --force-new-deployment

# View task logs
aws logs tail /ecs/todo-api --follow
```

### RDS Commands (PostgreSQL Version)

```bash
# List DB instances
aws rds describe-db-instances

# Get instance details
aws rds describe-db-instances \
  --db-instance-identifier todo-api-db

# Stop instance (saves costs)
aws rds stop-db-instance \
  --db-instance-identifier todo-api-db

# Start instance
aws rds start-db-instance \
  --db-instance-identifier todo-api-db

# Create snapshot
aws rds create-db-snapshot \
  --db-instance-identifier todo-api-db \
  --db-snapshot-identifier todo-api-backup-$(date +%Y%m%d)
```

## 🏗️ Terraform Commands (Your Tasks)

```bash
# Navigate to terraform directory
cd terraform

# Initialize Terraform
terraform init

# Validate configuration
terraform validate

# Format code
terraform fmt

# Plan changes (dry run)
terraform plan

# Apply changes
terraform apply

# Apply without confirmation prompt
terraform apply -auto-approve

# View current state
terraform show

# List resources
terraform state list

# View specific resource
terraform state show aws_ecs_cluster.main

# Output values
terraform output

# Destroy infrastructure (careful!)
terraform destroy

# Destroy specific resource
terraform destroy -target=aws_ecs_service.app

# Import existing resource
terraform import aws_dynamodb_table.todos todos

# Refresh state
terraform refresh

# Create workspace (for different environments)
terraform workspace new production
terraform workspace select production
```

## 🔧 Ansible Commands (Your Tasks)

```bash
# Navigate to ansible directory
cd ansible

# Test inventory
ansible-inventory -i inventory/development --list

# Ping all hosts
ansible all -m ping -i inventory/development

# Run playbook
ansible-playbook playbooks/setup-server.yml

# Run with specific inventory
ansible-playbook playbooks/deploy-app.yml \
  -i inventory/production

# Run with verbose output
ansible-playbook playbooks/setup-server.yml -v
ansible-playbook playbooks/setup-server.yml -vvv # Very verbose

# Check playbook syntax
ansible-playbook playbooks/setup-server.yml --syntax-check

# Dry run (check mode)
ansible-playbook playbooks/setup-server.yml --check

# Run specific tags
ansible-playbook playbooks/setup-server.yml --tags docker

# Skip specific tags
ansible-playbook playbooks/setup-server.yml --skip-tags monitoring

# Limit to specific hosts
ansible-playbook playbooks/deploy-app.yml --limit webserver1
```

## 🧪 Testing Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- tests/todo.test.js

# Test API endpoints (using curl)
./test-api.sh  # See API_TESTING_GUIDE.md

# Load testing with Apache Bench
ab -n 1000 -c 10 http://localhost:3000/api/todos

# Load testing with autocannon (install: npm i -g autocannon)
autocannon -c 10 -d 30 http://localhost:3000/api/todos
```

## 📊 Monitoring Commands

### View Logs

```bash
# Application logs (local)
npm start | tee app.log

# Docker logs
docker-compose logs -f api

# AWS ECS logs
aws logs tail /ecs/todo-api --follow

# CloudWatch Logs
aws logs tail /aws/ecs/todo-api-cluster --follow --format short
```

### Check Resources

```bash
# Check disk space
df -h

# Check memory usage
free -h

# Check running processes
ps aux | grep node

# Check port usage
lsof -i :3000

# Check Docker resource usage
docker stats

# Check system load
top
htop  # If installed
```

### AWS Cost Monitoring

```bash
# Get current month costs
aws ce get-cost-and-usage \
  --time-period Start=$(date -d "month ago" +%Y-%m-01),End=$(date +%Y-%m-%d) \
  --granularity MONTHLY \
  --metrics BlendedCost

# Set up billing alert (via AWS Console)
# AWS Console → Billing → Budgets → Create Budget
```

## 🔒 Security Commands

### Check for Secrets

```bash
# Search for potential secrets in code
grep -r "password\|secret\|key" . --exclude-dir=node_modules

# Check git history for secrets
git log -p | grep -i "password\|secret\|key"

# Use git-secrets (install first)
git secrets --scan

# Audit npm packages
npm audit

# Fix vulnerabilities
npm audit fix
```

### Update Dependencies

```bash
# Check outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm update express

# Update to latest (breaking changes possible)
npm install express@latest
```

## 🆘 Troubleshooting Commands

### Application Issues

```bash
# Check if port is in use
lsof -i :3000

# Kill process on port
kill -9 $(lsof -t -i:3000)

# Check node processes
ps aux | grep node

# Clear node cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Database Issues

```bash
# PostgreSQL: Check if running
pg_isready

# PostgreSQL: View active connections
psql -U postgres -c "SELECT * FROM pg_stat_activity;"

# DynamoDB: Test connection
aws dynamodb list-tables

# DynamoDB: Check endpoint
echo $DYNAMODB_ENDPOINT
```

### Docker Issues

```bash
# Remove all stopped containers
docker container prune

# Remove all unused images
docker image prune

# Remove all unused volumes
docker volume prune

# Remove everything (careful!)
docker system prune -a

# Check Docker disk usage
docker system df

# Restart Docker daemon
# Mac: Click Docker icon → Restart
# Linux: sudo systemctl restart docker
```

### AWS Issues

```bash
# Verify credentials
aws sts get-caller-identity

# Check region
aws configure get region

# Test connectivity
aws dynamodb list-tables

# Clear AWS CLI cache
rm -rf ~/.aws/cli/cache/
```

## 📝 Git Commands

```bash
# Initialize repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# View status
git status

# View commit history
git log --oneline

# Create branch
git checkout -b feature/docker-setup

# Switch branch
git checkout main

# Push to GitHub
git remote add origin https://github.com/username/repo.git
git push -u origin main

# Pull latest changes
git pull

# View differences
git diff

# Undo changes
git checkout -- filename

# Reset to last commit (careful!)
git reset --hard HEAD
```

## 🔑 Environment Variables

### PostgreSQL Version

```bash
# Required
export NODE_ENV=development
export PORT=3000
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=tododb
export DB_USER=postgres
export DB_PASSWORD=your_password
```

### DynamoDB Version

```bash
# Required
export NODE_ENV=development
export PORT=3000
export AWS_REGION=us-east-1
export DYNAMODB_TABLE_NAME=todos

# Optional (if not using IAM roles)
export AWS_ACCESS_KEY_ID=your_key
export AWS_SECRET_ACCESS_KEY=your_secret

# Optional (for DynamoDB Local)
export DYNAMODB_ENDPOINT=http://localhost:8000
```

## 📚 Useful Resources Quick Links

- [Node.js Docs](https://nodejs.org/docs/)
- [Express Guide](https://expressjs.com/en/guide/routing.html)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [DynamoDB Guide](https://docs.aws.amazon.com/dynamodb/)
- [Docker Docs](https://docs.docker.com/)
- [Terraform Docs](https://www.terraform.io/docs)
- [Ansible Docs](https://docs.ansible.com/)
- [AWS CLI Docs](https://docs.aws.amazon.com/cli/)

## 💡 Pro Tips

### Aliases

Add to your `~/.bashrc` or `~/.zshrc`:

```bash
# Project navigation
alias cdpg='cd ~/Desktop/devops-projects/devops-todo-app-postgres'
alias cddb='cd ~/Desktop/devops-projects/devops-todo-app-dynamodb'

# Docker shortcuts
alias dc='docker-compose'
alias dcu='docker-compose up -d'
alias dcd='docker-compose down'
alias dcl='docker-compose logs -f'

# AWS shortcuts
alias awswho='aws sts get-caller-identity'
alias awslogin='aws ecr get-login-password | docker login --username AWS --password-stdin'

# Git shortcuts
alias gs='git status'
alias ga='git add'
alias gc='git commit -m'
alias gp='git push'
```

### Quick Tests

```bash
# Test if API is running
curl -s http://localhost:3000/health | jq .success

# Quick todo count
curl -s http://localhost:3000/api/todos/stats | jq .data.total

# Watch API logs
tail -f app.log | grep ERROR
```

---

**Bookmark this file for quick reference while working on the projects!** 🚀
