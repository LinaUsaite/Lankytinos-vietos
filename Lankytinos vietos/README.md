# Project Setup

## Start Docker containers

```bash
docker compose up -d
```

Check running containers:

```bash
docker ps
```

---

## Backend .env

Create `.env` file in backend root:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=postgres

JWT_SECRET=super_secret_key
JWT_EXPIRES_IN=7d
```

---

## pgAdmin login

Open:

http://localhost:5050

Credentials:

```txt
Email: admin@admin.com
Password: admin
```

---

## PostgreSQL server connection in pgAdmin

### General

```txt
Name: PostgreSQL
```

### Connection

```txt
Host: postgres
Port: 5432
Maintenance database: postgres
Username: postgres
Password: postgres
```

Save password:

```txt
Yes
```

---

## Install backend dependencies

```bash
npm install
```

Or manually:

```bash
npm i express cors dotenv postgres zod argon2 jsonwebtoken cookie-parser
npm i -D nodemon
```

---

## Run backend

```bash
npm run dev
```

Backend URL:

```txt
http://localhost:3000
```