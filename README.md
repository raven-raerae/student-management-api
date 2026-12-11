
# Student Management System

An authenticated Student Management System built using Node.js, Express.js, PostgreSQL, and JavaScript.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Add, view, edit, and delete student records
- Individual student records for each user
- PostgreSQL database using Supabase
- Responsive frontend

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- PostgreSQL
- Supabase
- bcrypt
- JSON Web Token (JWT)

## Project Structure

student-api/
- public/
  - index.html
  - style.css
  - script.js
- database.js
- server.js
- package.json
- .gitignore

## Installation

1. Clone this repository:

   git clone https://github.com/raven-raerae/student-management-api.git

2. Navigate into the project folder:

   cd student-api

3. Install dependencies:

   npm install

4. Create a `.env` file in the project root:

   DATABASE_URL=your_supabase_connection_string
   JWT_SECRET=your_secure_random_secret

5. Start the application:

   npm start

6. Open http://localhost:3000 in your browser.

## Environment Variables

- DATABASE_URL: PostgreSQL connection string from Supabase.
- JWT_SECRET: Secret key used for signing JWT tokens.

Never upload your `.env` file or expose your database credentials.

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /register | Register a user |
| POST | /login | Login |
| GET | /students | Get user's students |
| GET | /students/:id | Get a student |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |
| GET | /health | Health check |

Student routes require JWT authentication.

## Database

The application uses Supabase PostgreSQL with two tables:

- users
- students

Each student record is associated with its owner through `user_id`.

## Author

Student Management System - Capstone Project
