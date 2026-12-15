# TP2: marksync with Terraform and Kubernetes

The marksync application from TP1, with a `/health` endpoint, deployed through infrastructure as code.

- `application terraform/aws-staging/`: Terraform for an AWS staging host (VPC, public subnet, internet gateway, route table, security group, generated key pair and EC2 instance).
- `k8deployment.yml`: Kubernetes deployment. Replace `YOUR_NAMESPACE` with your GitLab namespace; the pipeline substitutes the built image automatically.

## Run

```bash
npm install
npm start
```

## Pipeline

`.gitlab-ci.yml` runs build, tests, secret and dependency scans, a Docker image build, a Terraform staging deploy and a Kubernetes deploy. AWS and registry credentials come from GitLab CI/CD variables.

This project has no database.
