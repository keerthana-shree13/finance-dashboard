import { useFinance } from "../context/FinanceContext";
import { Lightbulb, Trophy, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function Insights() {
  const { transactions } = useFinance();

  const expenses = transactions.filter(t => t.type === "expense");
  
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
    return acc;
  }, {});

  const highestCategory = Object.entries(categoryTotals).sort((a,b) => b[1] - a[1])[0];

  const currentMonth = new Date().getMonth();
  const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;

  const currentMonthSpend = expenses
    .filter(t => new Date(t.date).getMonth() === currentMonth)
    .reduce((a,b) => a + Number(b.amount), 0);

  const lastMonthSpend = expenses
    .filter(t => new Date(t.date).getMonth() === lastMonth)
    .reduce((a,b) => a + Number(b.amount), 0);

  const spendDiff = currentMonthSpend - lastMonthSpend;
  const isHigher = spendDiff > 0;

  return (
    <motion.div className="card mt-1" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}}>
      <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
        <Lightbulb color="var(--primary)" /> Insights
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {highestCategory ? (
          <div className="flex-between" style={{ background: "rgba(255,255,255,0.03)", padding: "1rem", borderRadius: "12px" }}>
            <div>
              <p className="text-muted" style={{ margin: 0, fontSize: "0.85rem" }}>Highest Category</p>
              <h3 style={{ margin: "0.25rem 0 0 0" }}>{highestCategory[0]}</h3>
            </div>
            <Trophy color="var(--primary)" size={24} />
          </div>
        ) : (
          <p className="text-muted">Not enough data for insights.</p>
        )}

        <div className="flex-between" style={{ background: "rgba(255,255,255,0.03)", padding: "1rem", borderRadius: "12px" }}>
          <div>
            <p className="text-muted" style={{ margin: 0, fontSize: "0.85rem" }}>Monthly Comparison</p>
            <h3 style={{ margin: "0.25rem 0 0 0" }}>
              {spendDiff === 0 ? "Same as last month" : 
                `₹${Math.abs(spendDiff).toLocaleString()} ${isHigher ? "more" : "less"} than last month`
              }
            </h3>
          </div>
          <AlertTriangle color={isHigher ? "var(--danger)" : "var(--success)"} size={24} />
        </div>
      </div>
    </motion.div>
  );
}