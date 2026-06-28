export default function SavingPotential() {
  return (
    <div className="glass-card p-6 rounded-xl border border-white/10">
      <h2 className="text-3xl font-bold mb-2">
        Saving Potential
      </h2>

      <p className="text-slate-400 mb-8">
        Identified optimization opportunities
      </p>

      <div className="space-y-6">

        <div>
          <div className="flex justify-between mb-2">
            <span>Unused Subscriptions</span>
            <span className="text-[#4edea3]">
              +$120/mo
            </span>
          </div>

          <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-[#4edea3] rounded-full"></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span>Optimal Tax Routing</span>
            <span className="text-[#4edea3]">
              +$450/mo
            </span>
          </div>

          <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full w-[95%] bg-[#4edea3] rounded-full"></div>
          </div>
        </div>

      </div>
    </div>
  );
}