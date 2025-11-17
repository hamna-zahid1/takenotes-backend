# TakeNotes Backend

A robust and scalable backend API for a notes-taking application built with the MERN stack (MongoDB, Express.js, React, Node.js). This project provides secure user authentication and comprehensive note management features, designed to support a full-stack notes app.

## 🚀 Features

- **User Authentication**: Secure signup, signin, and profile retrieval using JWT tokens.
- **Note Management**: Full CRUD operations for notes, including tagging and user-specific scoping.
- **Security**: Password hashing with bcrypt, JWT-based authorization, CORS configuration, and Helmet for security headers.
- **Logging**: Request logging with Morgan for development and debugging.
- **Modular Architecture**: Clean separation of concerns with controllers, models, routes, and middleware.
- **Database Integration**: MongoDB with Mongoose for data modeling and queries.
- **Error Handling**: Comprehensive error responses and server-side validation.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT), bcrypt for password hashing
- **Security**: Helmet, CORS
- **Logging**: Morgan
- **Development**: Nodemon, ESLint
- **Environment**: dotenv for configuration

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [MongoDB](https://www.mongodb.com/) (local or cloud instance, e.g., MongoDB Atlas)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/) package manager

## 🔧 Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd takenotes-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## ⚙️ Environment Setup

Create a `.env` file in the root directory and configure the following environment variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/takenotes
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CORS_ORIGIN=http://localhost:5173
```

- `PORT`: The port on which the server will run (default: 5000).
- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: A secure secret key for JWT token signing.
- `CORS_ORIGIN`: Allowed origin for CORS (set to your frontend URL in production).

## ▶️ Running the Application

1. Ensure MongoDB is running on your system or update `MONGO_URI` for a cloud instance.

2. Start the development server:
   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:5000` (or the port specified in `.env`).

3. For production:
   ```bash
   npm start
   ```

4. Health check endpoint: Visit `http://localhost:5000/api/health` to verify the server is running.

## 📚 API Documentation

The API follows RESTful conventions and requires Bearer token authentication for protected routes.

### Authentication Endpoints

- **POST /api/auth/signup**
  - Body: `{ "email": "string", "password": "string", "name": "string" }`
  - Response: `{ "user": UserObject, "token": "string" }`

- **POST /api/auth/signin**
  - Body: `{ "email": "string", "password": "string" }`
  - Response: `{ "user": UserObject, "token": "string" }`

- **GET /api/auth/profile**
  - Headers: `Authorization: Bearer <token>`
  - Response: UserObject

### Notes Endpoints

All notes endpoints require authentication (`Authorization: Bearer <token>`).

- **GET /api/notes**
  - Response: Array of Note objects

- **POST /api/notes**
  - Body: `{ "title": "string", "content": "string", "tags": ["string"] }`
  - Response: Note object

- **GET /api/notes/:id**
  - Response: Note object

- **PUT /api/notes/:id** or **PATCH /api/notes/:id**
  - Body: Partial Note object (e.g., `{ "title": "new title" }`)
  - Response: Updated Note object

- **DELETE /api/notes/:id**
  - Response: 204 No Content

### Data Models

- **User**: `{ "_id": "string", "email": "string", "name": "string", "avatar": "string", "createdAt": "date" }`
- **Note**: `{ "_id": "string", "title": "string", "content": "string", "userId": "string", "tags": ["string"], "createdAt": "date", "updatedAt": "date" }`

## 📁 Project Structure

```
takenotes-backend/
├── src/
│   ├── config/
│   │   └── db.js              # Database connection setup
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── noteController.js  # Notes CRUD logic
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Note.js            # Note schema
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   └── notes.js           # Notes routes
│   └── server.js              # Main server file
├── .env                       # Environment variables (not committed)
├── package.json               # Dependencies and scripts
├── README.md                  # This file
└── ...
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any improvements or bug fixes.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 📞 Contact

For questions or feedback, reach out to [Your Name] at [your.email@example.com] or create an issue in the repository.

---

Built with ❤️ using Node.js and Express.js.
