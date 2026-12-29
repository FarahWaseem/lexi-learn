# LexiLearn

An AI-powered English learning platform with a 60-day plan from A1 to B2, built for learners with unreliable internet and electricity. Graduation project, Islamic University of Gaza, 2025.

## Features

- 60 daily lessons with vocabulary and practice questions
- Speaking practice with speech recognition
- Grammar correction with Google Gemini
- Progress dashboard, vocabulary notebook and PDF lesson summaries
- Offline support as a progressive web app
- Sign-in with Clerk and live updates with Socket.io

## Built with

| Part | Tools |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS, React Router, Recharts |
| Backend | Node.js, Express 5, PostgreSQL, Socket.io |
| Services | Clerk for accounts, Google Gemini for corrections |

## Run it

You need Node.js 20 or later, Docker, a [Clerk](https://clerk.com) app and a [Gemini](https://aistudio.google.com) key.

```bash
# 1. Backend: http://localhost:3001
cd backend
npm install
cp env.example .env      # add your keys and database settings
npm run docker:up        # starts PostgreSQL with the tables and lessons
npm run dev

# 2. Frontend: http://localhost:5173
cd frontend
npm install
cp env.example .env      # add your Clerk publishable key
npm run dev
```

If you already have PostgreSQL, skip Docker and run `npm run migrate`, then `npm run seed`.

Keep keys in `.env` only. Git ignores those files.

## Project layout

```
backend/
  database/     schema, migrations and the 60 lessons
  src/          routes, controllers, services and the Socket.io server
frontend/
  src/pages/    dashboard, lessons, lesson and vocabulary notebook
  src/offline/  offline storage and sync
```

## Team

- **Farah Skaik**, team leader
- Tasneem Al-Ashi
- Banan Hamdan
- Hala Farahat
- Asma Al-Jadili

Supervisor: Eng. Aya Al-Tayeb. This is a cleaned-up copy of our team project. [Figma prototype](https://www.figma.com/design/FtoAExV1qgtjGvxCHGVQrP/LexiLearn)
