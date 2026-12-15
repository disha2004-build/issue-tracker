
# Issue Tracker System

## Project Overview

The Issue Tracker System is a full-stack web application developed to create, manage and track issues. It allows users to report issues, update their progress and communicate through comments. Administrators can manage all issues and assign them to registered users.

## Live Deployment

- Frontend: https://issue-tracker-six-liart.vercel.app/
- Backend: https://issue-tracker-backend-fjk5.onrender.com/
- GitHub: https://github.com/disha2004-build/issue-tracker

## Features

- User registration and login
- Separate admin login
- Create, edit and delete issues
- Assign issues to registered users
- Status tracking: Open, In Progress and Closed
- Add and view comments on issues
- Dashboard displaying issue counts
- Role-based access control
- Responsive user interface

## Technology Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

### Database
- MongoDB Atlas

### Deployment
- Vercel - Frontend
- Render - Backend
- GitHub - Source code management

## System Architecture

The application follows a client-server architecture.

React Frontend (Vercel)
        |
        | REST API / HTTPS
        |
Express Backend (Render)
        |
        | Mongoose
        |
MongoDB Atlas

The frontend communicates with the backend using Axios.
The backend handles authentication, authorization, business
logic and database operations.

MongoDB stores users, issues and comments.

## Project Structure

```text
issue-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Issue.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── issueRoutes.js
│   │   └── userRoutes.js
│   ├── Admin.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── .gitignore
├── README.md
└── BRD.md
```

## User Roles and Permissions

| Functionality | User | Admin |
|---|---|---|
| View issues | Yes | Yes |
| Create issues | Yes | Yes |
| Edit own issues | Yes | Yes |
| Delete own issues | Yes | Yes |
| Edit and delete all issues | No | Yes |
| Assign issues | No | Yes |
| Update own or assigned issue status | Yes | Yes |
| Update any issue status | No | Yes |
| Add and view comments | Yes | Yes |
| View dashboard | Yes | Yes |

## Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git
- MongoDB Atlas account or local MongoDB

## Local Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/disha2004-build/issue-tracker.git
cd issue-tracker
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the required environment variables.

### 3. Create an admin account

```bash
node Admin.js
```

This script creates an administrator account using the
credentials provided in the backend environment variables.

### 4. Start the backend

```bash
npm start
```

The backend runs at:

http://localhost:5000

### 5. Frontend setup

Open another terminal from the project root.

```bash
cd frontend
npm install
```

Create a `.env` file containing:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173 in the browser.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Local backend port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign authentication tokens |
| ADMIN_NAME | Initial administrator name |
| ADMIN_EMAIL | Initial administrator email |
| ADMIN_PASSWORD | Initial administrator password |

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
ADMIN_NAME=Administrator
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Base URL of the backend API |

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

Actual environment files must not be committed to GitHub.

## Database Design

### Users

- Name
- Email
- Hashed password
- Role
- Creation and update timestamps

### Issues

- Title
- Description
- Status
- Created by
- Assigned to
- Creation and update timestamps

### Comments

- Issue ID
- User ID
- Message
- Creation and update timestamps

## API Documentation

Production API base URL:

https://issue-tracker-backend-fjk5.onrender.com/api

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register a new user |
| POST | /auth/login | User login |
| POST | /auth/admin/login | Admin login |

Registration request:

```json
{
  "name": "Test User",
  "email": "user@example.com",
  "password": "ExamplePassword123"
}
```

Login request:

```json
{
  "email": "user@example.com",
  "password": "ExamplePassword123"
}
```

Successful login returns a JWT token and user details.

### Issue APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /issues | Retrieve all issues |
| POST | /issues | Create an issue |
| PUT | /issues/:id | Edit an issue |
| DELETE | /issues/:id | Delete an issue |
| PATCH | /issues/:id/assign | Assign an issue |
| PATCH | /issues/:id/status | Update issue status |
| GET | /issues/dashboard | Retrieve dashboard counts |

Create or edit issue request:

```json
{
  "title": "Login error",
  "description": "Login button is not responding"
}
```

Assignment request:

```json
{
  "userId": "registered_user_id"
}
```

Status update request:

```json
{
  "status": "In Progress"
}
```

### Comment APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /issues/:id/comments | Retrieve comments |
| POST | /issues/:id/comments | Add a comment |

Comment request:

```json
{
  "message": "The issue is being investigated."
}
```

### User API

| Method | Endpoint | Description |
|---|---|---|
| GET | /users | Retrieve registered users (admin only) |

Protected endpoints require the following header:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Authentication and Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Backend middleware verifies authenticated requests.
- Admin permissions are enforced on the backend.
- Public registration creates regular user accounts only.
- Environment variables are excluded from version control.
- Login tokens are stored in browser localStorage.

For production environments with higher security requirements,
HttpOnly cookies and additional authentication protections
can be considered.

## Deployment

### MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user with readWrite access to issue_tracker.
3. Configure network access for the backend hosting service.
4. Copy the MongoDB connection string.
5. Configure MONGO_URI in the backend environment.

### Backend Deployment - Render

1. Create a new Web Service on Render.
2. Connect the GitHub repository.
3. Select the main branch.
4. Set the root directory to backend.
5. Set the build command to npm ci.
6. Set the start command to npm start.
7. Configure MONGO_URI and JWT_SECRET.
8. Deploy the service.

Render provides the production PORT automatically.

Create the initial admin account against the Atlas database
using Admin.js before testing admin login.

### Frontend Deployment - Vercel

1. Import the GitHub repository into Vercel.
2. Select Vite as the framework.
3. Set the root directory to frontend.
4. Set the build command to npm run build.
5. Set the output directory to dist.
6. Configure VITE_API_URL as:

   https://issue-tracker-backend-fjk5.onrender.com/api

7. Deploy the application.

The vercel.json file configures route rewrites to support
React Router navigation and page refreshes.

### Updating the Application

Commit and push changes to the main branch:

```bash
git add .
git commit -m "Update application"
git push origin main
```

Render and Vercel can automatically redeploy changes
when automatic deployments are enabled.

## Known Limitations

- Render free-tier services may take additional time to
  respond after inactivity.
- The application is designed for a small-scale issue
  tracking system.
- All authenticated users can view issues and comments.

## Developed By

Disha Poojary

Full Stack Developer Internship Technical Assessment
