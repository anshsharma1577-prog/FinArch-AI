import DashboardSidebar from "@/components/DashboardSidebar";
import AdvisorCard from "@/components/AdvisorCard";
import CouncilConsensus from "@/components/CouncilConsensus";

export default function GuruCouncilPage() {
  return (
    <div className="min-h-screen bg-[#051424] text-white">
      <DashboardSidebar />

      <main className="ml-64 p-8">

        {/* Header */}

        <div className="mb-12">

          <div className="inline-block px-4 py-2 rounded-full bg-[#4edea3]/10 text-[#4edea3] mb-4">
            AI Wealth Advisory
          </div>

          <h1 className="text-5xl font-bold mb-4">
            The Guru Council
          </h1>

          <p className="text-slate-400 max-w-3xl">
            Your portfolio analyzed through the philosophies
            of legendary financial minds and synthesized by AI.
          </p>

        </div>

        {/* Advisors */}

        <div className="grid lg:grid-cols-4 gap-6">

          <AdvisorCard
            name="Warren Buffett"
            style="Intrinsic Value Focus"
            recommendation="Hold VOO. Avoid speculative technology positions."
          />

          <AdvisorCard
            name="Robert Kiyosaki"
            style="Asset vs Liability"
            recommendation="Increase dividend income and cashflow assets."
          />

          <AdvisorCard
            name="Ramit Sethi"
            style="Rich Life Design"
            recommendation="Automate savings and spend more on experiences."
          />

          <AdvisorCard
            name="India Focus"
            style="High Growth Strategy"
            recommendation="Allocate 5% towards Indian Mid-Cap ETFs."
          />

        </div>

        {/* Consensus */}

        <CouncilConsensus />

      </main>
    </div>
  );
}