# SkillSwap – Student Skill Exchange Platform

SkillSwap is a MERN stack web application that allows students to exchange skills, learn from one another and collaborate without using money.

Students can create profiles, list the skills they can teach, specify the skills they want to learn, discover compatible students and send collaboration requests.

## Project Overview

The main objective of SkillSwap is to create a student community where knowledge sharing is simple and accessible.

For example:
- Student A knows Python and wants to learn UI/UX Design.
- Student B knows UI/UX Design and wants to learn Python.
- SkillSwap identifies them as a mutual match and allows them to connect.

## Features

### 1. Student Registration and Login
- Students can create accounts using their name, email and password.
- Email format and password length are validated.
- Passwords are securely hashed using bcrypt.
- JWT-based authentication is used for login and protected API access.

### 2. Student Profiles
- View student profile information.
- Add and manage skills offered.
- Add skills that the student wants to learn.
- Store profile information in MongoDB.

### 3. Skill Matching System
- Finds students based on their offered and wanted skills.
- Identifies mutual matches when both students can teach something the other wants.
- Identifies one-way matches when only one student can fulfil the other's learning requirement.
- Displays compatible skills to help students discover learning opportunities.

### 4. Collaboration Requests
- Students can send collaboration requests to other students.
- View received collaboration requests.
- Accept or reject incoming requests.
- Prevent duplicate pending requests between the same sender and receiver.

### 5. User Interface
- React-based frontend.
- Separate login, registration and dashboard pages.
- Responsive styling for different screen sizes.
- Displays matching students and collaboration requests.

## Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend |
| Node.js | Runtime environment |
| Mongoose | MongoDB object modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Axios | API communication |
| React Router | Frontend navigation |
| CSS | Styling |

## Project Architecture

The application follows a basic Model-View-Controller (MVC) structure on the backend.

- **Frontend:** React handles the user interface and communicates with backend APIs using Axios.
- **Backend:** Express and Node.js handle requests, authentication, matching and collaboration logic.
- **Database:** MongoDB stores student profiles and collaboration requests.

## Project Structure

```text
SkillSwap/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── profileController.js
│   │   ├── matchingController.js
│   │   └── requestController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Request.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── profileRoutes.js
│   │   ├── matchingRoutes.js
│   │   └── requestRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── matches.png
│   └── requests.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:
- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/taru-ai/SkillSwap.git
cd SkillSwap
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own MongoDB connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser to use SkillSwap.

## API Endpoints

The backend provides the following REST API endpoints.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/` | Check server status | No |
| POST | `/api/auth/register` | Register a student | No |
| POST | `/api/auth/login` | Login a student | No |
| GET | `/api/profile` | Get student profile | Yes |
| PUT | `/api/profile` | Update student profile | Yes |
| GET | `/api/matches` | Find compatible students | Yes |
| POST | `/api/requests` | Send collaboration request | Yes |
| GET | `/api/requests` | View received requests | Yes |
| PUT | `/api/requests/:id` | Accept or reject a request | Yes |

For protected endpoints, include the JWT token in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Skill Matching Logic

SkillSwap compares the skills offered and wanted by students to identify learning opportunities.

**Mutual Match:**
A mutual match occurs when:
- Student A offers a skill that Student B wants.
- Student B offers a skill that Student A wants.

**One-Way Match:**
A one-way match occurs when only one student's offered skills match the other student's learning requirements.

This matching approach helps students identify potential learning partners.

## Application Screenshots

### 1. Login Page

![Login Page](screenshots/login.png)

### 2. Registration Page

![Registration Page](screenshots/register.png)

### 3. Student Dashboard

![Dashboard](screenshots/dashboard.png)

### 4. Skill Matches

![Skill Matches](screenshots/matches.png)

### 5. Collaboration Requests

![Collaboration Requests](screenshots/requests.png)

## Testing and Validation

The application was manually tested for important user workflows, including:

- Student registration with valid and invalid inputs.
- Login with registered credentials.
- Profile retrieval and updating.
- Skill matching between students.
- Sending collaboration requests.
- Accepting and rejecting collaboration requests.
- Authentication for protected API endpoints.

Registration validation was tested using PowerShell, including invalid password and successful registration scenarios.

## AI-Assisted Development Experience – Code0

Code0 was used through the VS Code extension to review, debug and improve the SkillSwap application.

### Activity 1: Project Architecture Review

- **Task:** Reviewed the overall MERN project structure.
- **Code0 assistance:** Explained the responsibilities of frontend pages, backend models, controllers, routes and middleware.
- **Independent verification:** Inspected the actual project folders and source files.
- **Outcome:** Identified improvements in API handling, validation, testing and code organization.

### Activity 2: Profile API Debugging

- **Task:** Investigated a mismatch between the backend profile response and frontend dashboard.
- **Code0 assistance:** Identified that the backend returned `{ message, user }`, while the frontend expected `profile`.
- **Independent verification:** Compared controller responses with `Dashboard.jsx`.
- **Outcome:** Updated the frontend to read `profileRes.data.user` and verified that the dashboard displayed correctly.

### Activity 3: Registration Validation

- **Task:** Improved student registration validation.
- **Code0 assistance:** Updated `authController.js` to normalize emails, validate email format, enforce minimum password length and handle duplicate emails.
- **Independent verification:** Reviewed the code and tested invalid and valid registration using PowerShell.
- **Outcome:** Invalid passwords were rejected with HTTP 400, while valid registration succeeded with HTTP 201.

### Activity 4: API Endpoint Review

- **Task:** Reviewed backend API endpoints and authentication requirements.
- **Code0 assistance:** Listed API methods, authentication requirements, possible failure scenarios and missing test coverage.
- **Independent verification:** Compared the findings with the actual route files, controllers and middleware.
- **Outcome:** Prepared a manual testing checklist and identified areas for future automated testing.

### Overall Experience

Code0 helped identify implementation issues, understand project architecture and improve backend validation. Suggested changes were reviewed and tested independently before being accepted.

## Future Improvements

The following features can be added in future versions:

- Real-time chat between students.
- Student ratings and feedback.
- Advanced skill recommendations.
- Search and filtering by skills.
- Automated backend testing.
- Improved profile customization.

## Limitations

- Real-time messaging is not currently implemented.
- Ratings and feedback are planned for future development.
- Automated test coverage can be expanded.
- Skill matching currently uses skill-name comparisons.

## Author

Developed as a MERN Stack internship assessment project.

**Project Name:** SkillSwap – Student Skill Exchange Platform

**GitHub Repository:** https://github.com/taru-ai/SkillSwap
