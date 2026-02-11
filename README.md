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

POST /api/v1/users/login
POST /api/v1/users/register
POST /api/v1/tasks/assign

## Student APIs

GET /api/v1/tasks/my-tasks
PATCH /api/v1/tasks/complete/:id

## Sample Request

POST /api/v1/users/login
{
  "email": "admin@test.com",
  "password": "123456"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
