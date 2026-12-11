require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Database Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Check database connection
db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err.message);
  } else {
    console.log("MySQL database connected successfully!");
  }
});

// Test API
app.get("/", (req, res) => {
  res.json({
    message: "School ERP Backend is running successfully!"
  });
});
// Add a new student
app.post("/api/students", (req, res) => {
  const {
    name,
    father_name,
    mother_name,
    class: studentClass,
    section,
    roll_no,
    date_of_birth,
    phone,
    address
  } = req.body;

  const sql = `
    INSERT INTO students
    (name, father_name, mother_name, class, section, roll_no,
     date_of_birth, phone, address)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    name,
    father_name,
    mother_name,
    studentClass,
    section,
    roll_no,
    date_of_birth,
    phone,
    address
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.log("Error adding student:", err.message);
      return res.status(500).json({
        message: "Failed to add student"
      });
    }

    res.status(201).json({
      message: "Student added successfully!",
      studentId: result.insertId
    });
  });
});
// Get all students
app.get("/api/students", (req, res) => {
  const sql = `
  SELECT
    id,
    name,
    father_name,
    mother_name,
    class,
    section,
    roll_no,
    DATE_FORMAT(date_of_birth, '%Y-%m-%d') AS date_of_birth,
    phone,
    address,
    DATE_FORMAT(admission_date, '%Y-%m-%d') AS admission_date
  FROM students
  ORDER BY id DESC
`;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("Error fetching students:", err.message);

      return res.status(500).json({
        message: "Failed to fetch students"
      });
    }

    res.json(results);
  });
});
// Update a student
app.put("/api/students/:id", (req, res) => {
  const { id } = req.params;

  const {
    name,
    father_name,
    mother_name,
    class: studentClass,
    section,
    roll_no,
    date_of_birth,
    phone,
    address
  } = req.body;

  const sql = `
    UPDATE students
    SET
      name = ?,
      father_name = ?,
      mother_name = ?,
      class = ?,
      section = ?,
      roll_no = ?,
      date_of_birth = ?,
      phone = ?,
      address = ?
    WHERE id = ?
  `;

  const values = [
    name,
    father_name,
    mother_name,
    studentClass,
    section,
    roll_no,
    date_of_birth,
    phone,
    address,
    id
  ];

  db.query(sql, values, (err) => {
    if (err) {
      console.log("Error updating student:", err.message);

      return res.status(500).json({
        message: "Failed to update student"
      });
    }

    res.json({
      message: "Student updated successfully!"
    });
  });
});


// Delete a student
app.delete("/api/students/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM students WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      console.log("Error deleting student:", err.message);

      return res.status(500).json({
        message: "Failed to delete student"
      });
    }

    res.json({
      message: "Student deleted successfully!"
    });
  });
});
// Create attendance table if it does not exist
const attendanceTable = `
  CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('Present', 'Absent') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, attendance_date)
  )
`;

db.query(attendanceTable, (err) => {
  if (err) {
    console.log("Error creating attendance table:", err.message);
  } else {
    console.log("Attendance table ready!");
  }
});
// Mark student attendance
app.post("/api/attendance", (req, res) => {
  const {
    student_id,
    attendance_date,
    status
  } = req.body;

  const sql = `
    INSERT INTO attendance
    (student_id, attendance_date, status)
    VALUES (?, ?, ?)
  `;

  const values = [
    student_id,
    attendance_date,
    status
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.log("Error marking attendance:", err.message);

      // Attendance already exists for this student and date
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
          message: "Attendance already marked for this student today."
        });
      }

      return res.status(500).json({
        message: "Failed to mark attendance."
      });
    }

    res.status(201).json({
      message: "Attendance marked successfully!",
      attendanceId: result.insertId
    });
  });
});
// Get attendance records
app.get("/api/attendance", (req, res) => {
  const sql = `
    SELECT
      attendance.id,
      students.name,
      students.class,
      students.section,
      students.roll_no,
      attendance.attendance_date,
      attendance.status
    FROM attendance
    JOIN students
      ON attendance.student_id = students.id
    ORDER BY attendance.attendance_date DESC, students.name ASC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("Error fetching attendance:", err.message);

      return res.status(500).json({
        message: "Failed to fetch attendance records"
      });
    }

    res.json(results);
  });
});
// Add or update monthly fee
app.post("/api/fees", (req, res) => {
  const {
    student_id,
    fee_month,
    total_fee,
    paid_amount,
    payment_date,
    due_date
  } = req.body;

  const total = Number(total_fee);
  const paid = Number(paid_amount || 0);

  let status = "Pending";

  if (paid >= total) {
    status = "Paid";
  } else if (paid > 0) {
    status = "Partial";
  }

  const sql = `
    INSERT INTO fees
    (
      student_id,
      fee_month,
      total_fee,
      paid_amount,
      payment_date,
      due_date,
      status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)

    ON DUPLICATE KEY UPDATE
      total_fee = VALUES(total_fee),
      paid_amount = VALUES(paid_amount),
      payment_date = VALUES(payment_date),
      due_date = VALUES(due_date),
      status = VALUES(status)
  `;

  const values = [
    student_id,
    fee_month,
    total,
    paid,
    payment_date || null,
    due_date || null,
    status
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.log("Error saving fee:", err.message);

      return res.status(500).json({
        message: "Failed to save fee"
      });
    }

    res.json({
      message: "Fee saved successfully!",
      status: status
    });
  });
});

