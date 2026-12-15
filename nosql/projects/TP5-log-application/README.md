# TP5: logviewer

A log viewer backed by MongoDB. The app lists log files, streams them, stores entries in a `logs` collection (indexed by timestamp, level and file), and serves filtered queries and counts by level.

- `app/`: Express server and web page. Set `MONGO_URI` to point at MongoDB.
- `k8s/`: Kubernetes manifests for the app, its service, a ConfigMap, the MongoDB service, and a secret template (`mongo-secret.example.yaml`).
- `namespace.yaml`: the namespace.
- `iac/main.tf`: Terraform for the namespace, MongoDB secret, volume claim, StatefulSet and service, and the app deployment and service. Replace the `REPLACE_WITH_SECRET` placeholders before applying.

## Run the app

```bash
cd app
npm install
MONGO_URI=mongodb://localhost:27017/logviewer npm start
```

## Deploy

The Terraform and Kubernetes files need your own cluster. `.gitlab-ci.yml` builds and pushes the image to ECR, runs Terraform, and applies `k8s/`.
