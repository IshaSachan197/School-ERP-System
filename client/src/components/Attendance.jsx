import { useEffect, useState } from "react";

function Attendance({ teacher, onLogout }) {
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/students"
        );

        const data = await response.json();

        if (response.ok) {
          const filteredStudents = teacher
            ? data.filter(
                (student) =>
                  String(student.class).trim() ===
                    String(teacher.class_name).trim() &&
                  String(student.section).trim().toUpperCase() ===
                    String(teacher.section).trim().toUpperCase()
              )
            : data;

          setStudents(filteredStudents);
        }
      } catch (error) {
        console.error("Error fetching students:", error);
        setMessage("❌ Students load नहीं हो पाए.");
      }
    };

    fetchStudents();
  }, [teacher]);

  const markAttendance = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/attendance",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            student_id: studentId,
            attendance_date: date,
            status,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Attendance marked successfully!");
        setStudentId("");
        setDate("");
        setStatus("Present");
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      setMessage("❌ Server से connection नहीं हो पाया.");
    }
  };

  return (
    <section className="attendance-section" id="attendance">
      <div className="attendance-container">

        <div className="teacher-attendance-header">
          <div>
            <h2>Attendance Management</h2>

            {teacher && (
              <p>
                Teacher: <strong>{teacher.name}</strong>
                <br />
                Class: <strong>{teacher.class_name}</strong> -{" "}
                <strong>{teacher.section}</strong>
              </p>
            )}
          </div>

          {teacher && onLogout && (
            <button
              type="button"
              className="teacher-logout-button"
              onClick={onLogout}
            >
              Logout
            </button>
          )}
        </div>

        {!teacher && (
          <p>Mark daily attendance for students.</p>
        )}

        <form onSubmit={markAttendance}>

          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
          >
            <option value="">Select Student</option>

            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>

          <button type="submit">
            Mark Attendance
          </button>

        </form>

        {message && (
          <p className="attendance-message">
            {message}
          </p>
        )}

        {teacher && students.length === 0 && (
          <p>
            No students found for Class {teacher.class_name} -{" "}
            {teacher.section}.
          </p>
        )}

      </div>
    </section>
  );
}

export default Attendance;