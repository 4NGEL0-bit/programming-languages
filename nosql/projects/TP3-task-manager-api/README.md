# TP3: Task Manager API

REST API on Node.js and MongoDB, with a full GitLab CI/CD pipeline.

## Stack

- **Node.js 20** and Express
- **MongoDB 7** and Mongoose
- **Docker**, multi-stage build
- **GitLab CI/CD**, five stages

## Run locally

```bash
# With Docker Compose (recommended)
docker-compose up --build

# Without Docker
npm install
npm run dev   # needs a local MongoDB
```

## API endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /health | Health check |
| GET | /api/tasks | All tasks |
| GET | /api/tasks/:id | One task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

### Example: POST /api/tasks

```json
{
  "title": "My task",
  "description": "Optional description",
  "priority": "high",
  "status": "todo"
}
```

## GitLab CI/CD pipeline

| Stage | Job | Description |
|-------|-----|-------------|
| build | build-job | `npm ci` |
| test | test-job | Jest with coverage |
| security | security-dependencies-scan | `npm audit` |
| security | security-secrets-scan | TruffleHog (allowed to fail) |
| build-image | build-image | Docker build and push |
| deploy-staging | deploy-staging | Deploy over SSH |

## GitLab variables to set

In **Settings → CI/CD → Variables**:

| Variable | Description |
|----------|-------------|
| `CI_REGISTRY_USER` | Set by GitLab |
| `CI_REGISTRY_PASSWORD` | Set by GitLab |
| `STAGING_SSH_PRIVATE_KEY` | Private SSH key for the staging server |
| `STAGING_HOST` | IP or domain of the staging server |
| `STAGING_USER` | SSH user |
| `STAGING_MONGO_URI` | MongoDB URI for staging |
