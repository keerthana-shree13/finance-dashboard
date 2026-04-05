import { createContext, useContext, useState, useEffect } from "react";

const FinanceContext = createContext();
export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("finance_transactions");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Failed to parse transactions", e);
    }
    
    // Default Mock Data
    return [
      { id: "1", date: new Date().toISOString().slice(0, 10), amount: 5000, category: "Salary", type: "income" },
      { id: "2", date: new Date(Date.now() - 86400000 * 2).toISOString().slice(0, 10), amount: 120, category: "Groceries", type: "expense" },
      { id: "3", date: new Date(Date.now() - 86400000 * 5).toISOString().slice(0, 10), amount: 60, category: "Dining", type: "expense" },
      { id: "4", date: new Date(Date.now() - 86400000 * 10).toISOString().slice(0, 10), amount: 800, category: "Rent", type: "expense" },
      { id: "5", date: new Date(Date.now() - 86400000 * 15).toISOString().slice(0, 10), amount: 200, category: "Freelance", type: "income" },
      { id: "6", date: new Date(Date.now() - 86400000 * 20).toISOString().slice(0, 10), amount: 45, category: "Subscriptions", type: "expense" },
    ];
  });

  const [role, setRole] = useState("admin"); // 'admin' or 'viewer'

  useEffect(() => {
    localStorage.setItem("finance_transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t) => {
    setTransactions(prev => [{ ...t, id: Date.now().toString() }, ...prev]);
  };

  const editTransaction = (id, updatedT) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedT } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      addTransaction,
      editTransaction,
      deleteTransaction,
      role,
      setRole
    }}>
      {children}
    </FinanceContext.Provider>
  );
};