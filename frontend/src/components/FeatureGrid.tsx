export default function FeatureGrid() {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">
          Intelligence at Every Step
        </h2>

        <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
          Seamlessly integrated tools designed to optimize
          your financial trajectory with precision.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        <div className="md:col-span-8 glass-card rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#4edea3] mb-4">
            AI Wealth Coach
          </h3>

          <p className="text-slate-300">
            Your personal AI advisor analyzing spending,
            goals and financial behaviour to provide
            actionable recommendations.
          </p>
        </div>

        <div className="md:col-span-4 glass-card rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#4edea3] mb-4">
            Expense Intelligence
          </h3>

          <p className="text-slate-300">
            Automatic expense categorization and anomaly
            detection powered by AI.
          </p>
        </div>

        <div className="md:col-span-6 glass-card rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#4edea3] mb-4">
            Dynamic Goal Planning
          </h3>

          <p className="text-slate-300">
            Track financial goals and receive adaptive
            recommendations based on your spending.
          </p>
        </div>

        <div className="md:col-span-6 glass-card rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#4edea3] mb-4">
            FinArc Score™
          </h3>

          <p className="text-slate-300">
            A real-time financial health score generated
            from savings, spending, debt and investments.
          </p>
        </div>

      </div>
    </section>
  );
}