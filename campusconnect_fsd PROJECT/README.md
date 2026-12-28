# CampusConnect — Full Stack Development Project

CampusConnect is a simple, responsive student task planner. Students can add assignments, set due dates, mark work as complete, filter tasks, and delete tasks.

## Tech stack
- **Frontend:** HTML5, CSS3, JavaScript (Fetch API)
- **Backend:** Node.js built-in HTTP server and REST API
- **Storage:** JSON file (`data/tasks.json`)

No external npm packages are required.

## Requirements
- Node.js 18 or newer

## Run the project
1. Extract the ZIP file.
2. Open a terminal inside the `campusconnect_fsd` folder.
3. Run:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000` in your browser.

## Main features
- Add a task with subject/category and optional due date
- View all tasks and task statistics
- Mark tasks as completed or pending
- Filter all, pending, and completed tasks
- Delete tasks
- Responsive layout for mobile and desktop
- Data persists in `data/tasks.json`

## REST API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example POST body
```json
{
  "title": "Complete DBMS assignment",
  "subject": "DBMS",
  "dueDate": "2026-12-30"
}
```

## Project structure
```text
campusconnect_fsd/
├── data/
│   └── tasks.json
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── package.json
├── server.js
└── README.md
```

## Future enhancements
- Student login and authentication
- MongoDB database integration
- Edit task feature
- Notes and timetable modules

## Academic project note
This project demonstrates frontend development, backend routing, REST API integration, form handling, validation, and persistent data storage. Customize the title, theme, and features before submitting it as your own work.
