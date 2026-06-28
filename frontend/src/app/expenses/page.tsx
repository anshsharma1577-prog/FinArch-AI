import DashboardSidebar from "@/components/DashboardSidebar";

export default function ExpensesPage() {
  return (
    <>
      <DashboardSidebar />

      <main className="ml-64 min-h-screen bg-[#051424] text-white p-8 overflow-x-hidden">

        <h1 className="text-4xl font-bold mb-8">
          Expenses
        </h1>

        {/* Top Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

          <div className="glass-card p-6 rounded-xl border border-white/10">
            <h2 className="text-2xl font-semibold mb-3">
              Ingest Expenses
            </h2>

            <p className="text-slate-300 mb-6">
              Let FinArc AI automatically categorize your spending.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="primary-btn px-5 py-3 rounded-lg">
                Upload Receipt
              </button>

              <button className="glass-card px-5 py-3 rounded-lg border border-white/10">
                Manual Entry
              </button>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl border border-white/10">
            <p className="text-[#4edea3] font-semibold mb-4">
              AI INSIGHT
            </p>

            <p className="text-slate-300 mb-6">
              Your travel expenses are down 15% compared to last month.
            </p>

            <h2 className="text-5xl font-bold">
              $12,450
            </h2>

            <p className="text-slate-400 mt-2">
              Total Spent (30d)
            </p>
          </div>

        </div>

        {/* Chart */}
        <div className="glass-card p-6 rounded-xl border border-white/10 mb-6">
          <h2 className="text-2xl font-semibold mb-8">
            Spending By Category
          </h2>

          <div className="h-80 flex items-end gap-6">

            <div className="flex flex-col items-center flex-1">
              <div className="w-full bg-[#4edea3] h-[80%] rounded-t-lg"></div>
              <span className="mt-3 text-sm text-slate-400">
                Travel
              </span>
            </div>

            <div className="flex flex-col items-center flex-1">
              <div className="w-full bg-[#4edea3]/80 h-[60%] rounded-t-lg"></div>
              <span className="mt-3 text-sm text-slate-400">
                SaaS
              </span>
            </div>

            <div className="flex flex-col items-center flex-1">
              <div className="w-full bg-[#4edea3]/50 h-[40%] rounded-t-lg"></div>
              <span className="mt-3 text-sm text-slate-400">
                Meals
              </span>
            </div>

            <div className="flex flex-col items-center flex-1">
              <div className="w-full bg-[#4edea3]/30 h-[25%] rounded-t-lg"></div>
              <span className="mt-3 text-sm text-slate-400">
                Office
              </span>
            </div>

          </div>
        </div>

        {/* Transactions */}
        <div className="glass-card rounded-xl border border-white/10 overflow-hidden">

          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-semibold">
              Recent Transactions
            </h2>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="p-4 text-left">Merchant</th>
                  <th className="p-4 text-left">Category</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-left">Amount</th>
                </tr>
              </thead>

              <tbody>

                <tr className="border-b border-white/10">
                  <td className="p-4">Delta Airlines</td>
                  <td className="p-4">Travel</td>
                  <td className="p-4">Oct 24, 2024</td>
                  <td className="p-4">$845</td>
                </tr>

                <tr className="border-b border-white/10">
                  <td className="p-4">AWS</td>
                  <td className="p-4">Software / SaaS</td>
                  <td className="p-4">Oct 22, 2024</td>
                  <td className="p-4">$1,240</td>
                </tr>

                <tr className="border-b border-white/10">
                  <td className="p-4">Nobu Downtown</td>
                  <td className="p-4">Meals</td>
                  <td className="p-4">Oct 20, 2024</td>
                  <td className="p-4">$420</td>
                </tr>

                <tr>
                  <td className="p-4">Blue Bottle Coffee</td>
                  <td className="p-4">Meals</td>
                  <td className="p-4">Oct 19, 2024</td>
                  <td className="p-4">$12.50</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </main>
    </>
  );
}