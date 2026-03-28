import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = () => {
    // Validation
    if (!form.email || !form.password) {
      alert("Enter credentials");
      return;
    }
    if (form.email === "admin" && form.password === "1234") {
      localStorage.setItem("token", "dummy-token");
      if (setIsAuthenticated) {
        setIsAuthenticated(true);
      }
      navigate("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="login-wrapper">
      {/* LEFT SIDE */}
      <div className="login-left">
        <h1 className="title">Employee Presence System</h1>

        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <button onClick={handleLogin}>Login</button>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="branding">
          <h1>Welcome to Nexer</h1>
          <p>Smart Employee Presence System</p>
        </div>
      </div>
    </div>
  );
};

export default Login;