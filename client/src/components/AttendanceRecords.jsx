import { useEffect, useState } from "react";

function AttendanceRecords() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");

  const fetchAttendance = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/attendance"
      );

      const data = await response.json();
      setRecords(data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const filteredRecords = records.filter((record) =>
    record.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="attendance-records-section">
      <div className="attendance-records-container">

        <h2>Attendance Records</h2>

        <p>
          View attendance records of all students.
        </p>

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredRecords.length === 0 ? (
          <p>No attendance records found.</p>
        ) : (
          <div className="attendance-table-wrapper">

            <table className="attendance-table">

              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Class</th>
                  <th>Section</th>
                  <th>Roll No.</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>

                    <td>{record.name}</td>

                    <td>{record.class}</td>

                    <td>{record.section}</td>

                    <td>{record.roll_no}</td>

                    <td>
                      {record.attendance_date
                        ? record.attendance_date.substring(0, 10)
                        : ""}
                    </td>

                    <td>
                      {record.status}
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

export default AttendanceRecords;