// Get all fee records
app.get("/api/fees", (req, res) => {
  const sql = `
    SELECT
      fees.id,
      students.name,
      students.class,
      students.section,
      students.roll_no,
      fees.fee_month,
      fees.total_fee,
      fees.paid_amount,
      (fees.total_fee - fees.paid_amount) AS pending_amount,
      fees.due_date,
      fees.payment_date,
      fees.status
    FROM fees
    JOIN students
      ON fees.student_id = students.id
    ORDER BY fees.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("Error fetching fees:", err.message);

      return res.status(500).json({
        message: "Failed to fetch fee records"
      });
    }

    res.json(results);
  });
});
// Create results table if it does not exist
const resultsTable = `
  CREATE TABLE IF NOT EXISTS results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    exam_name VARCHAR(100) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    total_marks DECIMAL(10,2) NOT NULL,
    marks_obtained DECIMAL(10,2) NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    grade VARCHAR(5) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

db.query(resultsTable, (err) => {
  if (err) {
    console.log("Error creating results table:", err.message);
  } else {
    console.log("Results table ready!");
  }
});
// Add exam result
app.post("/api/results", (req, res) => {
  const {
    student_id,
    exam_name,
    subject,
    total_marks,
    marks_obtained
  } = req.body;

  const total = Number(total_marks);
  const obtained = Number(marks_obtained);

  if (obtained > total) {
    return res.status(400).json({
      message: "Marks obtained cannot be greater than total marks."
    });
  }

  const percentage = (obtained / total) * 100;

  let grade;

  if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 70) {
    grade = "B";
  } else if (percentage >= 60) {
    grade = "C";
  } else if (percentage >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  const sql = `
    INSERT INTO results
    (student_id, exam_name, subject, total_marks, marks_obtained, percentage, grade)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    student_id,
    exam_name,
    subject,
    total,
    obtained,
    percentage.toFixed(2),
    grade
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.log("Error saving result:", err.message);

      return res.status(500).json({
        message: "Failed to save result."
      });
    }

    res.status(201).json({
      message: "Result saved successfully!",
      resultId: result.insertId
    });
  });
});


// Get all exam results
app.get("/api/results", (req, res) => {
  const sql = `
    SELECT
      results.id,
      students.name,
      students.class,
      students.section,
      students.roll_no,
      results.exam_name,
      results.subject,
      results.total_marks,
      results.marks_obtained,
      results.percentage,
      results.grade
    FROM results
    JOIN students
      ON results.student_id = students.id
    ORDER BY results.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("Error fetching results:", err.message);

      return res.status(500).json({
        message: "Failed to fetch results."
      });
    }

    res.json(results);
  });
});
// Create teachers table if it does not exist
const teachersTable = `
  CREATE TABLE IF NOT EXISTS teachers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    subject VARCHAR(100),
    class_name VARCHAR(50),
    section VARCHAR(20),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

db.query(teachersTable, (err) => {
  if (err) {
    console.log("Error creating teachers table:", err.message);
  } else {
    console.log("Teachers table ready!");
  }
});
app.post("/api/teachers", (req, res) => {
  const {
    name,
    subject,
    class_name,
    section,
    phone,
    username,
    password
  } = req.body;

  const sql = `
    INSERT INTO teachers
    (name, subject, class_name, section, phone, username, password)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    name,
    subject,
    class_name,
    section,
    phone,
    username,
    password
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.log("Error adding teacher:", err.message);

      return res.status(500).json({
        message: "Failed to add teacher."
      });
    }

    res.status(201).json({
      message: "Teacher added successfully!",
      teacherId: result.insertId
    });
  });
});


