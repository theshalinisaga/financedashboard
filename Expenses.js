import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function Expenses() {

  const data = [
    { name: "Food", value: 2000 },
    { name: "Shopping", value: 1000 },
    { name: "Travel", value: 1500 },
    { name: "Bills", value: 500 }
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div>
      <h3>Spending Breakdown</h3>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default Expenses;