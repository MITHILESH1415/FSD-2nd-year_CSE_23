# Student Records REST API with MongoDB

A CRUD REST API built with Node.js, Express.js, MongoDB, and Mongoose.

## Features

- Create a student (POST) — returns HTTP 201
- Get all students (GET), with optional `?minAge=20`
- Get one student by MongoDB ID (GET)
- Update student details using `$set` (PUT)
- Delete a student (DELETE)
- Required fields and email validation
- Unique email protection (HTTP 400 on duplicate)
- Minimum age validation: 18
- Invalid MongoDB ObjectId validation

## Project structure

```text
Student-Records-API/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup

1. Install Node.js.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. In `.env`, replace the sample `MONGO_URI` with your MongoDB Atlas connection string (or local MongoDB URI).
5. Start the server:

   ```bash
   npm start
   ```

   For development with auto-restart:

   ```bash
   npm install --save-dev nodemon
   npm run dev
   ```

The API runs at `http://localhost:3000`.

## API routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/students` | Create student |
| GET | `/students` | Get all students |
| GET | `/students?minAge=20` | Get students aged 20 or above |
| GET | `/students/:id` | Get one student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |

## Sample POST body

Send as JSON to `POST http://localhost:3000/students`:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "age": 20,
  "course": "B.Tech CSE"
}
```

`enrollmentDate` is optional and defaults to the current date.

## Sample PUT body

Send JSON to `PUT http://localhost:3000/students/STUDENT_ID`:

```json
{
  "age": 21,
  "course": "B.Tech CSE"
}
```

## Testing

Use Postman, Thunder Client, or another REST client. Set request body type to `raw` → `JSON` for POST and PUT requests.
