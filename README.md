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

```text
SkillSwap/
├── client/
│   └── src/
│       ├── pages/
│       ├── components/
│       └── services/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/taru-ai/SkillSwap.git
cd SkillSwap
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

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

Open http://localhost:5173 in your browser.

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

Protected endpoints require JWT Bearer authentication.

## Skill Matching System

SkillSwap compares the skills offered and wanted by students.

- **Mutual Match:** Both students can teach each other something they want to learn.
- **One-Way Match:** Only one student can provide a skill the other wants.

Skill comparisons are case-insensitive.

## Application Screenshots

Add screenshots after creating the `screenshots` folder in the project root.

### Login Page
![Login Page](screenshots/login.png)

### Registration Page
![Registration Page](screenshots/register.png)

### Student Dashboard
![Dashboard](screenshots/dashboard.png)

### Skill Matching
![Skill Matching](screenshots/matches.png)

### Collaboration Requests
![Requests](screenshots/requests.png)

## AI-Assisted Development Experience

Document 3–5 actual development activities involving the Code0 VS Code extension.

For each activity, include:

1. **Development activity:** What you worked on.
2. **Code0 assistance:** How Code0 helped.
3. **Independent verification:** How you checked the generated suggestions.
4. **Outcome:** What you successfully implemented or improved.

Only include activities you actually completed using Code0.

## Future Improvements

- Real-time student chat
- Ratings and feedback
- Profile image uploads
- Improved search and filtering

