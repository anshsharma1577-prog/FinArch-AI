export default function ExpenseAnomalies() {
  return (
    <div className="glass-card p-6 rounded-xl border border-white/10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">
          Expense Anomalies
        </h2>

        <div className="px-3 py-1 rounded-full bg-red-500/20 text-red-400">
          3 Detected
        </div>
      </div>

      <div className="space-y-4">

        <div className="p-4 rounded-lg bg-[#122131] border border-white/10">
          <div className="flex justify-between">
            <div>
              <h3 className="font-semibold text-red-400">
                AWS Web Services
              </h3>

              <p className="text-slate-400 mt-1">
                315% higher than 6-month average.
              </p>
            </div>

            <div className="text-red-400 font-bold">
              -$4,250
            </div>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-[#122131] border border-white/10">
          <div className="flex justify-between">
            <div>
              <h3 className="font-semibold text-yellow-400">
                Uber Technologies
              </h3>

              <p className="text-slate-400 mt-1">
                Unusual frequency detected.
              </p>
            </div>

            <div className="text-yellow-400 font-bold">
              -$120
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}