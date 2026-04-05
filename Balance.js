import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function Balance() {

  const data = [
    { month: "Jan", balance: 5000 },
    { month: "Feb", balance: 7000 },
    { month: "Mar", balance: 6000 },
    { month: "Apr", balance: 8000 },
  ];

  return (
    <div>
      <h3>Balance Trend</h3>

      <LineChart width={500} height={300} data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <CartesianGrid stroke="#ccc" />
        <Line type="monotone" dataKey="balance" stroke="#8884d8" />
      </LineChart>

    </div>
  );
}

export default Balance;