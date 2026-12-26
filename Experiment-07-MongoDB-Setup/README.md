Experiment 7: MongoDB Database and Collection Setup

Aim
To create a MongoDB database named studentDB and a collection named students.

Requirements
- MongoDB Server
- MongoDB Shell (mongosh)
- Visual Studio Code
- PowerShell

Procedure
1. Check MongoDB Shell version.
2. Connect to MongoDB using mongosh.
3. Create database studentDB.
4. Create collection students.
5. Insert a sample student document.
6. Retrieve the document using find().
7. Verify the database and collection.

Commands Used
- use studentDB
- db.createCollection("students")
- db.students.insertOne()
- db.students.find().pretty()
- show collections
- show dbs

Result
Successfully created the studentDB database and students collection, inserted a sample student record, and verified the stored document.