// Get all teachers
app.get("/api/teachers", (req, res) => {
  const sql = `
    SELECT *
    FROM teachers
    ORDER BY id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("Error fetching teachers:", err.message);

      return res.status(500).json({
        message: "Failed to fetch teachers."
      });
    }

    res.json(results);
  });
});


// Delete teacher
app.delete("/api/teachers/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM teachers WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log("Error deleting teacher:", err.message);

      return res.status(500).json({
        message: "Failed to delete teacher."
      });
    }

    res.json({
      message: "Teacher deleted successfully!"
    });
  });
});


// Teacher Login
app.post("/api/teacher-login", (req, res) => {
  const { username, password } = req.body;

  const sql = `
    SELECT id, name, subject, class_name, section
    FROM teachers
    WHERE username = ? AND password = ?
  `;

  db.query(sql, [username, password], (err, results) => {
    if (err) {
      console.log("Teacher login error:", err.message);

      return res.status(500).json({
        message: "Login failed."
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        message: "Invalid username or password."
      });
    }

    res.json({
      message: "Teacher login successful!",
      teacher: results[0]
    });
  });
});
// Dashboard statistics
app.get("/api/dashboard", (req, res) => {
  const queries = {
    students: "SELECT COUNT(*) AS total FROM students",
    teachers: "SELECT COUNT(*) AS total FROM teachers",
    results: "SELECT COUNT(*) AS total FROM results",
   fees: `
  SELECT
    COALESCE(SUM(total_fee), 0) AS total_fee,
    COALESCE(SUM(paid_amount), 0) AS paid_fee,
    COALESCE(SUM(total_fee - paid_amount), 0) AS pending_fee,
    COALESCE(
      SUM(
        CASE
          WHEN due_date < CURDATE()
               AND total_fee > paid_amount
          THEN total_fee - paid_amount
          ELSE 0
        END
      ),
      0
    ) AS overdue_fee
  FROM fees
`
  };

  db.query(queries.students, (err, studentResult) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch student count"
      });
    }

    db.query(queries.teachers, (err, teacherResult) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to fetch teacher count"
        });
      }

      db.query(queries.results, (err, resultResult) => {
        if (err) {
          return res.status(500).json({
            message: "Failed to fetch result count"
          });
        }

        db.query(queries.fees, (err, feeResult) => {
          if (err) {
            return res.status(500).json({
              message: "Failed to fetch fee details"
            });
          }

          res.json({
  students: studentResult[0].total,
  teachers: teacherResult[0].total,
  results: resultResult[0].total,
  total_fee: feeResult[0].total_fee,
  paid_fee: feeResult[0].paid_fee,
  pending_fee: feeResult[0].pending_fee,
  overdue_fee: feeResult[0].overdue_fee
});
        });
      });
    });
  });
});
// Add login fields to teachers table if they do not exist
db.query(
  "ALTER TABLE teachers ADD COLUMN username VARCHAR(100) UNIQUE",
  (err) => {
    if (err && !err.message.includes("Duplicate column")) {
      console.log("Username column:", err.message);
    }
  }
);

db.query(
  "ALTER TABLE teachers ADD COLUMN password VARCHAR(255)",
  (err) => {
    if (err && !err.message.includes("Duplicate column")) {
      console.log("Password column:", err.message);
    }
  }
);
// Add due_date column to fees table if it does not exist
db.query(
  "ALTER TABLE fees ADD COLUMN due_date DATE NULL",
  (err) => {
    if (err) {
      if (err.code === "ER_DUP_FIELDNAME") {
        console.log("Due date column already exists.");
      } else {
        console.log("Error adding due date column:", err.message);
      }
    } else {
      console.log("Due date column added successfully!");
    }
  }
);
const PORT = 5000;
app.get("/api/fee-balance", (req, res) => {
  const sql = `
    SELECT
      students.id AS student_id,
      students.name,
      students.class,
      students.section,
      students.roll_no,

      COALESCE(SUM(fees.total_fee), 0) AS total_fee,
      COALESCE(SUM(fees.paid_amount), 0) AS paid_fee,
      COALESCE(
        SUM(fees.total_fee - fees.paid_amount),
        0
      ) AS pending_fee,

      COALESCE(
        SUM(
          CASE
            WHEN fees.due_date < CURDATE()
                 AND fees.total_fee > fees.paid_amount
            THEN fees.total_fee - fees.paid_amount
            ELSE 0
          END
        ),
        0
      ) AS overdue_fee

    FROM students

    LEFT JOIN fees
      ON students.id = fees.student_id

    GROUP BY
      students.id,
      students.name,
      students.class,
      students.section,
      students.roll_no

    ORDER BY students.name ASC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("Error fetching fee balance:", err.message);

      return res.status(500).json({
        message: "Failed to fetch fee balance"
      });
    }

    res.json(results);
  });
});

app.listen(PORT, () => {
  console.log(`School ERP server running on http://localhost:${PORT}`);
});