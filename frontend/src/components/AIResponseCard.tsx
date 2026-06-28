export default function AIResponseCard() {
  return (
    <div className="space-y-4">

      {/* AI Message */}

      <div className="bg-[#122131] border border-white/10 rounded-2xl p-6">

        <p className="mb-4 text-slate-200">
          Based on your current cash flow and savings
          trajectory, a $2,500 expenditure is feasible,
          but it will slightly reduce your short-term
          liquidity.
        </p>

        <p className="text-slate-300">
          You currently have a surplus of $3,200 in your
          discretionary account this month. Purchasing
          the laptop outright would leave approximately
          $700 remaining.
        </p>

      </div>

      {/* Analysis Cards */}

      <div className="grid md:grid-cols-2 gap-4">

        {/* Budget Analysis */}

        <div className="glass-card rounded-xl p-5 border-l-4 border-[#4edea3]">

          <h3 className="text-lg font-semibold mb-4 text-[#4edea3]">
            Budget Analysis
          </h3>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span className="text-slate-400">
                Discretionary Fund
              </span>

              <span>$3,200</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">
                Proposed Expense
              </span>

              <span className="text-red-400">
                -$2,500
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">
                Remaining Buffer
              </span>

              <span className="text-[#4edea3]">
                $700
              </span>
            </div>

          </div>

        </div>

        {/* Future Projection */}

        <div className="glass-card rounded-xl p-5 border-l-4 border-blue-400">

          <h3 className="text-lg font-semibold mb-4 text-blue-400">
            Future Projection
          </h3>

          <p className="text-slate-300 mb-4">
            Impact on Q4 European Vacation Goal
          </p>

          <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full w-[85%] bg-blue-400 rounded-full"></div>
          </div>

          <p className="text-sm text-slate-400 mt-3">
            Goal remains 85% funded.
          </p>

          <div className="mt-4 p-3 rounded-lg bg-[#0d1c2d]">
            <span className="text-blue-400 font-semibold">
              Recommendation:
            </span>

            <p className="text-sm text-slate-300 mt-1">
              Consider 0% APR financing to preserve liquidity.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}