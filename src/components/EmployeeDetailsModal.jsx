import React from "react";

const EmployeeDetailsModal = ({ employee, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded w-96 relative">
        <h2 className="text-xl font-bold mb-4">{employee.name}</h2>
        <p>Department: {employee.department}</p>
        <p>Team: {employee.team}</p>
        <p>First Login: {employee.lastLogin}</p>
        <p>Last Logout: {employee.lastLogout}</p>
        <p>Total Duration: {employee.duration} hrs</p>

        <h3 className="mt-4 font-semibold">Sessions:</h3>
        <ul className="list-disc pl-5">
          {employee.sessions.map((s, idx) => (
            <li key={idx}>{s.start} → {s.end}</li>
          ))}
        </ul>

        <button
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded absolute right-4 bottom-4"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default EmployeeDetailsModal;