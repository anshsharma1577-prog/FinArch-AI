"use client";

import { useEffect, useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import FinancialHealth from "@/components/FinancialHealth";

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    total_expenses: 0,
    total_goals: 0,
    expense_count: 0,
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/dashboard")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setDashboardData(data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="min-h-screen bg-[#051424] text-white flex">
      <DashboardSidebar />

      <div className="flex-1 ml-64 p-8">
        <h1 className="text-5xl font-bold mb-8">
          Dashboard Overview
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="glass-card p-6 rounded-xl">
            <p className="text-slate-400 text-sm">
              Total Expenses
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{dashboardData.total_expenses}
            </h2>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <p className="text-slate-400 text-sm">
              Total Goals
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {dashboardData.total_goals}
            </h2>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <p className="text-slate-400 text-sm">
              Expense Entries
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {dashboardData.expense_count}
            </h2>
          </div>

        </div>

        <div className="mt-8">
          <FinancialHealth />
        </div>

      </div>
    </main>
  );
}