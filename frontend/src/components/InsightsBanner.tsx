export default function InsightsBanner() {
  return (
    <div className="glass-card p-6 rounded-xl border border-white/10">
      <h2 className="text-3xl font-bold text-[#4edea3]">
        Spending Forecast
      </h2>

      <p className="text-slate-400 mt-2">
        6-month projection based on historical patterns
      </p>

      <div className="mt-8 h-40 bg-[#122131] rounded-xl flex items-center justify-center">
        Chart Placeholder
      </div>
    </div>
  );
}