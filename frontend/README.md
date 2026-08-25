# Coursework — Frontend

A React frontend built strictly against your existing course-selling backend.
No features were added beyond what the backend already supports (no cart,
no payments, no search, no reviews, no categories — none of that exists in
your API, so none of it exists here).

## 1. Backend changes (3 small, necessary fixes)

I did not redesign or restructure your backend. I made three minimal edits,
all required for a frontend to be able to run against it at all:

1. **`package.json`** — added `jsonwebtoken` and `cors`.
   `jsonwebtoken` was used in three files (`routes/user.js`, `routes/admin.js`,
   both middleware files) but was missing from `package.json` and
   `node_modules`. The server would crash immediately on `require("jsonwebtoken")`.
   `cors` was needed so a browser app running on a different port (e.g.
   `localhost:5173`) is allowed to call the API on `localhost:3001` — without
   it every request is blocked by the browser before it reaches your server.

2. **`index.js`** — added `app.use(cors())`.

3. **`routes/admin.js`** — renamed `imageURL` to `imageUrl` in both the
   create-course and update-course handlers. Your Mongoose schema defines
   the field as `imageUrl`, but the handlers were reading/saving it as
   `imageURL`. Mongoose silently drops unknown fields, so course cover
   images could never be saved by any frontend, no matter what it sent.
   This was a one-word rename, nothing else changed.

Run `npm install` inside your backend folder again after this so `jsonwebtoken`
and `cors` actually get installed, then start it as usual:

```bash
cd course_selling_full_stack_website
npm install
node index.js
```

It listens on port **3001** (unchanged).

Everything else was left exactly as you had it, including things you may
want to look at later but that don't block the frontend from working:
- Admin passwords are stored and compared in plain text (no hashing) — the
  user signup path is hashed, the admin one isn't.
- `/course/purchase` doesn't check for a duplicate purchase, so a user can
  buy the same course twice.
- If a request is sent with a missing/invalid token, `jwt.verify` throws and
  Express returns a generic error page rather than clean JSON. The frontend
  handles this gracefully (shows "session expired, please sign in again"),
  but the backend itself doesn't produce a nice error for it.

## 2. Frontend setup

```bash
cd course-selling-frontend
npm install
cp .env.example .env      # defaults to http://localhost:3001, edit if needed
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## 3. What's here, mapped to your actual API

| Page | Backend endpoint(s) used |
|---|---|
| Catalog (`/`) | `GET /course/preview` |
| Course detail (`/courses/:id`) | uses cached catalog data + `GET /user/purchases` (to show "owned") + `POST /course/purchase` |
| Learner sign up (`/signup`) | `POST /user/signup` then `POST /user/signin` |
| Learner log in (`/login`) | `POST /user/signin` |
| My courses (`/dashboard`) | `GET /user/purchases` |
| Admin sign up (`/admin/signup`) | `POST /admin/signup` then `POST /admin/signin` |
| Admin log in (`/admin/login`) | `POST /admin/signin` |
| Admin dashboard (`/admin`) | `GET /admin/course/bulk` |
| New/edit course (`/admin/courses/new`, `/admin/courses/:id/edit`) | `POST /admin/course`, `PUT /admin/course` |

A few things follow directly from how your backend is built, not from any
design choice on my end:

- **No single-course endpoint exists** (`GET /course/:id`), so the course
  detail page reuses the catalog list already fetched on the home page, and
  only re-fetches it if someone lands on that URL directly.
- **User and admin are fully separate identities** with separate JWT
  secrets and no cross-endpoint (a user token won't work on admin routes and
  vice versa), so the app keeps two independent sessions — you can be signed
  in as both at once.
- **There's no "who am I" endpoint** for either role, so the only user detail
  shown in the navbar is the email you typed in at login — it isn't fetched
  from the server, since there's nothing to fetch it from.
- Auth uses the exact header your middleware reads: a raw `token` header
  (not `Authorization: Bearer …`).

## 4. Project structure

```
src/
  lib/            axios client + one file per resource (auth, courses, adminCourses)
  context/        AuthContext (user + admin sessions), CoursesContext (catalog cache)
  components/     Navbar, Footer, CourseCard, ProtectedRoute, AdminRoute, Loader, ErrorState, EmptyState
  pages/          Home, CourseDetail, Login, Signup, Dashboard,
                  AdminLogin, AdminSignup, AdminDashboard, AdminCourseForm, NotFound
```

## 5. Note on testing

I built and reviewed this carefully against your actual route/model code, but
I don't have network access in this environment to run `npm install` or a
live dev server against your MongoDB, so I haven't been able to click through
it myself. Please run it locally against your real backend and let me know
if anything breaks — I'll fix it fast since I can see exactly which endpoint
and payload shape it's hitting.
