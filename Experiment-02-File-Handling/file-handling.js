
const fs = require('fs');

// 1. Create and write data into a file
fs.writeFileSync('student.txt', 'Welcome to Node.js File Handling!\n');
console.log('File created and data written successfully.');

// 2. Read data from the file
const data = fs.readFileSync('student.txt', 'utf8');
console.log('File Content:', data);

// 3. Append new data
fs.appendFileSync('student.txt', 'This is Experiment 2.\n');
console.log('Data appended successfully.');

// 4. Read updated data
const updatedData = fs.readFileSync('student.txt', 'utf8');
console.log('Updated File Content:\n' + updatedData);

// 5. Rename the file
fs.renameSync('student.txt', 'student-record.txt');
console.log('File renamed successfully.');

// 6. Delete the file
fs.unlinkSync('student-record.txt');
console.log('File deleted successfully.');
