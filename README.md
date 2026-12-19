# SkillSwap – Student Skill Exchange Platform

## Project Overview
SkillSwap is a MERN-stack web application that allows students to exchange skills without using money. Students can teach skills they know and learn skills they want from other students.

## Features
- Student registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Student profile management
- Skills offered and skills wanted
- Mutual and one-way skill matching
- Send collaboration requests
- Accept or reject collaboration requests

## Technology Stack
- **Frontend:** React, Vite, CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT and bcrypt
- **API Testing:** Postman

## Project Structure
- `client/` – React frontend
- `server/` – Express backend
- `server/models/` – MongoDB models
- `server/controllers/` – Application logic
- `server/routes/` – API endpoints
- `server/middleware/` – Authentication middleware

## Setup Instructions

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SkillSwap
```

### 2. Install backend dependencies
```bash
cd server
npm install
```

Create a `.env` file inside `server/`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 3. Start the backend
```bash
npm run dev
```

### 4. Install frontend dependencies
Open another terminal:
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/profile` | Get profile |
| PUT | `/api/profile` | Update profile |
| GET | `/api/matches` | Find skill matches |
| POST | `/api/requests` | Send request |
| GET | `/api/requests` | View received requests |
| PUT | `/api/requests/:id` | Accept or reject request |

Protected endpoints require a JWT Bearer token.

## Matching System
SkillSwap compares the skills offered and wanted by students.

- **Mutual Match:** Both students can teach each other something they want to learn.
- **One-Way Match:** Only one student can provide a skill the other wants.

Skill comparisons are case-insensitive.

## Future Improvements
- Real-time student chat
- Ratings and feedback
- Profile image uploads
- Improved search and filtering

## AI Development Experience
Document the actual development activities where Code0 was used, what it helped with, what you independently verified, and the outcome.

## Screenshots
Add screenshots of the login page, dashboard, skill matches, and collaboration requests.
