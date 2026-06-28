export default function CouncilConsensus() {
  return (
    <div className="glass-card rounded-xl p-8 mt-10 border border-[#4edea3]/20">

      <h2 className="text-3xl font-bold text-[#4edea3] mb-4">
        Final AI Consensus
      </h2>

      <p className="text-slate-300 mb-8">
        Synthesized strategy balancing value,
        cashflow, lifestyle and growth.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-8">

        <div className="bg-[#122131] p-4 rounded-lg">
          Increase Dividend ETFs
        </div>

        <div className="bg-[#122131] p-4 rounded-lg">
          Reduce Tech Speculation
        </div>

        <div className="bg-[#122131] p-4 rounded-lg">
          Automate 20% Savings
        </div>

        <div className="bg-[#122131] p-4 rounded-lg">
          5% Emerging Market Allocation
        </div>

      </div>

      <button className="w-full bg-[#4edea3] text-black py-4 rounded-xl font-bold">
        Execute Consensus Portfolio
      </button>

    </div>
  );
}