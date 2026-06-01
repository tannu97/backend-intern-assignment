# Backend Intern Assignment

A scalable REST API with authentication, role-based access, task CRUD APIs, Swagger documentation, and a basic React frontend.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Role-based access support: user and admin
- Protected task CRUD APIs
- MongoDB database
- API versioning with `/api/v1`
- Input validation with Zod
- Global error handling
- Swagger API documentation
- Basic React frontend for testing APIs

## Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Zod
- Swagger

### Frontend

- React.js
- Vite
- Axios

## Project Structure

```txt
backend-intern-assignment/
  backend/
    src/
      config/
      controllers/
      middlewares/
      models/
      routes/
      validators/
      app.js
      server.js
    .env
    package.json

  frontend/
    src/
      App.jsx
      main.jsx
      style.css
    index.html
    package.json