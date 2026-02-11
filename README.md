# Student Management System API

## Base URL
http://localhost:5000

## Environment Variables
PORT=5000
MONGO_URI=
JWT_SECRET=

## Authentication
JWT Token required in header:
Authorization: Bearer <token>

## Admin APIs

POST /api/users/login
POST /api/users/register-student
POST /api/tasks/assign

## Student APIs

GET /api/tasks/my-tasks
PATCH /api/tasks/complete/:id

## Sample Request

POST /api/users/login
{
  "email": "admin@test.com",
  "password": "123456"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
