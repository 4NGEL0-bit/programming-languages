# NoSQL Security

Five hands-on labs on NoSQL databases and their security, from a Markdown sync app to a log viewer deployed on Kubernetes.

## Contents

| Folder | Lab | What it is |
|---|---|---|
| [`projects/TP1-application`](projects/TP1-application/) | TP1 | marksync: Markdown sync over Socket.IO |
| [`projects/TP2-todo-app`](projects/TP2-todo-app/) | TP2 | Todo app with a Terraform configuration for an AWS staging host |
| [`projects/TP3-task-manager-api`](projects/TP3-task-manager-api/) | TP3 | Task manager REST API on MongoDB, with tests and Docker Compose |
| [`projects/TP4-application-SOC-lite`](projects/TP4-application-SOC-lite/) | TP4 | SOC-lite: React frontend and Express/Mongoose backend with JWT authentication |
| [`projects/TP5-log-application`](projects/TP5-log-application/) | TP5 | logviewer on Kubernetes, with Terraform for the namespace, MongoDB and deployment |

## Course page and presentation

- [`lab.html`](lab.html): a NoSQL course that compares SQL and document databases, covers query operators, shows operator injection and its mitigation, and explains secrets handling. It runs in any browser. The runner is a small stand-in for the mongo shell, not a database.
- [`presentation.html`](presentation.html): a short slide deck on the five labs. Use the arrow keys to move between slides.

## Secrets

Credentials are not stored in this repository. Each lab that needs them ships an example file instead:

- `projects/TP4-application-SOC-lite/backend/.env.example`
- `projects/TP5-log-application/k8s/mongo-secret.example.yaml`
- `projects/TP5-log-application/iac/main.tf` uses a placeholder for the database password

`.gitignore` excludes `.env` files, real Kubernetes secret files, Terraform state, and `node_modules`.

## Running a lab

Each project has its own `package.json`. Run `npm install` and then `npm start` inside its folder. TP3 includes a `docker-compose.yml`. TP5 needs a Kubernetes cluster and the Terraform configuration in its `iac/` folder.
