import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Signup = () => {
  const [role, setRole] = useState("Patient");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    const user = {
      name: e.target[0].value,
      email: e.target[1].value,
      password: e.target[2].value,
      role,
    };

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Signup successful!");
        navigate("/login");
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      alert("Error connecting to backend server");
    }
  };

  return (
    <div className="auth-page">
      <h1 className="main-title">Hospital OPD Management System</h1>

      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="subtitle">
          Register to book and manage OPD appointments
        </p>

        <form onSubmit={handleSignup}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Patient">Patient</option>
            <option value="Doctor">Doctor</option>
            <option value="Admin">Admin</option>
          </select>

          <button type="submit">Sign Up</button>
        </form>

        <p className="switch-auth">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
