import React, { useState } from "react";
const FiltersPanel = () => {
  return (
    <div className="bg-white p-4 rounded shadow mb-4 flex gap-4">

      <select className="border p-2">
        <option>All Departments</option>
        <option>AI</option>
        <option>HR</option>
        <option>IT</option>
      </select>

      <select className="border p-2">
        <option>All Teams</option>
      </select>

      <input type="date" className="border p-2" />

      <select className="border p-2">
        <option>Status</option>
        <option>Online</option>
        <option>Offline</option>
      </select>

    </div>
  );
};

export default FiltersPanel;