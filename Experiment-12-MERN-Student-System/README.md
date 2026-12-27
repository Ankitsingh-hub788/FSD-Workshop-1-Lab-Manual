 Experiment 12 - MERN Student Management System

Aim
To develop a Student Management System using MongoDB, Express.js, React.js and Node.js.

Technologies Used
- MongoDB
- Express.js
- React.js
- Node.js
- Vite

Features
- Display all students
- Add a new student
- Delete a student
- Store student records in MongoDB
- Connect React frontend with Express REST API

Project Structure
Experiment-12-MERN-Student-System/
  backend/
    server.js
    package.json
    .env
  frontend/
    src/
      App.jsx
      App.css
      main.jsx
    index.html
    package.json


How to Run
1. Start MongoDB.
2. Open backend folder and run `node server.js`.
3. Open frontend folder and run `npm run dev`.
4. Open `http://localhost:5173` in the browser.

API Endpoints
- GET /students - Display students
- POST /students - Add student
- DELETE /students/:id - Delete student

Result
The MERN Student Management System was developed and tested successfully. Adding and deleting student records was verified.
