import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const credentials = {
      email: e.target[0].value,
      password: e.target[1].value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (response.ok && data.user) {
        // Store user in local storage for frontend routing/session purposes
        localStorage.setItem("user", JSON.stringify(data.user));

        // Role based navigation (handling both cases in case of old data)
        const userRole = data.user.role.toLowerCase();
        if (userRole === "patient") {
          navigate("/patient-dashboard");
        } else if (userRole === "doctor") {
          navigate("/doctor-dashboard");
        } else if (userRole === "admin") {
          navigate("/admin-dashboard");
        }
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      alert("Error connecting to backend server");
    }
  };

  return (
    <div className="auth-page">
      <h1 className="main-title">Hospital OPD Management System</h1>

      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to manage your OPD appointments</p>

        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>

        <p className="switch-auth">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
