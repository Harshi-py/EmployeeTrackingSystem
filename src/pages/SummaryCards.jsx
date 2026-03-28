import React from "react";

const SummaryCards = ({ employees }) => {
  const total = employees.length;
  const online = employees.filter(e => e.status === "Online").length;
  const offline = total - online;
  const avgDuration =
    employees.reduce((sum, e) => sum + e.duration, 0) / (total || 1);

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded shadow">
        <h2>Total</h2>
        <p className="text-xl font-bold">{total}</p>
      </div>
      <div className="bg-green-100 p-4 rounded shadow">
        <h2>Online</h2>
        <p className="text-xl font-bold">{online}</p>
      </div>
      <div className="bg-gray-200 p-4 rounded shadow">
        <h2>Offline</h2>
        <p className="text-xl font-bold">{offline}</p>
      </div>
      <div className="bg-blue-100 p-4 rounded shadow">
        <h2>Avg Duration</h2>
        <p className="text-xl font-bold">{avgDuration.toFixed(1)} hrs</p>
      </div>
    </div>
  );
};

export default SummaryCards;