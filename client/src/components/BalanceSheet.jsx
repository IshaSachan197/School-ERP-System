import { useEffect, useState } from "react";

function BalanceSheet() {
  const [balances, setBalances] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBalance = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/fee-balance"
      );

      const data = await response.json();

      if (response.ok) {
        setBalances(data);
      }
    } catch (error) {
      console.error("Error fetching balance:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  const totalFee = balances.reduce(
    (sum, student) => sum + Number(student.total_fee || 0),
    0
  );

  const totalPaid = balances.reduce(
    (sum, student) => sum + Number(student.paid_fee || 0),
    0
  );

  const totalPending = balances.reduce(
    (sum, student) => sum + Number(student.pending_fee || 0),
    0
  );

  const totalOverdue = balances.reduce(
    (sum, student) => sum + Number(student.overdue_fee || 0),
    0
  );

  return (
    <section className="balance-section" id="balance-sheet">
      <div className="balance-container">

        <h2>Fee Balance Sheet</h2>

        <p className="balance-intro">
          Automatic student-wise fee balance and payment summary.
        </p>

        <div className="balance-summary">

          <div className="balance-card">
            <h4>Total Fees</h4>
            <strong>
              ₹{totalFee.toLocaleString()}
            </strong>
          </div>

          <div className="balance-card">
            <h4>Total Collected</h4>
            <strong>
              ₹{totalPaid.toLocaleString()}
            </strong>
          </div>

          <div className="balance-card">
            <h4>Total Pending</h4>
            <strong>
              ₹{totalPending.toLocaleString()}
            </strong>
          </div>

          <div className="balance-card">
            <h4>Total Overdue</h4>
            <strong>
              ₹{totalOverdue.toLocaleString()}
            </strong>
          </div>

        </div>

        <h3>Student Balance</h3>

        {loading ? (
          <p>Loading balance sheet...</p>
        ) : balances.length === 0 ? (
          <p>No student records found.</p>
        ) : (
          <div className="balance-table-wrapper">

            <table className="balance-table">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Roll No.</th>
                  <th>Total Fee</th>
                  <th>Paid</th>
                  <th>Pending</th>
                  <th>Overdue</th>
                </tr>
              </thead>

              <tbody>

                {balances.map((student) => (
                  <tr key={student.student_id}>

                    <td>{student.name}</td>

                    <td>
                      {student.class} - {student.section}
                    </td>

                    <td>
                      {student.roll_no || "-"}
                    </td>

                    <td>
                      ₹{Number(student.total_fee || 0).toLocaleString()}
                    </td>

                    <td>
                      ₹{Number(student.paid_fee || 0).toLocaleString()}
                    </td>

                    <td>
                      ₹{Number(student.pending_fee || 0).toLocaleString()}
                    </td>

                    <td>
                      ₹{Number(student.overdue_fee || 0).toLocaleString()}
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

export default BalanceSheet;