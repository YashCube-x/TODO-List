# Todo List App

A full-stack Todo list app built with React (Vite) frontend and Express + MongoDB backend.

## 🌟 Features

- Add, edit, delete todo tasks
- Mark tasks completed/incomplete
- Real-time UI refresh from backend
- Persistent storage using MongoDB
- RESTful API:
  - GET /api/tasks
  - POST /api/tasks
  - PUT /api/tasks/:id
  - DELETE /api/tasks/:id

## 🧩 Tech Stack

- Frontend:
  - React + Vite
  - Tailwind CSS (for modern styling)
  - Axios for API communication
- Backend:
  - Node.js + Express
  - MongoDB (with Mongoose)
- API:
  - CRUD operations on /api/tasks

## 🚀 Local Setup

### 1. Backend

`ash
cd backend
npm install
# create .env with MONGODB_URI and PORT
npm run dev
`

### 2. Frontend

`ash
cd client
npm install
npm run dev
`

- Frontend should run on http://localhost:5173
- Backend should run on http://localhost:3000
- Make sure backend URL in client/src/API/todoapi.js matches backend host.

## 🧪 Usage

1. Type task title and description
2. Click Add Task
3. Click Edit for inline edit
4. Save after editing
5. Click Delete to remove
6. Toggle checkbox to mark complete

## 🛠️ Customization

- Swap colors in client/src/Pages/todo.jsx
- Add new input validation in handler
- Add sorting and filtering on task list
- Add user auth (JWT + sessions)

## 📁 Project structure

- ackend/
  - server.js (Express setup)
  - 
outes/taskRoutes.js
  - controllers/taskController.js
  - Model/Task.js
- client/
  - src/App.jsx, src/main.jsx
  - src/Pages/todo.jsx (UI + handling)
  - src/API/todoapi.js (axios API helpers)

## 📝 Notes

- Must run MongoDB before backend.
- If CORS errors appear, validate backend CORS middleware setup in server.js.
- handleAddTask currently uses setDescription(); for clean reset prefer setDescription().

## 💡 Improvements

- Add  due date, priority, drag-drop reorder
- Add user login/signup
- Add API error handling to display notifications

## 🖼️ App Screenshot

![Todo App Screenshot](client/src/assets/hero.png)

> If the image does not display, be sure the file exists at `client/src/assets/hero.png` and commit it to GitHub (done above).
