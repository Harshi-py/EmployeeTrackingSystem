import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

const Dashboard = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  // 🔥 Logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login");
  };

  // 🔥 Normalize (for search)
  const normalize = (val) =>
    val?.toString().trim().toLowerCase().replace(/\s+/g, "");

  // 🔥 Fetch data from backend
  const handleUpload = async () => {
    try {
      const res = await API.get("/presence");

      const formatted = res.data.map((item) => ({
        name: item.employeeName,
        loginTime: item.loginTime,
        logoutTime: item.logoutTime,
        status: item.status,
      }));

      setEmployees(formatted);
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data || "Server error");
      } else if (err.request) {
        alert("No response from server (backend not reachable)");
      } else {
        alert("Error: " + err.message);
      }
    }
  };
  const filteredEmployees = employees.filter((emp) =>
    normalize(emp.name).includes(normalize(search))
  );

  return (
    <div style={{ padding: "20px", background: "#fff", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <div style={headerStyle}>
        <h1>Employee Dashboard</h1>
        <button onClick={handleLogout} style={logoutBtn}>
          Logout
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={inputStyle}
      />

      {/* BUTTON TO FETCH DATA */}
      <div style={cardBox}>
        <h3>Load Employee Data</h3>
        <button onClick={handleUpload} style={buttonStyle}>
          Get Data from Backend
        </button>
      </div>

      {/* TABLE */}
      <div style={cardBox}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#eee" }}>
              <th>Name</th>
              <th>Login</th>
              <th>Logout</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp, index) => (
                <tr key={index}>
                  <td>{emp.name}</td>
                  <td>{emp.loginTime}</td>
                  <td>{emp.logoutTime}</td>
                  <td>{emp.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 🎨 Styles
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
};

const logoutBtn = {
  padding: "8px 15px",
  background: "#000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const cardBox = {
  background: "#fff",
  padding: "20px",
  border: "1px solid #000",
  marginTop: "20px",
};

const inputStyle = {
  padding: "10px",
  width: "250px",
  marginBottom: "20px",
  border: "1px solid #000",
};

const buttonStyle = {
  marginTop: "15px",
  padding: "10px 15px",
  background: "#000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

export default Dashboard;