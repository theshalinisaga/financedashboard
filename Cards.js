import React from 'react'
import './Cards.css'
function Cards() {
    
  const income = 12000;
  const expense = 4000;
  const balance = income - expense;

  return (
    <div className="cards">

      <div className="card">
        <h3>Total Balance</h3>
        <p>₹{balance}</p>
      </div>

      <div className="card income">
        <h3>Income</h3>
        <p>₹{income}</p>
      </div>

      <div className="card expense">
        <h3>Expenses</h3>
        <p>₹{expense}</p>
      </div>

    </div>
  );
}

export default Cards