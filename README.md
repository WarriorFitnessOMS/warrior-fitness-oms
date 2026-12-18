# Warrior Fitness Online Management System (OMS)

A simple web system for the Warrior Fitness gym admin to manage members, plans,
payments, attendance, workouts, diet plans and progress.

- Frontend: React + Vite + Tailwind CSS (`client` folder)
- Backend: Node.js + Express + Prisma (`server` folder)
- Database: PostgreSQL

## Run on your laptop

You need Node.js and Docker installed.

1. Start the database:
   ```
   docker run -d --name wfoms-postgres -e POSTGRES_USER=wf -e POSTGRES_PASSWORD=wf123 -e POSTGRES_DB=warrior_fitness -p 127.0.0.1:5432:5432 postgres:17-alpine
   ```
2. Start the backend:
   ```
   cd server
   cp .env.example .env
   npm install
   npx prisma migrate dev
   npm run seed
   npm run dev
   ```
3. Start the frontend (in a new terminal):
   ```
   cd client
   npm install
   npm run dev
   ```
4. Open http://localhost:5180 and log in with `admin` / `admin123`.

## Run on a VPS (Docker)

```
docker compose up -d --build
docker compose exec server npm run seed
```

Open http://SERVER-IP:8080 and log in with `admin` / `admin123`.
Change the password after the first login.
