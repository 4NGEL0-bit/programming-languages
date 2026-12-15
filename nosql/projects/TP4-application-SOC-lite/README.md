# TP4: SOC-lite

A small security operations dashboard. Analysts sign in, browse security logs, and open and update incidents.

- `backend/`: Express API on MongoDB (Mongoose). JWT login, role checks on each route, and endpoints for users, logs (with severity and top-source-IP statistics), incidents and dashboard stats.
- `frontend/`: React app built with Vite. Pages for login, dashboard, logs, incidents and incident detail.

## Run

```bash
# backend
cd backend
cp .env.example .env    # set MONGO_URI and JWT_SECRET
npm install
npm run seed            # demo users and sample logs
npm run dev

# frontend
cd ../frontend
npm install
npm run dev
```

The seed script creates demo users with the password `123456`, for local use only.
