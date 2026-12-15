# NoSQL Security

An interactive NoSQL course lab, a showcase of operator injection, and five course projects built on Node.js, three of them on MongoDB.

## Interactive lab

[`lab.html`](lab.html) is a self-contained lab that runs in any modern browser. Seven lessons cover the document model, `find`, query operators, updates, operator injection, its mitigation, and secrets handling. Each lesson ends with an exercise checked against its expected output, and a short quiz closes the course. Progress is saved in the browser and shows on the [hub](../index.html).

The runner is a small stand-in for the mongo shell, not a database. It supports `find`, `findOne`, `countDocuments`, `insertOne`, `updateOne` with `$set`, `deleteOne`, and the operators `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in` and `$nin`.

## Showcase

[`nosql.html`](nosql.html) follows one login request through the client, a type-check guard, the server and the database. It shows how an operator object such as `{"$ne": null}` bypasses a password check, and how rejecting non-string values stops it. It also includes a document-count model of collection scans against index scans, three detection signatures tested on ten hand-labelled request lines, a severity filter over a small security log, and a query console.

## Projects

| Folder | What it is | Database |
|---|---|---|
| [`TP1-application`](projects/TP1-application/) | marksync: real-time Markdown editing over Socket.IO, with a GitLab CI pipeline (build, tests, secret and dependency scans, Docker image, deploy) | none |
| [`TP2-todo-app`](projects/TP2-todo-app/) | The marksync app with a `/health` endpoint, a Terraform configuration for an AWS staging host, and a Kubernetes deployment | none |
| [`TP3-task-manager-api`](projects/TP3-task-manager-api/) | Task REST API with Mongoose, Jest tests, Docker Compose and a CI pipeline | MongoDB |
| [`TP4-application-SOC-lite`](projects/TP4-application-SOC-lite/) | SOC dashboard: Express API with JWT login and role checks, and a React frontend for logs and incidents | MongoDB |
| [`TP5-log-application`](projects/TP5-log-application/) | logviewer: reads log files into MongoDB and queries them, with Kubernetes manifests and Terraform for the namespace, MongoDB and the app | MongoDB |

Each project folder has its own README with run instructions.

## Secrets

Credentials are not stored in this repository.

- `TP4-application-SOC-lite/backend/.env.example` and `TP5-log-application/k8s/mongo-secret.example.yaml` are templates to copy and fill in.
- `TP5-log-application/iac/main.tf` uses placeholders for the MongoDB password and connection string.
- The CI pipelines read registry, AWS and SSH credentials from GitLab CI/CD variables.
- TP4's seed script creates demo users with the password `123456`, for local use only.

`.gitignore` excludes `.env` files, real Kubernetes secret files, Terraform state and `node_modules`.
