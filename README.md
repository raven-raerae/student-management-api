# Student Management System

A simple full-stack Student Management System built using Node.js, Express.js, SQLite, HTML, CSS and JavaScript.

## Features

- Add new student records.
- View all students.
- View individual student details.
- Update existing student records.
- Delete student records.
- Validate user input before storing data.
- Permanently store student information using SQLite.
- Responsive frontend design.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite
- better-sqlite3

## Project Structure

```text
student-api/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── database.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Database Schema

The application uses an SQLite database with a `students` table.

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| name | TEXT | Student name |
| age | INTEGER | Student age |

## Input Validation

The application validates student information before storing it.

- Student name cannot be empty.
- Age must be a positive integer.
- Invalid inputs return a 400 Bad Request response.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| GET | /students/:id | Get student by ID |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## How to Run the Project

1. Clone this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the application:

```bash
node server.js
```

5. Open your browser and visit:

```text
http://localhost:3000
```

The SQLite database is automatically created when the application starts.

## Data Persistence

Student records are stored in an SQLite database file named `students.db`. Data remains saved even after restarting the server.

## Author

Developed as a Full Stack Development project.
