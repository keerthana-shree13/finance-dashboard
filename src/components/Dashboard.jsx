import { useFinance } from "../context/FinanceContext";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

export default function Dashboard() {
  const { transactions } = useFinance();
  const [hoveredCard, setHoveredCard] = useState(null);

  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + Number(b.amount), 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a, b) => a + Number(b.amount), 0);
  const balance = income - expense;

  const sortedTx = [...transactions].sort((a,b) => new Date(a.date) - new Date(b.date));
  let runningBalance = 0;
  const areaData = sortedTx.map(t => {
    runningBalance += t.type === "income" ? Number(t.amount) : -Number(t.amount);
    return { date: t.date, balance: runningBalance };
  });

  const pieDataRaw = transactions.filter(t => t.type === "expense").reduce((acc, t) => {
    if (!acc[t.category]) acc[t.category] = { name: t.category, value: 0 };
    acc[t.category].value += Number(t.amount);
    return acc;
  }, {});
  const pieData = Object.values(pieDataRaw);

  const COLORS = ["#c77dff", "#e0b1ff", "#9d4edd", "#7b2cbf", "#5a189a"];

  const getCardStyle = (cardName) => ({
    opacity: hoveredCard && hoveredCard !== cardName ? 0.4 : 1,
    transform: hoveredCard === cardName ? "scale(1.02) translateY(-5px)" : "scale(1) translateY(0)",
    transition: "all 0.3s ease"
  });

  return (
    <div className="dashboard-wrapper">
      <div className="grid-dashboard">
        <motion.div 
          className="card flex-between" 
          initial={{opacity:0, y:20}} 
          animate={{opacity:1, y:0}}
          onMouseEnter={() => setHoveredCard('balance')}
          onMouseLeave={() => setHoveredCard(null)}
          style={getCardStyle('balance')}
        >
          <div>
            <h3 style={{ color: "#f6f7f8" }}>Total Balance</h3>
            <h2 style={{ color: "#f6f7f8" }}>₹{balance.toLocaleString()}</h2>
          </div>
          <DollarSign size={32} color="var(--primary)" />
        </motion.div>

        <motion.div 
          className="card flex-between" 
          initial={{opacity:0, y:20}} 
          animate={{opacity:1, y:0}} 
          transition={{delay: 0.1}}
          onMouseEnter={() => setHoveredCard('income')}
          onMouseLeave={() => setHoveredCard(null)}
          style={getCardStyle('income')}
        >
          <div>
            <h3 style={{ color: "#f6f7f8" }}>Total Income</h3>
            <h2 style={{ color: "var(--success)" }}>+₹{income.toLocaleString()}</h2>
          </div>
          <TrendingUp size={32} color="var(--primary)" />
        </motion.div>

        <motion.div 
          className="card flex-between" 
          initial={{opacity:0, y:20}} 
          animate={{opacity:1, y:0}} 
          transition={{delay: 0.2}}
          onMouseEnter={() => setHoveredCard('expense')}
          onMouseLeave={() => setHoveredCard(null)}
          style={getCardStyle('expense')}
        >
          <div>
            <h3 style={{ color: "#f6f7f8" }}>Total Expenses</h3>
            <h2 style={{ color: "var(--danger)" }}>-₹{expense.toLocaleString()}</h2>
          </div>
          <TrendingDown size={32} color="var(--primary)" />
        </motion.div>
      </div>

      <div className="grid-main">
        <motion.div className="card" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
          <h3 className="mb-1">Balance Trend</h3>
          <div style={{ width: "100%", height: 300 }}>
            {areaData.length > 0 ? (
              <ResponsiveContainer>
                <AreaChart data={areaData}>
                  <XAxis dataKey="date" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" />
                  <Tooltip 
                     contentStyle={{ backgroundColor: "rgba(0, 0, 0, 0.7)", border: "none", borderRadius: "8px" }} 
                     itemStyle={{ color: "#f6f7f8" }} 
                     labelStyle={{ color: "#f6f7f8" }}
                  />
                  <Area type="monotone" dataKey="balance" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted">Not enough data to graph.</p>
            )}
          </div>
        </motion.div>

        <motion.div 
          className="card" 
          initial={{opacity:0}} 
          animate={{opacity:1}} 
          transition={{delay:0.4}}
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.01))",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.1)"
          }}
          whileHover={{ scale: 1.01 }}
        >
          <motion.h3 
            className="mb-1"
            initial={{ y: 0 }}
            whileHover={{ x: 2 }}
            style={{ cursor: "default", display: "inline-block" }}
            transition={{ duration: 0.2 }}
          >
            Expense Breakdown
          </motion.h3>
          <div style={{ width: "100%", height: 300 }}>
            {pieData.length > 0 ? (
               <ResponsiveContainer>
                 <PieChart>
                   <Pie data={pieData} dataKey="value" innerRadius={60} outerRadius={80} paddingAngle={5}>
                     {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                   </Pie>
                   <Tooltip 
                     contentStyle={{ backgroundColor: "rgba(0, 0, 0, 0.7)", border: "none", borderRadius: "8px" }} 
                     itemStyle={{ color: "#f6f7f8" }} 
                   />
                 </PieChart>
               </ResponsiveContainer>
            ) : (
               <p className="text-muted">No expenses to display.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
