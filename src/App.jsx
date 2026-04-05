import { FinanceProvider } from "./context/FinanceContext";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

export default function App() {
  return (
    <FinanceProvider>
      <div className="app-container">
        <Header />
        <main className="container">
          <Dashboard />
          <div className="grid-main mt-1">
            <Transactions />
            <Insights />
          </div>
        </main>
      </div>
    </FinanceProvider>
  );
}