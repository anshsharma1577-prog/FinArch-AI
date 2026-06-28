export default function GoalInsight() {
  return (
    <div className="glass-card rounded-xl p-6 mb-10 border-l-4 border-[#4edea3]">
      <div className="flex gap-4">
        <div className="text-[#4edea3] text-3xl">
          🤖
        </div>

        <div>
          <h3 className="text-[#4edea3] font-semibold uppercase text-sm mb-2">
            AI Optimization Insight
          </h3>

          <p className="text-slate-200">
  If you increase monthly savings towards your{" "}
  <span className="font-bold text-white">
    Germany Master&apos;s Fund
  </span>{" "}
  by{" "}
  <span className="font-bold text-[#4edea3]">
    $200
  </span>
  , you&apos;ll reach this goal{" "}
  <span className="font-bold text-white">
    3 months early.
  </span>
</p>

          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 bg-slate-700 rounded-lg">
              Apply Recommendation
            </button>

            <button className="px-4 py-2 text-slate-400">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}