Experiment 09: REST API Development

Aim
To develop a REST API using Node.js and Express.js to perform CRUD operations on student data.

Requirements
- Node.js
- Visual Studio Code
- Postman
- Express.js

Installation
npm init -y
npm install express


Procedure
1. Create a project folder named `Experiment-09-REST-API`.
2. Initialize the Node.js project using `npm init -y`.
3. Install Express.js using `npm install express`.
4. Create a file named `server.js`.
5. Import Express and create an application.
6. Use `express.json()` middleware to handle JSON data.
7. Create routes to perform CRUD operations.
8. Start the server using `node server.js`.
9. Test all API endpoints using Postman.

API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |

Run the Project
```bash
node server.js
```

Server URL:
`http://localhost:5000`

Testing
All API endpoints were tested successfully using Postman.

- GET – Retrieve student records.
- POST – Add a new student.
- PUT – Update student details.
- DELETE – Delete a student record.

Result
Successfully developed and tested a Student REST API using Node.js and Express.js with CRUD operations.