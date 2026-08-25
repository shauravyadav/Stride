# Coursework — Course Selling App

A full-stack course-selling application: learners can browse a catalog, sign
up, and purchase courses; instructors (admins) can sign up separately and
publish/edit their own courses.

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, bcrypt, Zod
- **Frontend:** React (Vite), React Router, Tailwind CSS, Axios

The frontend is built strictly against the backend's real API — no
cart, payments, reviews, search, or categories, because the backend doesn't
have any of those either.

## Project structure

```
.
├── backend/            Express API (port 3001)
│   ├── routes/         user.js, course.js, admin.js
│   ├── middleware/      user.js, admin.js  (JWT auth)
│   ├── db.js            Mongoose models & connection
│   ├── config.js
│   ├── index.js         app entry point
│   └── .env.example
└── frontend/            React app (port 5173)
    ├── src/
    │   ├── lib/          axios client + API calls (auth, courses, adminCourses)
    │   ├── context/      AuthContext (user + admin sessions), CoursesContext
    │   ├── components/   Navbar, CourseCard, ProtectedRoute, AdminRoute, ...
    │   └── pages/        Home, CourseDetail, Login, Signup, Dashboard,
    │                     AdminLogin, AdminSignup, AdminDashboard, AdminCourseForm
    └── .env.example
```

## Getting started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:

```
MONGO_URL=your-mongodb-connection-string
JWT_ADMIN_PASSWORD=a-long-random-string
JWT_USER_PASSWORD=a-different-long-random-string
```

Then run it:

```bash
node index.js
```

The API listens on **http://localhost:3001**.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

By default `frontend/.env` points at `http://localhost:3001` — edit
`VITE_API_URL` if your backend runs elsewhere. The app runs on
**http://localhost:5173**.

## Features

**Learner**
- Sign up / log in
- Browse the public course catalog
- View a course's details
- Purchase a course
- View purchased courses ("My courses")

**Instructor (admin)**
- Sign up / log in (separate identity from learners, separate JWT secret)
- Create a course
- Edit an existing course
- View all courses they've created

## API reference

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/user/signup` | — | Create a learner account |
| POST | `/user/signin` | — | Log in, returns a JWT |
| GET | `/user/purchases` | user token | List the logged-in learner's purchases |
| GET | `/course/preview` | — | List all courses |
| POST | `/course/purchase` | user token | Purchase a course |
| POST | `/admin/signup` | — | Create an admin account |
| POST | `/admin/signin` | — | Log in, returns a JWT |
| POST | `/admin/course` | admin token | Create a course |
| PUT | `/admin/course` | admin token | Update a course |
| GET | `/admin/course/bulk` | admin token | List courses created by this admin |

Authenticated requests send the JWT in a raw `token` header (not
`Authorization: Bearer ...`):

```
token: <jwt>
```

## Notes / known limitations

These come directly from the backend as it stands today, not from the
frontend:

- There's no `GET /course/:id` — the frontend works around this by caching
  the full course list and looking courses up by id from there.
- Users and admins are entirely separate identities with no shared "who am
  I" endpoint — the UI shows whatever email you typed in at login, not data
  fetched from the server.
- `/course/purchase` doesn't check for an existing purchase, so a learner
  can currently buy the same course more than once.
- Admin passwords are stored and compared in plain text (learner passwords
  are bcrypt-hashed). Worth fixing before any real deployment.
- An invalid/expired token currently causes the auth middleware to throw
  rather than return clean JSON; the frontend handles this gracefully, but
  the API itself doesn't return a proper 401 for it.

## Security

`backend/.env` holds real secrets (database URL, JWT secrets) and is
gitignored — **never remove it from `.gitignore` or commit it**. Use
`backend/.env.example` as the template for what belongs there.

## License

MIT — do whatever you like with this.
