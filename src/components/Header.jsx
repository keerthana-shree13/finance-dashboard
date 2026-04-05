import { useFinance } from "../context/FinanceContext";
import { Wallet, Shield } from "lucide-react";

export default function Header() {
  const { role, setRole } = useFinance();

  return (
    <header className="header flex-between">
      <h1>
        <Wallet color="var(--primary)" />
        Finance Dashboard
      </h1>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Shield size={20} color="var(--text-muted)" />
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
          style={{ width: "auto" }}
        >
          <option value="viewer">Viewer Mode</option>
          <option value="admin">Admin Mode</option>
        </select>
      </div>
    </header>
  );
}