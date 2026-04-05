import { useFinance } from "../context/FinanceContext";
import { useState } from "react";
import { exportCSV, exportJSON } from "../utils/export";
import { Plus, Download, Trash2, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function Transactions() {
  const { transactions, addTransaction, deleteTransaction, role } = useFinance();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const [showAdd, setShowAdd] = useState(false);
  const [newTx, setNewTx] = useState({ amount: "", category: "", type: "expense", date: new Date().toISOString().slice(0, 10) });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTx.amount || !newTx.category) return;
    addTransaction({ ...newTx, amount: Number(newTx.amount) });
    setShowAdd(false);
    setNewTx({ amount: "", category: "", type: "expense", date: new Date().toISOString().slice(0, 10) });
  };

  const filtered = transactions.filter(t => {
    const matchSearch = t.category.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "all" || t.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="card mt-1">
      <div className="flex-between mb-1">
        <h2>Transactions</h2>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button className="btn" onClick={() => exportCSV(filtered)}>
            <Download size={16} /> CSV
          </button>
          <button className="btn" onClick={() => exportJSON(filtered)}>
            <Download size={16} /> JSON
          </button>
          {role === "admin" && (
            <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
              <Plus size={16} /> Add
            </button>
          )}
        </div>
      </div>

      {showAdd && role === "admin" && (
        <motion.form 
          initial={{ opacity: 0, height: 0 }} 
          animate={{ opacity: 1, height: "auto" }} 
          className="card mb-1"
          onSubmit={handleAdd}
          style={{ background: "rgba(0,0,0,0.2)" }}
        >
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" }}>
            <input type="date" value={newTx.date} onChange={e => setNewTx({...newTx, date: e.target.value})} required style={{flex: 1}}/>
            <input type="number" placeholder="Amount" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} required style={{flex: 1}}/>
            <input type="text" placeholder="Category" value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})} required style={{flex: 1}}/>
            <select value={newTx.type} onChange={e => setNewTx({...newTx, type: e.target.value})} style={{flex: 1}}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Save Transaction</button>
        </motion.form>
      )}

      <div className="flex-between mb-1" style={{ gap: "1rem" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "10px", top: "12px" }} />
          <input 
            type="text" 
            placeholder="Search category..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: "35px" }}
          />
        </div>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ width: "200px" }}>
          <option value="all">All Types</option>
          <option value="income">Income Only</option>
          <option value="expense">Expense Only</option>
        </select>
      </div>

      <div className="tx-list">
        {filtered.length === 0 ? (
          <p className="text-muted" style={{textAlign:"center", padding: "2rem"}}>No transactions found</p>
        ) : (
          filtered.map(t => (
            <motion.div key={t.id} className="tx-item" initial={{opacity:0}} animate={{opacity:1}}>
              <div className="tx-details">
                <span style={{ fontWeight: 500 }}>{t.category}</span>
                <span className="tx-category">{new Date(t.date).toLocaleDateString()}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span className={`tx-amount ${t.type === "income" ? "amount-income" : "amount-expense"}`}>
                  {t.type === "income" ? "+" : "-"}₹{Number(t.amount).toLocaleString()}
                </span>
                {role === "admin" && (
                  <button className="btn" style={{ padding: "0.25rem", background: "transparent", borderColor: "transparent" }} onClick={() => deleteTransaction(t.id)}>
                    <Trash2 size={16} color="var(--danger)" />
                  </button>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}