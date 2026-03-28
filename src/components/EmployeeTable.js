import React from "react";
const employees = [
  {
    name: "John Doe",
    department: "AI",
    team: "Data",
    status: "Online",
    lastLogin: "09:12 AM",
    lastLogout: "-",
    duration: "5.3 hrs"
  },
  {
    name: "Jane Smith",
    department: "HR",
    team: "Recruitment",
    status: "Offline",
    lastLogin: "09:00 AM",
    lastLogout: "05:30 PM",
    duration: "7 hrs"
  }
];

const EmployeeTable = () => {
  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-200">
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Team</th>
          <th>Status</th>
          <th>Last Login</th>
          <th>Last Logout</th>
          <th>Duration</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((emp, index) => (
          <tr key={index} className="text-center border-t">
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.team}</td>
            <td className={emp.status === "Online" ? "text-green-600" : "text-gray-500"}>
              {emp.status}
            </td>
            <td>{emp.lastLogin}</td>
            <td>{emp.lastLogout}</td>
            <td>{emp.duration}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;