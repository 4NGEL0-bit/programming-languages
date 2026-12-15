# ClinicSys Modern

A role-based clinic appointment system in PHP and MySQL. Patients register, book appointments and see their payments. Nurses check patients in. Doctors complete visits and record diagnoses. Administrators manage users, staff, payments and clinic settings.

Project presentation: [clinicsys.html](clinicsys.html)

## Features

| Role | Working now | In development |
|---|---|---|
| Patient | Register, book and cancel appointments, view payments | Medical history, summary download |
| Nurse | Today's appointments: check-in, mark ready for the doctor | Vitals, task list, inventory |
| Doctor | Own appointments, mark a visit completed, add and edit diagnoses | Referrals, patient records |
| Administrator | Users and staff, all appointments, payments, clinic settings | System logs |

Pages marked "in development" open and show a notice; their features are not built yet.

## Security

- Passwords are stored with `password_hash()` (bcrypt) and checked with `password_verify()`. Accounts created before this change, which stored plaintext passwords, are upgraded to hashes the first time their owner logs in. The session ID is regenerated at login.
- Every POST form carries a per-session CSRF token. `functions.php` rejects any POST without a valid token before the page runs.
- Deleting users and changing appointment status are POST requests only. Status changes follow per-role rules: nurses check patients in, doctors complete their own visits, patients cancel their own scheduled appointments, and administrators cancel any open appointment.
- Each page checks the role before showing anything. Payments are visible only to the patient they belong to and to administrators.
- All SQL that takes user input uses prepared statements.
- In the Docker image, errors are logged instead of shown, and session cookies are HttpOnly and SameSite=Lax.

## Stack

- PHP 8.3 (Apache), `mysqli` with prepared statements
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

Demo accounts (local use only): `admin@clinicsys.com` / `admin123`, `doctor.carter@clinicsys.com` / `doctor123`, `nurse.johnson@clinicsys.com` / `nurse123`, `john.doe@example.com` / `patient123`.

## Run tests

With the stack running on a fresh database:

```bash
BASE=http://localhost:8080 bash smoke_test.sh
```

The script runs 14 checks: seeded login, wrong password, registration, a password with special characters, short-password rejection, a POST without a CSRF token, role redirects, the payments restriction, a GET delete attempt, and the full appointment flow (book, check in, mark ready, complete, then the diagnosis link).

## Run on Kubernetes

Build the image, push it to a registry, and set that image name in `k8s-clinic-app-deployment.yaml` (it ships with a placeholder).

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
index.php                      login
register.php                   self-registration
dashboard.php                  routes each role to its dashboard
*_dashboard.php                role dashboards
appointments.php               appointment list for each role
update_appointment_status.php  status changes (POST only)
book_appointment.php           booking form for patients
add_diagnosis.php              diagnosis form for doctors
payments.php, add_payment.php  payments
manage_users.php, manage_staff.php, add_user.php, edit_user.php
clinic_settings.php, profile.php
db.php                         database connection
functions.php                  session, CSRF and shared helpers
header.php, footer.php         page layout
style.css, dashboard_style.css, animations.js
schema.sql                     tables
seed_users.sql                 demo accounts (hashed passwords)
Dockerfile, docker-compose.yml, .env.example
k8s-*.yaml                     Kubernetes manifests and secret template
smoke_test.sh                  smoke test
clinicsys.html                 project presentation
```

## Status

- Done: authentication, role dashboards, booking, appointment status changes, diagnoses, payments, user and staff management, clinic settings, CSRF protection and access-control fixes.
- In development: medical history, summary download, patient records, referrals, vitals, task list, inventory, system logs.
- Planned: a single-page interface, real-time updates, AI-assisted triage, and automated CI/CD checks.
