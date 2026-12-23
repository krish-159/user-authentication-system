# User Authentication System

Full stack signup and login app built with React, Express, MongoDB, JWT and bcrypt.

## Features
- User registration (name, email, password)
- Passwords hashed with bcrypt before saving
- Login with email and password
- JWT generated on successful login (expires in 1 hour)
- Dashboard route protected by JWT middleware
- Logout from the dashboard
- Dashboard shows the logged in user's details
- Bonus: token expiration handling and role based authorization (admin only route)

## Tech stack
- Frontend: React + Vite, React Router
- Backend: Node.js, Express
- Database: MongoDB (Mongoose)
- Auth: jsonwebtoken, bcryptjs

## Run locally
1. `npm install` in the root, then in `server` and `client` (or `npm run build` once).
2. Copy `.env.example` to `.env` and fill `MONGO_URI` and `JWT_SECRET`.
3. Start the API: `npm run dev:server` (http://localhost:5000)
4. Start the React app: `npm run dev:client` (http://localhost:5173)
5. Optional: create an admin account with `npm run seed:admin`.

For a single server build, run `npm run build` and then `npm start`. Express serves the React build from `client/dist`.

## API
| Method | Endpoint | Access | Body |
|---|---|---|---|
| POST | /api/auth/signup | public | name, email, password |
| POST | /api/auth/login | public | email, password |
| GET | /api/auth/me | JWT | - |
| POST | /api/auth/logout | JWT | - |
| GET | /api/admin/users | JWT + admin | - |
| GET | /health | public | - |

Send the token as `Authorization: Bearer <token>`.

## Project structure
```
server/src
  server.js
  models/User.js
  controllers/authController.js
  middleware/authMiddleware.js (protect, authorize)
  routes/
client/src
  App.jsx
  pages/ (Login, Signup, Dashboard)
  context/AuthContext.jsx
  components/ProtectedRoute.jsx
```
