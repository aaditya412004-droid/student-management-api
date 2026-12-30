require("dotenv").config();

const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "127.0.0.1",
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "student_management_db",
    port: 3306,
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed:", err.message);
        return;
    }

    console.log("MySQL Database Connected Successfully!");
});

module.exports = db;