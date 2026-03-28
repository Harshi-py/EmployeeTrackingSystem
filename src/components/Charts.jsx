import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const Charts = ({ employees }) => {
  const weeklyData = [
    { day: "Mon", hours: 6.5 },
    { day: "Tue", hours: 7.2 },
    { day: "Wed", hours: 5.8 },
    { day: "Thu", hours: 7.0 },
    { day: "Fri", hours: 6.9 },
  ];

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
      <h2 className="font-bold mb-4">Weekly Attendance Trend</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={weeklyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="hours" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Charts;