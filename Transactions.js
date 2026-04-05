import React, { useState } from "react";
import "./Transactions.css";

function Transactions({ role, transactions = [], setTransactions }) {

  // 🔍 Search state
  const [search, setSearch] = useState("");

  // 🔎 Filter logic
  const filteredData = transactions.filter((item) =>
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Add Transaction
  const addTransaction = () => {
    const newItem = {
      date: new Date().toISOString().split("T")[0],
      amount: Math.floor(Math.random() * 1000),
      category: "Misc",
      type: "Expense"
    };

    setTransactions([...transactions, newItem]);
  };

  return (
    <div className="transactions">

      <h2>Transactions</h2>

      {/* 🔐 Role-based Add button */}
      {role === "Admin" && (
        <button className="add-btn" onClick={addTransaction}>
          Add Transaction
        </button>
      )}

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📊 Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>

            {/* 🔐 Admin only */}
            {role === "Admin" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>₹{item.amount}</td>
                <td>{item.category}</td>

                {/* 🎨 Type color */}
                <td className={item.type === "Income" ? "income" : "expense"}>
                  {item.type}
                </td>

                {/* 🔐 Edit button only for Admin */}
                {role === "Admin" && (
                  <td>
                    <button className="edit-btn">Edit</button>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Transactions;