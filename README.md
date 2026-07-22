# TaskFlow

A small full-stack task tracker. Users register/log in, then create, edit, delete,
and organize tasks on a kanban-style board (To Do / In Progress / Done), with
priority levels and due dates.

**Stack:** React (Vite) + Node.js/Express + MongoDB (Mongoose) + JWT auth

## Project structure

```
taskflow/
  server/     Express API
  client/     React app (Vite)
```

## 1. Prerequisites

- Node.js 18+ installed
- A MongoDB database — easiest option: a free cluster on MongoDB Atlas
  (https://www.mongodb.com/cloud/atlas/register), or a local MongoDB install.

## 2. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` and set:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string (used to sign login tokens)

Run it:

```bash
npm run dev
```

The API will start on http://localhost:5000. Visiting it in a browser should show
"TaskFlow API is running".

## 3. Frontend setup

In a second terminal:

```bash
cd client
npm install
npm run dev
```

The app will start on http://localhost:5173. Open it in your browser.

## 4. Using the app

1. Go to http://localhost:5173/register and create an account.
2. You'll land on the dashboard — click "+ New Task" to add tasks.
3. Drag isn't implemented, but you can change a task's status via the dropdown
   on its card, or edit any field via the "Edit" button.
4. Filter by priority using the dropdown in the toolbar.

## API reference (for reference / Postman testing)

All `/api/tasks` routes require header: `Authorization: Bearer <token>`

| Method | Route              | Description          |
|--------|---------------------|-----------------------|
| POST   | /api/auth/register  | Create account        |
| POST   | /api/auth/login     | Log in, get token     |
| GET    | /api/tasks           | List tasks (filters: ?status=&priority=&sortBy=) |
| POST   | /api/tasks           | Create task           |
| PUT    | /api/tasks/:id       | Update task           |
| DELETE | /api/tasks/:id       | Delete task           |

## Notes / next steps you could add

- Deploy: frontend to Vercel/Netlify, backend to Render/Railway, DB on Atlas
  (all have free tiers).
- Add a dashboard summary (counts per status, overdue tasks).
- Add team support — invite members, assign tasks to others instead of just
  yourself.
- Swap MongoDB for PostgreSQL + Prisma if you want relational-DB practice.
