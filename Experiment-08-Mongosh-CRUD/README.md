Experiment 8: CRUD Operations Using MongoDB Shell

Aim
To perform CRUD operations (Create, Read, Update, Delete) using MongoDB Shell.

Requirements
- MongoDB Server
- MongoDB Shell (mongosh)
- Visual Studio Code

Database

studentDB

Collection

students

Operations Performed

1. Create (Insert)
Inserted a new student record using insertOne().

2. Read
Retrieved student records using find().

3. Update
Updated Rahul Kumar's age from 21 to 22 using updateOne().

4. Delete
Deleted Rahul Kumar's record using deleteOne().

Commands Used
- db.students.insertOne()
- db.students.find().pretty()
- db.students.updateOne()
- db.students.deleteOne()
- show dbs
- show collections

Result
Successfully performed all four CRUD operations using MongoDB Shell and verified the final student records.