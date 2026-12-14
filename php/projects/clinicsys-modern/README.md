# ClinicSys Modern

A role-based clinic appointment system in PHP and MySQL. Patients book appointments and see their records. Doctors and nurses manage visits, vitals, diagnoses, and referrals. Administrators manage users, staff, inventory, and settings.

Project presentation: [clinicsys.html](clinicsys.html)

## Features

| Role | Capabilities |
|---|---|
| Patient | Register, book appointments, view medical history and payments |
| Doctor | Dashboard, appointments, diagnoses, referrals, patient records |
| Nurse | Dashboard, tasks, recording vitals |
| Administrator | Manage users and staff, inventory, payments, system logs, clinic settings |

Passwords are stored with `password_hash()` (bcrypt). Login uses `password_verify()`. Accounts created before this change, which stored plaintext passwords, are upgraded to hashes the first time their owner logs in.

## Stack

- PHP 8.1 (Apache), `mysqli` with prepared statements
- MySQL 8.0 (`schema.sql` creates the tables; `seed_users.sql` loads demo accounts)
- Docker Compose for local use, Kubernetes manifests for cluster use
- phpMyAdmin for database administration (localhost only in Compose; cluster-internal in Kubernetes)

## Run locally with Docker

```bash
cp .env.example .env        # then set real values for every variable
docker compose up --build
```

- Application: http://localhost:8080
- phpMyAdmin: http://127.0.0.1:8081

The schema and demo accounts load on the first start only. To reset the database, run `docker compose down -v` and start again.

## Run tests

With the stack running:

```bash
BASE=http://localhost:8080 bash auth_smoke.sh
```

The script checks a seeded login, a wrong password, registration, a password containing special characters, and rejection of a short password.

## Run on Kubernetes

```bash
cp k8s-secret.example.yaml k8s-secret.yaml   # set real values; never commit it
kubectl apply -f k8s-secret.yaml
kubectl apply -f k8s-mysql-deployment.yaml -f k8s-mysql-service.yaml
kubectl apply -f k8s-phpmyadmin-deployment.yaml -f k8s-phpmyadmin-service.yaml
kubectl apply -f k8s-clinic-app-deployment.yaml -f k8s-clinic-app-service.yaml
```

The database schema is not loaded automatically in the cluster. Load it with `schema.sql` (and `seed_users.sql` for demo accounts) after the MySQL pod is running.

## Files

```
index.php              login
register.php           self-registration
dashboard.php          routes each role to its dashboard
*_dashboard.php        role dashboards
db.php                 database connection
header.php, footer.php page layout
functions.php          shared helpers
style.css              styles (dashboard_style.css for dashboards)
animations.js          page animations
schema.sql             tables
seed_users.sql         demo accounts (hashed passwords)
Dockerfile, docker-compose.yml, .env.example
k8s-*.yaml             Kubernetes manifests and secret template
auth_smoke.sh          authentication smoke test
clinicsys.html         project presentation
```

## Status

- Authentication, role-based dashboards, appointments, records, payments, and inventory are implemented.
- Password storage is fixed as described above.
- Planned: a single-page interface, real-time updates, AI-assisted triage, and automated CI/CD checks.
