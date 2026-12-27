
const express = require("express");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Sample student data
let students = [
    { id: 1, name: "Rahul", branch: "ECE" },
    { id: 2, name: "Ankit", branch: "ECE" }
];

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Student REST API");
});

// GET: All Students
app.get("/students", (req, res) => {
    res.json(students);
});

// GET: Student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// POST: Add New Student
app.post("/students", (req, res) => {
    const { name, branch } = req.body;

    if (!name || !branch) {
        return res.status(400).json({
            message: "Name and branch are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        branch
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT: Update Student
app.put("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, branch } = req.body;

    if (name !== undefined) student.name = name;
    if (branch !== undefined) student.branch = branch;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE: Delete Student
app.delete("/students/:id", (req, res) => {
    const index = students.findIndex(
        s => s.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// Server Start
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
