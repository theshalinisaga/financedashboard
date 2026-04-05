import React from "react";
import "./Insights.css";

function Insights({ transactions = [] }) {

  // 💰 Total Expense
  const totalExpense = transactions
    .filter(t => t.type === "Expense")
    .reduce((acc, t) => acc + t.amount, 0);

  // 💵 Total Income
  const totalIncome = transactions
    .filter(t => t.type === "Income")
    .reduce((acc, t) => acc + t.amount, 0);

  // 📊 Highest Spending Category
  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "Expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  let highestCategory = "None";
  let maxAmount = 0;

  for (let key in categoryMap) {
    if (categoryMap[key] > maxAmount) {
      maxAmount = categoryMap[key];
      highestCategory = key;
    }
  }

  return (
    <div className="insights">

      <h2>Insights</h2>

      {/* 💰 Cards */}
      <div className="insight-cards">

        <div className="card income-card">
          <h3>Total Income</h3>
          <p>₹{totalIncome}</p>
        </div>

        <div className="card expense-card">
          <h3>Total Expense</h3>
          <p>₹{totalExpense}</p>
        </div>

        <div className="card category-card">
          <h3>Top Spending Category</h3>
          <p>{highestCategory}</p>
          <small>₹{maxAmount}</small>
        </div>

      </div>

    </div>
  );
}

export default Insights;