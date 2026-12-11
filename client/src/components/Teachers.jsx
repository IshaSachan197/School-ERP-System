import { useEffect, useState } from "react";

function Teachers() {
  const [teachers, setTeachers] = useState([]);

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const fetchTeachers = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/teachers"
      );

      const data = await response.json();
      setTeachers(data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const addTeacher = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/teachers",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            subject,
            class_name: className,
            section,
            phone,
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(`✅ ${data.message}`);

        setName("");
        setSubject("");
        setClassName("");
        setSection("");
        setPhone("");
        setUsername("");
        setPassword("");

        fetchTeachers();
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      setMessage("❌ Server से connection नहीं हो पाया.");
    }
  };

  const deleteTeacher = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/teachers/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(`✅ ${data.message}`);
        fetchTeachers();
      } else {
        setMessage("❌ Failed to delete teacher.");
      }
    } catch (error) {
      console.error("Error deleting teacher:", error);
    }
  };

  return (
    <section className="teachers-section" id="teachers">
      <div className="teachers-container">

        <h2>Teacher Management</h2>

        <p>
          Manage teacher information and login details from one place.
        </p>

        {/* Add Teacher */}

        <form
          className="teachers-form"
          onSubmit={addTeacher}
        >

          <input
            type="text"
            placeholder="Teacher Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            type="text"
            placeholder="Class"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Section"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Teacher Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Teacher Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Add Teacher
          </button>

        </form>

        {message && (
          <p className="teachers-message">
            {message}
          </p>
        )}

        {/* Teacher Records */}

        <h3>Teacher Records</h3>

        {teachers.length === 0 ? (
          <p>No teachers found.</p>
        ) : (
          <div className="teachers-table-wrapper">

            <table className="teachers-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Subject</th>
                  <th>Class</th>
                  <th>Section</th>
                  <th>Phone</th>
                  <th>Username</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher.id}>

                    <td>{teacher.id}</td>

                    <td>{teacher.name}</td>

                    <td>{teacher.subject}</td>

                    <td>{teacher.class_name}</td>

                    <td>{teacher.section}</td>

                    <td>{teacher.phone}</td>

                    <td>{teacher.username}</td>

                    <td>
                      <button
                        className="teacher-delete-button"
                        onClick={() =>
                          deleteTeacher(teacher.id)
                        }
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

      </div>
    </section>
  );
}

export default Teachers;