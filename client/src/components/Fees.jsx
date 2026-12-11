import { useEffect, useState } from "react";

function Fees() {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [month, setMonth] = useState("");
  const [totalFee, setTotalFee] = useState("");
  const [paidAmount, setPaidAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [message, setMessage] = useState("");

  const [feeSummary, setFeeSummary] = useState({
    total_fee: 0,
    paid_fee: 0,
    pending_fee: 0,
    overdue_fee: 0,
  });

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

  const fetchFees = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/fees"
      );

      const data = await response.json();

      setFees(data);

      // Calculate fee summary
      const totalFeeAmount = data.reduce(
        (sum, fee) => sum + Number(fee.total_fee || 0),
        0
      );

      const paidFeeAmount = data.reduce(
        (sum, fee) => sum + Number(fee.paid_amount || 0),
        0
      );

      const pendingFeeAmount = data.reduce(
        (sum, fee) => sum + Number(fee.pending_amount || 0),
        0
      );

      const overdueFeeAmount = data.reduce(
        (sum, fee) =>
          sum +
          (fee.status === "Overdue"
            ? Number(fee.pending_amount || 0)
            : 0),
        0
      );

      setFeeSummary({
        total_fee: totalFeeAmount,
        paid_fee: paidFeeAmount,
        pending_fee: pendingFeeAmount,
        overdue_fee: overdueFeeAmount,
      });

    } catch (error) {
      console.error("Error fetching fees:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchFees();
  }, []);

  const saveFee = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/fees",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            student_id: studentId,
            fee_month: month,
            total_fee: totalFee,
            paid_amount: paidAmount || 0,
            payment_date: paymentDate || null,
            due_date: dueDate || null,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Fee saved successfully!");

        setStudentId("");
        setMonth("");
        setTotalFee("");
        setPaidAmount("");
        setPaymentDate("");
        setDueDate("");

        // Refresh fee records and summary
        fetchFees();

      } else {
        setMessage("❌ " + data.message);
      }

    } catch (error) {
      console.error("Error saving fee:", error);
      setMessage("❌ Server से connection नहीं हो पाया.");
    }
  };

  return (
    <section className="fees-section" id="fees">
      <div className="fees-container">

        <h2>Fees Management</h2>

        <p>
          Manage monthly student fees, due dates and payment records.
        </p>

        <form onSubmit={saveFee} className="fees-form">

          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
          >
            <option value="">Select Student</option>

            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name} - Class {student.class}
              </option>
            ))}
          </select>

          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Total Fee"
            value={totalFee}
            onChange={(e) => setTotalFee(e.target.value)}
            min="0"
            required
          />

          <input
            type="number"
            placeholder="Paid Amount"
            value={paidAmount}
            onChange={(e) => setPaidAmount(e.target.value)}
            min="0"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />

          <input
            type="date"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
          />

          <button type="submit">
            Save Fee
          </button>

        </form>

        {message && (
          <p className="fees-message">
            {message}
          </p>
        )}

        {/* Fee Summary */}

        <div className="fee-summary">

          <div className="fee-summary-card">
            <h4>Total Fees</h4>
            <strong>
              ₹{feeSummary.total_fee.toLocaleString()}
            </strong>
          </div>

          <div className="fee-summary-card">
            <h4>Collected</h4>
            <strong>
              ₹{feeSummary.paid_fee.toLocaleString()}
            </strong>
          </div>

          <div className="fee-summary-card">
            <h4>Pending</h4>
            <strong>
              ₹{feeSummary.pending_fee.toLocaleString()}
            </strong>
          </div>

          <div className="fee-summary-card">
            <h4>Overdue</h4>
            <strong>
              ₹{feeSummary.overdue_fee.toLocaleString()}
            </strong>
          </div>

        </div>

        <h3>Fee Records</h3>

        {fees.length === 0 ? (
          <p>No fee records found.</p>
        ) : (
          <div className="fees-table-wrapper">

            <table className="fees-table">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Month</th>
                  <th>Total Fee</th>
                  <th>Paid</th>
                  <th>Pending</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Payment Date</th>
                </tr>
              </thead>

              <tbody>

                {fees.map((fee) => (
                  <tr key={fee.id}>

                    <td>{fee.name}</td>

                    <td>
                      {fee.class} - {fee.section}
                    </td>

                    <td>
                      {fee.fee_month}
                    </td>

                    <td>
                      ₹{Number(fee.total_fee || 0).toFixed(2)}
                    </td>

                    <td>
                      ₹{Number(fee.paid_amount || 0).toFixed(2)}
                    </td>

                    <td>
                      ₹{Number(fee.pending_amount || 0).toFixed(2)}
                    </td>

                    <td>
                      {fee.due_date
                        ? fee.due_date.substring(0, 10)
                        : "-"}
                    </td>

                    <td>
                      {fee.status}
                    </td>

                    <td>
                      {fee.payment_date
                        ? fee.payment_date.substring(0, 10)
                        : "-"}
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

export default Fees;