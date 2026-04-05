import React, { useState } from "react";

import Layout from "./Layout";
import Cards from "./Cards";
import Balance from "./Balance";
import Expenses from "./Expenses";
import Transactions from "./Transactions";
import Insights from "./Insights";

function App() {

  
  const [role, setRole] = useState("Viewer");
  const [darkMode, setDarkMode] = useState(false);
  <button onClick={() => setDarkMode(!darkMode)}>
  {darkMode ? "Light Mode" : "Dark Mode"}
</button>

 
  const [transactions, setTransactions] = useState([
    { date: "2025-04-01", amount: 5000, category: "Salary", type: "Income" },
    { date: "2025-04-02", amount: 200, category: "Food", type: "Expense" },
    { date: "2025-04-03", amount: 1000, category: "Shopping", type: "Expense" },
    { date: "2025-04-04", amount: 1500, category: "Travel", type: "Expense" }
  ]);

  return (
    <Layout>

      
      <div style={{ marginBottom: "20px" }}>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="Viewer">Viewer</option>
          <option value="Admin">Admin</option>
        </select>
      </div>

      
      <Cards />
      <Balance transactions={transactions} />
      <Expenses transactions={transactions} />

      
      <Transactions
        role={role}
        transactions={transactions}
        setTransactions={setTransactions}
      />

     
      <Insights transactions={transactions} />

    </Layout>
  );
}

export default App;