import { useEffect, useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchStudents();
      } else {
        alert("Failed to delete student.");
      }
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  const updateStudent = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${editingStudent.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editingStudent),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setEditingStudent(null);
        fetchStudents();
      } else {
        alert("Failed to update student.");
      }
    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  const filteredStudents = students.filter((student) => {
    const text = search.toLowerCase();

    return (
      student.name?.toLowerCase().includes(text) ||
      student.class?.toLowerCase().includes(text) ||
      student.section?.toLowerCase().includes(text) ||
      student.roll_no?.toLowerCase().includes(text)
    );
  });

  return (
    <section className="student-list-section" id="students">
      <div className="student-list-container">

        <h2>Student Management</h2>

        <p className="student-list-intro">
          Manage all registered students from one place.
        </p>

        <input
          type="text"
          className="student-search"
          placeholder="Search by name, class, section or roll number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredStudents.length === 0 ? (
          <p>No students found.</p>
        ) : (
          <div className="student-table-wrapper">

            <table className="student-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Father's Name</th>
                  <th>Class</th>
                  <th>Section</th>
                  <th>Roll No.</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>

                    <td>{student.id}</td>

                    <td>{student.name}</td>

                    <td>{student.father_name}</td>

                    <td>{student.class}</td>

                    <td>{student.section}</td>

                    <td>{student.roll_no}</td>

                    <td>{student.phone}</td>

                    <td>
                      <button
                        className="edit-button"
                        onClick={() => setEditingStudent({ ...student })}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => deleteStudent(student.id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

        {editingStudent && (
          <div className="edit-student-box">

            <h3>Edit Student</h3>

            <form onSubmit={updateStudent}>

              <input
                type="text"
                placeholder="Student Name"
                value={editingStudent.name || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    name: e.target.value,
                  })
                }
                required
              />

              <input
                type="text"
                placeholder="Father's Name"
                value={editingStudent.father_name || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    father_name: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Mother's Name"
                value={editingStudent.mother_name || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    mother_name: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Class"
                value={editingStudent.class || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    class: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Section"
                value={editingStudent.section || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    section: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Roll Number"
                value={editingStudent.roll_no || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    roll_no: e.target.value,
                  })
                }
              />

              <input
                type="date"
                value={
                  editingStudent.date_of_birth
                    ? editingStudent.date_of_birth.substring(0, 10)
                    : ""
                }
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    date_of_birth: e.target.value,
                  })
                }
              />

              <input
                type="tel"
                placeholder="Phone"
                value={editingStudent.phone || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    phone: e.target.value,
                  })
                }
              />

              <textarea
                placeholder="Address"
                value={editingStudent.address || ""}
                onChange={(e) =>
                  setEditingStudent({
                    ...editingStudent,
                    address: e.target.value,
                  })
                }
              />

              <button type="submit" className="save-button">
                Save Changes
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={() => setEditingStudent(null)}
              >
                Cancel
              </button>

            </form>

          </div>
        )}

      </div>
    </section>
  );
}

export default StudentList;