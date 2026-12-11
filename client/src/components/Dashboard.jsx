import { useEffect, useState } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
  students: 0,
  teachers: 0,
  results: 0,
  total_fee: 0,
  paid_fee: 0,
  pending_fee: 0,
  overdue_fee: 0,
});

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/dashboard"
        );

        const data = await response.json();

        if (response.ok) {
          setStats(data);
        }
      } catch (error) {
        console.error("Error fetching dashboard:", error);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <section className="dashboard" id="dashboard">
      <div className="dashboard-container">

        <h2>School ERP Dashboard</h2>

        <p className="dashboard-intro">
          Manage school activities and student information from one place.
        </p>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <div className="dashboard-icon">👨‍🎓</div>
            <h3>Students</h3>
            <strong>{stats.students}</strong>
            <p>Total registered students.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">👩‍🏫</div>
            <h3>Teachers</h3>
            <strong>{stats.teachers}</strong>
            <p>Total teachers in the system.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">📝</div>
            <h3>Examination</h3>
            <strong>{stats.results}</strong>
            <p>Total result records.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">💰</div>
            <h3>Total Fees</h3>
            <strong>
              ₹{Number(stats.total_fee).toLocaleString()}
            </strong>
            <p>Total fee amount.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">✅</div>
            <h3>Paid Fees</h3>
            <strong>
              ₹{Number(stats.paid_fee).toLocaleString()}
            </strong>
            <p>Total fees received.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-icon">⏳</div>
            <h3>Pending Fees</h3>
            <strong>
              ₹{Number(stats.pending_fee).toLocaleString()}
            </strong>
            <p>Fees still pending.</p>
          </div>
          <div className="dashboard-card">
  <div className="dashboard-icon">🔴</div>
  <h3>Overdue Fees</h3>
  <strong>
    ₹{Number(stats.overdue_fee).toLocaleString()}
  </strong>
  <p>Fees past their due date.</p>
</div>

        </div>

      </div>
    </section>
  );
}

export default Dashboard;