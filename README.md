# FitZone Gym & Class Booking System

Full-stack MERN application for gym class booking, built with **React** (frontend), **Express.js** (backend), and **MongoDB with Mongoose** (database).

## Project Structure

```
fitzone/
├── frontend/          # React (Vite) frontend
├── backend/           # Express.js REST API
├── README.md
└── .env.example
```

## Prerequisites

- **Node.js** v18 or higher
- **MongoDB** (Atlas cloud or local instance)
- **npm** (comes with Node.js)

## MongoDB Setup

1. Create a MongoDB Atlas account at [mongodb.com/atlas](https://www.mongodb.com/atlas) or use a local MongoDB instance.
2. Create a new cluster and database named `fitzone`.
3. Get your connection string (e.g., `mongodb+srv://user:pass@cluster.mongodb.net/fitzone`).

## Backend Setup

```bash
cd backend

# 1. Install dependencies
npm install

# 2. Create .env file (copy from .env.example)
cp .env.example .env
# Edit .env and add your MongoDB connection string, JWT secret, and port

# 3. Seed the database with sample data
npm run seed

# 4. Start the server
node server.js
# or
npm start
```

The backend runs at **http://localhost:5000** by default.

### Test Credentials (after seeding)

| Role   | Email               | Password    |
|--------|---------------------|-------------|
| Member | member@fitzone.com  | password123 |
| Admin  | admin@fitzone.com   | admin123    |

## Frontend Setup

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

The frontend runs at **http://localhost:5173** by default.

## API Endpoints

| Method | Endpoint                       | Auth     | Description                      |
|--------|--------------------------------|----------|----------------------------------|
| POST   | `/api/v1/auth/login`           | Public   | Authenticate member, issue JWT   |
| POST   | `/api/v1/auth/register`        | Public   | Register new member              |
| GET    | `/api/v1/trainers`             | Public   | Get all trainers                 |
| POST   | `/api/v1/bookings`             | Protected| Create a class booking           |
| GET    | `/api/v1/bookings/my`          | Protected| Get logged-in member's bookings  |
| PATCH  | `/api/v1/bookings/:id/status`  | Protected| Update booking status            |

## Environment Variables

| Variable    | Description                     |
|-------------|---------------------------------|
| MONGO_URI   | MongoDB connection string       |
| PORT        | Backend server port (default 5000) |
| JWT_SECRET  | Secret key for JWT signing      |

## Tech Stack

- **Frontend:** React 18, React Router v6, Axios, Vite
- **Backend:** Express.js, JSON Web Tokens (JWT), bcryptjs
- **Database:** MongoDB with Mongoose ODM
