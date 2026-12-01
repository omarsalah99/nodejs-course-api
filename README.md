# Course Management REST API

A RESTful backend API built with **Node.js**, **Express.js**, and **MongoDB** for managing courses and user accounts. The project demonstrates core backend development concepts, including CRUD operations, request validation, authentication, role-based authorization, pagination, and file uploads.

**Developed by Omar Salah**

---

## Overview

The API provides endpoints for managing courses and users. It uses MongoDB with Mongoose for data modeling, JSON Web Tokens (JWT) for authentication, and middleware to protect routes and control access based on user roles.

## Features

- **Course management:** Create, retrieve, update, and delete courses.
- **User accounts:** Register and log in users.
- **Password hashing:** Hash passwords with `bcryptjs` before storing them.
- **JWT authentication:** Issue and verify JSON Web Tokens.
- **Protected routes:** Require a valid token to access restricted endpoints.
- **Role-based authorization:** Support `user`, `admin`, and `moderator` roles.
- **Request validation:** Validate incoming data with `express-validator` and Mongoose schema validation.
- **Pagination:** Support optional `page` and `limit` query parameters when retrieving courses.
- **File uploads:** Handle user avatar uploads with Multer.
- **Static file serving:** Serve uploaded files from the `uploads` directory.
- **CORS support:** Configure cross-origin requests.
- **Environment configuration:** Keep configuration values and secrets in environment variables.
- **Consistent JSON responses:** Use a consistent response structure for API results and errors.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express.js | Web framework and routing |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JSON Web Token (`jsonwebtoken`) | Token creation and verification |
| `bcryptjs` | Password hashing and comparison |
| `express-validator` | Request validation |
| Multer | Multipart form-data and file uploads |
| `validator` | Data validation helpers |
| `cors` | Cross-Origin Resource Sharing |
| `dotenv` | Environment variable loading |

## Getting Started

### Prerequisites

Make sure you have the following installed or available:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- A MongoDB database, either local or hosted with [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd nodejs-course-management-api
```

Replace `<YOUR_GITHUB_REPOSITORY_URL>` with your repository URL.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET_KEY=your_long_random_secret
```

Use your own MongoDB connection string and a strong, private JWT secret. **Never commit your `.env` file or expose your secrets in source code.**

### 4. Start the server

For a project with the `start` script configured in `package.json`:

```bash
npm start
```

Or run the entry file directly:

```bash
node index.js
```

For development with Node.js watch mode:

```bash
node --watch index.js
```

The API will be available at:

```text
http://localhost:5000
```

If you use a different port, update the URL accordingly.

## API Routes

The following routes describe the API structure. Protected routes require a valid JWT in the `Authorization` header. Your route-level role rules determine which roles may access each protected endpoint.

### Courses

Base URL: `/api/courses`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/courses` | Retrieve courses. Pagination is optional. |
| `GET` | `/api/courses/:id` | Retrieve a course by its ID. |
| `POST` | `/api/courses` | Create a course. |
| `PUT` | `/api/courses/:id` | Replace/update a course using the required fields. |
| `PATCH` | `/api/courses/:id` | Partially update a course. |
| `DELETE` | `/api/courses/:id` | Delete a course. |

> **Note:** Access to individual course endpoints depends on the authentication and role middleware configured in the routes.

### Users

Base URL: `/api/users`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/users/register` | Register a new user. An avatar can be included as a file field when upload is enabled on this route. |
| `POST` | `/api/users/login` | Log in with an email and password. |
| `GET` | `/api/users` | Retrieve user data. This route should be protected and restricted to authorized roles. |

## Authentication

After a successful login, the API returns a JWT. Send it with requests to protected routes using the `Authorization` header and the **Bearer** scheme:

```http
Authorization: Bearer <YOUR_JWT>
```

The authentication middleware verifies the token and makes its decoded payload available through `req.user` for subsequent middleware and controllers.

### Example login request

```http
POST /api/users/login
Content-Type: application/json
```

```json
{
  "email": "you@example.com",
  "password": "your-password"
}
```

## Pagination

Course pagination is optional. Without `page` or `limit`, the API can return all courses. To request a specific page, use query parameters:

```http
GET /api/courses?page=1&limit=10
```

- `page`: The page number to retrieve.
- `limit`: The maximum number of courses per page.

The pagination response includes information such as the current page, page limit, total number of courses, and total number of pages.

## File Uploads

The API uses Multer to receive files sent as `multipart/form-data`. For an avatar upload, use the field name configured in the upload middleware (for example, `avatar`).

Uploaded files are served from the `/uploads` URL path when the `uploads` directory is configured as a static directory. For example:

```text
http://localhost:5000/uploads/<filename>
```

Only allow the file types and sizes your application needs. Do not rely on a filename extension or the client-provided MIME type alone as proof that a file is safe.

> **Deployment note:** Files saved to a local `uploads` directory may not persist across deployments or restarts on some hosting platforms. For production, use persistent storage or an object-storage service for user uploads.

## Example JSON Response

A successful API response follows a consistent structure similar to:

```json
{
  "status": "success",
  "data": {},
  "message": "Request completed successfully"
}
```

Validation failures and server errors use the corresponding status and message fields.

## Project Structure

The project is organized by responsibility. A typical structure is:

```text
project-root/
├── controllers/       # Request handlers and application logic
├── middleware/        # Authentication, authorization, validation, and upload middleware
├── models/            # Mongoose schemas and models
├── routes/            # Express route definitions
├── uploads/           # Locally stored uploaded files
├── utils/             # Shared constants and utilities
├── .env               # Local environment variables (do not commit)
├── .gitignore
├── index.js            # Application entry point
└── package.json
```

Your actual folder or file names may differ slightly depending on your implementation.

## Security Notes

- Store passwords as hashes; never store or return plain-text passwords.
- Keep `JWT_SECRET_KEY` and database credentials private.
- Do not allow users to assign privileged roles such as `admin` through public registration.
- Protect private endpoints with authentication and role-based authorization.
- Validate request data and uploaded files on the server.
- Avoid returning sensitive user fields, including password hashes, in API responses.

## Author

**Omar Salah**

GitHub: [@omarsalah99](https://github.com/omarsalah99)

---

*This project is part of my practical journey in Node.js backend development.*
