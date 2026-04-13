
---

```markdown
# Task Manager — Full Stack Web App

A full stack task management application built with React, Node.js, Express and MySQL.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL |
| API Style | REST (GET, POST, PUT, DELETE) |
| Version Control | Git, GitHub |

## Features

- Add tasks with title, description and status
- Update task status (To Do / In Progress / Done)
- Delete tasks with confirmation
- Real time status counter (todo / in progress / done)
- Data persists in MySQL database
- Error handling for failed API calls

## Project Structure


task-manager/
├── backend/
│   ├── db.js            → MySQL connection pool
│   ├── server.js        → Express REST API (all endpoints)
│   ├── .env             → Environment variables (not pushed to GitHub)
│   └── package.json     → Backend dependencies
└── frontend/
    └── src/
        ├── components/
        │   ├── TaskForm.jsx     → Form to add new tasks
        │   ├── TaskItem.jsx     → Single task card with status and delete
        │   └── TaskList.jsx     → Renders all task cards
        ├── App.jsx              → Main component, fetches data from API
        └── App.css              → All styling


## How to Run Locally

### Prerequisites
- Node.js (v18 or above)
- MySQL installed and running

### 1. Database Setup

Open MySQL and run:

```sql
CREATE DATABASE taskmanager;
USE taskmanager;

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('todo', 'in-progress', 'done') DEFAULT 'todo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=taskmanager
PORT=5000
```

Start the backend server:

```bash
node server.js
```

Server runs at: http://localhost:5000

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open in browser: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Fetch all tasks |
| POST | /tasks | Create a new task |
| PUT | /tasks/:id | Update an existing task |
| DELETE | /tasks/:id | Delete a task |

## How It Works

```
User fills form → React captures input (useState)
      ↓
Click Add Task → axios sends POST to backend
      ↓
Express receives request → runs SQL INSERT query
      ↓
MySQL saves task to database
      ↓
Backend returns saved task
      ↓
React updates the screen instantly (setTasks)
```

---
