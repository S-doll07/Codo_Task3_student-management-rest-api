# 🎓 Student Management REST API

### Turning student data into structured, manageable resources — one API at a time.

A backend-focused **Student Management REST API** built with **Node.js, Express.js, and MySQL**, designed to perform essential student record operations through RESTful endpoints.

From registering a student to retrieving, updating, and deleting records, this project demonstrates the fundamentals of backend development and database integration.

---

## 🚀 Project Highlights

* **Create:** Register new student records.
* **Read:** Retrieve all students or an individual student by ID.
* **Update:** Modify existing student information.
* **Delete:** Remove student records.
* **Database Integration:** Connect the Express server with MySQL.
* **Structured Backend:** Organize database configuration and API routes into separate modules.

## 🛠️ Tech Stack

| Technology           | Purpose                       |
| -------------------- | ----------------------------- |
| Node.js              | JavaScript runtime            |
| Express.js           | Backend framework             |
| MySQL                | Relational database           |
| mysql2               | MySQL connectivity            |
| dotenv               | Environment configuration     |
| CORS                 | Cross-origin resource sharing |
| Postman / PowerShell | API testing tools             |

## 🏗️ Project Architecture

```text
student-management-api/
│
├── config/
│   └── db.js
│
├── routes/
│   └── studentRoutes.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── .env
```

**Architecture overview:**

* `server.js` – Initializes the Express server and registers API routes.
* `config/db.js` – Establishes the MySQL database connection.
* `routes/studentRoutes.js` – Handles student CRUD operations.
* `.env` – Stores environment-specific configuration securely.

## 🔗 API Documentation

**Base URL:** `http://localhost:5000`

| Method | Endpoint            | Description              |
| ------ | ------------------- | ------------------------ |
| GET    | `/api/students`     | Retrieve all students    |
| GET    | `/api/students/:id` | Retrieve a student by ID |
| POST   | `/api/students`     | Register a new student   |
| PUT    | `/api/students/:id` | Update student details   |
| DELETE | `/api/students/:id` | Delete a student         |

### Example: Register a Student

**POST** `/api/students`

```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "age": 22,
  "course": "Computer Science"
}
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/S-doll07/Codo_Task3_student-management-rest-api.git
```

### 2. Navigate to the project

```bash
cd Codo_Task3_student-management-rest-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create the MySQL database

```sql
CREATE DATABASE student_management;

USE student_management;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    age INT NOT NULL,
    course VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
DB_PORT=3306
```

Replace the password with your own MySQL password. Never upload your `.env` file or database credentials to GitHub.

### 6. Start the server

Development mode:

```bash
npm run dev
```

Standard mode:

```bash
npm start
```

The API will be available at:

`http://localhost:5000`

## 🧪 Testing the API

The CRUD endpoints were tested using PowerShell HTTP requests.

Testing covers:

* Student registration
* Retrieving student records
* Updating student information
* Deleting student records

## 💡 What I Learned

* Building RESTful APIs using Express.js.
* Connecting Node.js applications with MySQL.
* Implementing CRUD operations.
* Organizing backend code using routes and configuration modules.
* Managing environment variables.
* Testing HTTP requests and responses.
* Using Git and GitHub for version control.

## 🤝 Contributors & Collaboration

**Great projects grow through shared ideas and contributions!**

I'm open to connecting with developers, students, and technology enthusiasts interested in:

* Backend development with Node.js and Express.js.
* Database design and MySQL integration.
* API development and testing.
* Improving project structure, validation, and functionality.

Want to contribute or suggest an improvement?

1. Fork this repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request with a clear explanation.

Let's learn, build, and improve together!

## 👩‍💻 Developer

**Sarudharshini B**
B.E. Computer Science and Engineering | Aspiring Software Developer

* GitHub: [@S-doll07](https://github.com/S-doll07)
* Project Repository: [Student Management REST API](https://github.com/S-doll07/Codo_Task3_student-management-rest-api)

---

⭐ If you find this project useful, consider giving it a star!

**Built with curiosity, code, and a commitment to continuous learning.**
