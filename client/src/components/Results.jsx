import { useEffect, useState } from "react";

function Results() {
  const [students, setStudents] = useState([]);
  const [results, setResults] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [examName, setExamName] = useState("");
  const [subject, setSubject] = useState("");
  const [totalMarks, setTotalMarks] = useState("");
  const [marksObtained, setMarksObtained] = useState("");

  const [message, setMessage] = useState("");

  const fetchStudents = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/students"
      );

      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const fetchResults = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/results"
      );

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchResults();
  }, []);

  const saveResult = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/results",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            student_id: studentId,
            exam_name: examName,
            subject: subject,
            total_marks: totalMarks,
            marks_obtained: marksObtained,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(
          `✅ ${data.message}`
        );

        setStudentId("");
        setExamName("");
        setSubject("");
        setTotalMarks("");
        setMarksObtained("");

        fetchResults();
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      setMessage("❌ Server से connection नहीं हो पाया.");
    }
  };

  return (
    <section className="results-section" id="results">
      <div className="results-container">

        <h2>Exams & Results</h2>

        <p>
          Add exam marks and automatically calculate percentage and grade.
        </p>

        {/* Add Result */}

        <form
          className="results-form"
          onSubmit={saveResult}
        >

          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
          >
            <option value="">
              Select Student
            </option>

            {students.map((student) => (
              <option
                key={student.id}
                value={student.id}
              >
                {student.name} - Class {student.class}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Exam Name"
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Total Marks"
            value={totalMarks}
            onChange={(e) => setTotalMarks(e.target.value)}
            min="1"
            required
          />

          <input
            type="number"
            placeholder="Marks Obtained"
            value={marksObtained}
            onChange={(e) => setMarksObtained(e.target.value)}
            min="0"
            required
          />

          <button type="submit">
            Save Result
          </button>

        </form>

        {message && (
          <p className="results-message">
            {message}
          </p>
        )}

        {/* Result Records */}

        <h3>Result Records</h3>

        {results.length === 0 ? (
          <p>No result records found.</p>
        ) : (
          <div className="results-table-wrapper">

            <table className="results-table">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Exam</th>
                  <th>Subject</th>
                  <th>Total</th>
                  <th>Obtained</th>
                  <th>Percentage</th>
                  <th>Grade</th>
                </tr>
              </thead>

              <tbody>

                {results.map((result) => (
                  <tr key={result.id}>

                    <td>{result.name}</td>

                    <td>
                      {result.class} - {result.section}
                    </td>

                    <td>{result.exam_name}</td>

                    <td>{result.subject}</td>

                    <td>{result.total_marks}</td>

                    <td>{result.marks_obtained}</td>

                    <td>
                      {result.percentage}%
                    </td>

                    <td>
                      <span className="grade-badge">
                        {result.grade}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>
    </section>
  );
}

export default Results;