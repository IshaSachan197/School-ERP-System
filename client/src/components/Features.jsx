import studentsPhoto from "../assets/students-achievement.jpg.png";
function Features() {
  return (
    <section className="features" id="features">
      <h2>Our School ERP Features</h2>

      <div className="feature-container">

        <div className="feature-card">
          <div className="feature-icon">📋</div>
          <h3>Attendance</h3>
          <p>
            Track daily attendance of students and teachers easily.
          </p>
        </div>

        <div className="feature-card student-card">
          <img
            src={studentsPhoto}
            alt="Students Achievement"
            className="feature-image"
          />

          <h3>Students</h3>
          <p>
            Manage student information, academic records and achievements.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">👨‍👩‍👧</div>
          <h3>Parents</h3>
          <p>
            Keep parents connected with school activities and updates.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Examination</h3>
          <p>
            Manage examinations, marks and student results efficiently.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;