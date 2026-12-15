
# Business Requirements Document (BRD)

## Issue Tracker System

**Prepared by:** Disha Poojary

**Date:** 15 December 2026

**Version:** 1.0

## 1. Introduction

The Issue Tracker System is a web-based application designed
to simplify the process of reporting, assigning, managing
and tracking issues.

The application provides separate user and administrator
access with a common dashboard for monitoring issue progress.

## 2. Business Objectives

- Provide a centralized platform for issue management.
- Allow users to report and track issues.
- Enable administrators to assign responsibilities.
- Improve communication through issue comments.
- Provide visibility into issue progress through dashboard
  counts.

## 3. Project Scope

The application includes:

- User registration and authentication
- Administrator authentication
- Issue creation, editing and deletion
- Issue assignment
- Status management
- Issue comments
- Dashboard with issue counts
- Role-based access control
- Cloud database integration
- Remote application deployment

## 4. Stakeholders

| Stakeholder | Responsibility |
|---|---|
| User | Report issues, manage own issues and add comments |
| Assigned User | Work on assigned issues and update status |
| Administrator | Manage all issues and assign responsibilities |
| Developer | Maintain and deploy the application |

## 5. Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| FR-01 | User Registration | Users can create accounts using name, email and password |
| FR-02 | User Login | Registered users can authenticate |
| FR-03 | Admin Login | Administrators can access the system through a separate login |
| FR-04 | Create Issue | Authenticated users can report new issues |
| FR-05 | View Issues | Authenticated users can view available issues |
| FR-06 | Edit Issue | Authorized users can modify issue details |
| FR-07 | Delete Issue | Authorized users can delete issues |
| FR-08 | Assign Issue | Administrators can assign issues to registered users |
| FR-09 | Status Tracking | Authorized users can update issue status |
| FR-10 | Comments | Authenticated users can add and view comments |
| FR-11 | Dashboard | Display total, open, in-progress and closed issue counts |
| FR-12 | Logout | Users can log out by clearing the authentication token and user details stored in the browser  |

## 6. User Roles and Permissions

### Regular User

- Register and log in.
- View all issues.
- Create new issues.
- Edit and delete self-created issues.
- Update the status of self-created or assigned issues.
- Add and view comments.
- View dashboard counts.

### Administrator

- Log in through the admin login page.
- View and create issues.
- Edit and delete any issue.
- Assign issues to registered users.
- Update the status of any issue.
- Add and view comments.
- View dashboard counts.

## 7. Business Rules

1. Every registered user must have a unique email address.
2. Passwords must contain at least eight characters and
   must not exceed the supported bcrypt input length.
3. Public registration creates regular user accounts only.
4. Administrator accounts are created through a separate
   initialization script.
5. Every issue must contain a title and description.
6. Newly created issues have the default status Open.
7. Valid issue statuses are Open, In Progress and Closed.
8. Only administrators can assign issues.
9. Regular users can edit and delete only their own issues.
10. Assigned users can update the status of their assigned
    issues.
11. Comments must belong to an existing issue.
12. Deleting an issue also removes its associated comments.
13. Dashboard counts are calculated from database records.

## 8. Issue Workflow

1. A user registers and logs in.
2. The user creates an issue.
3. The issue is initially marked Open.
4. An administrator assigns the issue to a registered user.
5. An authorized user updates the status to In Progress.
6. Users communicate through comments.
7. The issue status is updated to Closed when resolved.

The application supports changing between the three valid
statuses when permitted by the user's role.

## 9. Non-Functional Requirements

### Usability

The interface should be simple, readable and easy to navigate.

### Security

Passwords must be hashed. Protected operations must require
authentication, and administrator actions must be restricted
through backend authorization.

### Responsiveness

The application should support desktop and smaller screen
layouts.

### Maintainability

Frontend components, backend routes, database models and
middleware should be organized into separate files.

### Data Persistence

Users, issues and comments must be stored in MongoDB and
remain available after refreshing the application.

### Availability

The application should be accessible through a publicly
hosted frontend connected to a remotely hosted backend.

## 10. System Architecture

The application uses a three-layer architecture:

