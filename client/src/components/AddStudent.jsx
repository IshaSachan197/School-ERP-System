import { useState } from "react";

function AddStudent() {
  const [formData, setFormData] = useState({
    name: "",
    father_name: "",
    mother_name: "",
    class: "",
    section: "",
    roll_no: "",
    date_of_birth: "",
    phone: "",
    address: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`✅ ${data.message} Student ID: ${data.studentId}`);

        setFormData({
          name: "",
          father_name: "",
          mother_name: "",
          class: "",
          section: "",
          roll_no: "",
          date_of_birth: "",
          phone: "",
          address: "",
        });
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      setMessage("❌ Server से connection नहीं हो पाया.");
    }
  };

  return (
    <section className="add-student" id="add-student">
      <div className="add-student-container">

        <h2>Add New Student</h2>

        <p>
          Enter student details to save them in the school database.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="father_name"
            placeholder="Father's Name"
            value={formData.father_name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="mother_name"
            placeholder="Mother's Name"
            value={formData.mother_name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="class"
            placeholder="Class"
            value={formData.class}
            onChange={handleChange}
          />

          <input
            type="text"
            name="section"
            placeholder="Section"
            value={formData.section}
            onChange={handleChange}
          />

          <input
            type="text"
            name="roll_no"
            placeholder="Roll Number"
            value={formData.roll_no}
            onChange={handleChange}
          />

          <label>Date of Birth</label>

          <input
            type="date"
            name="date_of_birth"
            value={formData.date_of_birth}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />

          <button type="submit">
            Add Student
          </button>

        </form>

        {message && (
          <div className="student-message">
            {message}
          </div>
        )}

      </div>
    </section>
  );
}

export default AddStudent;