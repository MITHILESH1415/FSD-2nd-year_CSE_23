const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function start() {
    await client.connect();
    console.log("MongoDB Connected!");

    const db = client.db("studentDB");
    const students = db.collection("students");

    app.post("/insert", async (req, res) => {
        const result = await students.insertMany([
            { name: "Rahul", age: 21, course: "CSE" },
            { name: "Aman", age: 19, course: "CSE" },
            { name: "Priya", age: 22, course: "IT" },
            { name: "Neha", age: 20, course: "CSE" },
            { name: "Karan", age: 23, course: "IT" }
        ]);

        res.json({
            message: "5 Students Inserted Successfully!"
        });
    });

    app.get("/students", async (req, res) => {
        const data = await students.find().toArray();
        res.json(data);
    });

    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}

start();