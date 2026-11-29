# Student Management REST API

## Project Description
A REST API built using Node.js and Express.js to perform CRUD operations on student records.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

## Installation

1. Clone or download the project.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node server.js
```

Server runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| GET | /students/:id | Get student by ID |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Status Codes
- 200: Successful request
- 201: Resource created
- 400: Invalid input
- 404: Student not found

## Data Storage
Student records are stored in an in-memory JavaScript array. Data resets when the server restarts.