# Student Study Planner (MERN)

A complete Student Study Planner built with **MongoDB, Express, React, Node.js**.
Live Link: https://student-smart-study-planner.vercel.app/
## Features
- JWT Authentication (Register / Login / Protected Routes)
- Dashboard with quick stats
- Study Planner / Timetable
- Task Manager (CRUD, Priority, Status)
- Assignment Tracker
- Exam Reminder with countdown
- Notes (CRUD + Search)
- Pomodoro Timer (25/5)
- Analytics charts (Recharts)
- Toast notifications, responsive sidebar, dark hover effects

## Tech
React 18 + Vite + Tailwind CSS, React Router, Axios, Recharts
Node + Express, MongoDB (Mongoose), JWT, bcryptjs

---

## Quick Start

### 1. Backend
```bash
cd server
npm install
# create .env file (see below)
npm run dev
```

`server/.env`
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/study_planner
JWT_SECRET=supersecretkey123
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

The frontend proxies `/api` to `http://localhost:5000`.

---

## MongoDB Atlas
1. Create a free cluster at https://cloud.mongodb.com
2. Add a database user + allow your IP (0.0.0.0/0 for testing)
3. Copy the connection string into `MONGO_URI`

Enjoy! 🎓
