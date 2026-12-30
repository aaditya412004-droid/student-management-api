# Student Management API

A RESTful API developed using Node.js, Express.js, and MySQL for managing student records.

## Technologies Used
- Node.js
- Express.js
- MySQL
- JavaScript
- REST API
- Nodemon

## Features
- Add student records
- View all students
- View student by ID
- Update student details
- Delete student records
- MySQL database connectivity

## Project Structure

```text
Student-Management-API/
├── config/
│   └── db.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/aaditya412004-droid/student-management-api.git
```

2. Open the project folder:

```bash
cd student-management-api
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root folder and configure your database credentials:

```env
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
PORT=5000
```

5. Create a MySQL database named:

```sql
CREATE DATABASE student_management_db;
```

6. Start the server:

```bash
npm run dev
```

## API Test

Open this URL in your browser:

http://localhost:5000/

## Developer

Aditya Pandey

Student Management API – Backend Development Project.