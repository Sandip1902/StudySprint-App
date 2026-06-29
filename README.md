# StudySprint

A full-stack study productivity app built with React + Redux Toolkit + Django REST API.

## Features

- 🔐 JWT Authentication (register, login, logout)
- 📚 Subject management with color coding
- ✅ Task management with filters (subject, priority, status, due date)
- ⏱️ Pomodoro timer with Redux state (25/15/30/45/50/60 min options)
- 📊 Focus session history saved via REST API
- 📈 Dashboard with stats and weekly chart (Recharts)
- 🛡️ Protected routes with React Router

## Tech Stack

**Frontend:** React, Redux Toolkit, React Redux, React Router, Axios, Recharts, Lucide Icons  
**Backend:** Django, Django REST Framework, JWT (SimpleJWT), Django CORS Headers, SQLite

---

## Setup Instructions

### Backend

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser   # optional admin access
python manage.py runserver
```

Backend runs on: http://localhost:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: http://localhost:3000

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register/ | Register new user |
| POST | /api/auth/login/ | Login (returns JWT tokens) |
| POST | /api/auth/refresh/ | Refresh access token |
| GET | /api/auth/me/ | Get current user |
| GET/POST | /api/subjects/ | List / create subjects |
| GET/PATCH/DELETE | /api/subjects/:id/ | Subject detail |
| GET/POST | /api/tasks/ | List / create tasks (supports filters) |
| GET/PATCH/DELETE | /api/tasks/:id/ | Task detail |
| GET/POST | /api/sessions/ | List / create focus sessions |
| GET | /api/dashboard/ | Dashboard statistics |

## Task Filters

```
GET /api/tasks/?subject=1&priority=high&is_completed=false&due_date=2025-01-15
```

## Production Notes

- Replace `SECRET_KEY` in `backend/core/settings.py`
- Switch to PostgreSQL by updating `DATABASES` in settings
- Set `CORS_ALLOWED_ORIGINS` to your frontend domain
- Set `DEBUG=False`