1. Presentation Layer
   - React.js frontend
   - Forms, dashboard, issue list and comments

2. Application Layer
   - Node.js and Express.js
   - Authentication, authorization and REST APIs

3. Data Layer
   - MongoDB Atlas
   - Users, issues and comments collections

## 11. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Database Library | Mongoose |
| Authentication | JWT and bcryptjs |
| API Communication | Axios |
| Version Control | Git and GitHub |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## 12. Deployment

### 12.1 Hosting Platforms

The frontend is hosted on Vercel, the backend is hosted
on Render, and the database is hosted on MongoDB Atlas.

Live Application:

https://issue-tracker-six-liart.vercel.app/

Backend Service:

https://issue-tracker-backend-fjk5.onrender.com/

Source Code:

https://github.com/disha2004-build/issue-tracker

### 12.2 Deployment Approach

The application uses separate frontend and backend hosting
services connected to a cloud database.

The React frontend sends HTTPS requests to the Express
backend. The backend performs database operations using
Mongoose and returns JSON responses.

Both hosting services use the GitHub repository as the
source for application deployments.

### 12.3 Required Services

- GitHub repository
- Vercel frontend project
- Render Node.js web service
- MongoDB Atlas cluster
- Backend environment variables
- Frontend API environment variable

### 12.4 Database Configuration

1. Create a MongoDB Atlas cluster.
2. Create a database user with readWrite permission for
   the issue_tracker database.
3. Configure the network access list to allow connections
   from the backend hosting service.
4. Obtain the MongoDB connection string.
5. Configure the connection string as MONGO_URI on Render.

For the assessment deployment, broad network access is used
to accommodate dynamic hosting IP addresses. Database
credentials must remain private and access should be
restricted further when fixed outbound IPs are available.

### 12.5 Backend Deployment Steps

1. Sign in to Render.
2. Create a Web Service.
3. Connect the GitHub repository.
4. Select the main branch.
5. Set the root directory to backend.
6. Configure npm ci as the build command.
7. Configure npm start as the start command.
8. Add MONGO_URI and JWT_SECRET environment variables.
9. Deploy the backend.
10. Verify that the backend URL responds successfully.

### 12.6 Frontend Deployment Steps

1. Sign in to Vercel.
2. Import the GitHub repository.
3. Select the Vite framework.
4. Set the root directory to frontend.
5. Configure npm run build as the build command.
6. Set dist as the output directory.
7. Configure VITE_API_URL with the hosted backend API URL.
8. Deploy the frontend.
9. Verify authentication and issue management functionality.

### 12.7 Updating the Application

1. Make the required changes locally.
2. Test the changes.
3. Commit the changes using Git.
4. Push the changes to the main branch on GitHub.
5. Allow Render and Vercel to redeploy automatically,
   or trigger a deployment manually.
6. Verify the updated live application.

Environment variable changes should be configured through
the respective hosting platform dashboards.

## 13. Acceptance Criteria

| ID | Acceptance Criteria |
|---|---|
| AC-01 | A new user can register and log in |
| AC-02 | An administrator can log in |
| AC-03 | Authorized users can create, edit and delete issues |
| AC-04 | An administrator can assign issues |
| AC-05 | Authorized users can update issue status |
| AC-06 | Users can add and view comments |
| AC-07 | Dashboard counts reflect issue statuses |
| AC-08 | Data persists after refreshing the application |
| AC-09 | Unauthorized operations are rejected |
| AC-10 | The application is accessible through its hosted URL |
| AC-11 | Setup and deployment instructions are documented |

## 14. Assumptions and Limitations

- The system is intended for small-scale issue management.
- Administrator accounts are initialized separately.
- All authenticated users can view issues and comments.
- Role permissions are defined based on the project design,
  as detailed permissions were not specified in the task brief.
- Free-tier backend hosting may experience startup delays
  after inactivity.

## 15. Conclusion

The Issue Tracker System provides a centralized platform
for reporting, assigning and tracking issues.

The application combines a React frontend, Express backend
and MongoDB database with authentication, role-based
permissions, issue management and dashboard functionality.
