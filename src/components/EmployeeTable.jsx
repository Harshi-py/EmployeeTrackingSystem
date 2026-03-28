import React from "react";

const EmployeeTable = ({ employees, onRowClick }) => {
  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Name</th>
          <th className="p-2">Department</th>
          <th className="p-2">Team</th>
          <th className="p-2">Status</th>
          <th className="p-2">Last Login</th>
          <th className="p-2">Last Logout</th>
          <th className="p-2">Duration</th>
        </tr>
      </thead>
      <tbody>
        {employees.map(emp => (
          <tr
            key={emp.id}
            className="text-center border-t cursor-pointer hover:bg-gray-100"
            onClick={() => onRowClick(emp)}
          >
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.team}</td>
            <td className={emp.status === "Online" ? "text-green-600 font-bold" : "text-gray-500"}>
              {emp.status}
            </td>
            <td>{emp.lastLogin}</td>
            <td>{emp.lastLogout}</td>
            <td>{emp.duration} hrs</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;