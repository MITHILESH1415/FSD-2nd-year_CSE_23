# Experiment 8: MongoDB CRUD Operations

## Requirements
- MongoDB Community Server running locally
- MongoDB Shell (`mongosh`) or MongoDB Compass

## Run
Open Terminal and start `mongosh`. Copy commands from `commands.js` and run them in order. The first command selects/creates `studentDB`.

## Operations
1. Insert five student documents.
2. Display all documents with `db.students.find()`.
3. Find students older than 20 using `$gt`.
4. Update Diya's age to 22 using `$set`.
5. Delete Meera and verify the final collection.
