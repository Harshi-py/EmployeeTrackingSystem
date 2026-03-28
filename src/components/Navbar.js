import React from "react";
import logo from "../assets/nexer-logo.png";
import "./Navbar.css";

const Navbar = () => {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="navbar">
      <h2>Employee Presence System</h2>
      <div>
        <img src={logo} alt="Nexer" className="nav-logo" />
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;