# Finance Dashboard

An elegant, responsive personal finance dashboard built with React, Vite, Recharts, and Framer Motion. This project features a deep dark mode aesthetic using a \#280137 plum palette.

## Features
- **Dashboard Overview**: Visualizes total balance, income, and expenses with responsive trend (Area) and breakdown (Donut) charts.
- **Transactions Management**: Includes searching, filtering (Income/Expense), and export capabilities (CSV/JSON).
- **Role Based Access Control (Simulated)**: 
  - **Admin**: Can view, add, and delete transactions.
  - **Viewer**: Read-only access to dashboard and insights.
- **Insights**: Automatically calculates your highest spending category and month-to-month expenditure comparisons.
- **Data Persistence**: Uses React Context + `localStorage` to securely store your data across sessions.
- **Modern UI**: Completely responsive styling with Framer Motion micro-animations, glassmorphism cards, and Lucide react SVG icons.

## Setup Instructions
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Technical Approach
- **State Management**: Handled via native `React Context`. It wraps the app (`FinanceProvider`) and safely parses/stores the state array to `localStorage` on every change.
- **Components architecture**: The app is heavily componentized (`Header`, `Dashboard`, `Transactions`, `Insights`).
- **Styling**: Standard CSS with dynamic CSS Variables (`--surface`, `--primary`) applied globally in `styles.css`. No external huge CSS frameworks used, ensuring complete control over the layout.
