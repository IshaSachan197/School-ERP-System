import { useState } from "react";

function Login() {
  const [message, setMessage] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    setMessage("Login details submitted successfully!");
  }

  return (
    <section className="login" id="login">
      <div className="login-box">

        <h2>School ERP Login</h2>

        <p>
          Login to access the School Management Portal
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Username"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <select required>
            <option value="">Select User Type</option>
            <option value="student">Student</option>
            <option value="parent">Parent</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Administrator</option>
          </select>

          <button type="submit">
            Login
          </button>

        </form>

        {message && (
          <p className="login-message">
            {message}
          </p>
        )}

      </div>
    </section>
  );
}

export default Login;