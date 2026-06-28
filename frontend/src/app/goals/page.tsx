import DashboardSidebar from "@/components/DashboardSidebar";
import GoalCard from "@/components/GoalCard";
import GoalInsight from "@/components/GoalInsight";

export default function GoalPage() {
  return (
    <div className="min-h-screen bg-[#051424] text-white">
      <DashboardSidebar />

      <main className="ml-64 p-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-bold">
              Financial Goals
            </h1>

            <p className="text-slate-400 mt-2">
              Tracking your path to financial milestones.
            </p>
          </div>

          <button className="primary-btn px-6 py-3 rounded-lg">
            + New Goal
          </button>
        </div>

        <GoalInsight />

        <div className="grid lg:grid-cols-3 gap-6">

          <GoalCard
            title="Germany Master's Fund"
            target="Sep 2025"
            amount="$15,000"
            total="$20,000"
            percent={75}
            status="On Track"
          />

          <GoalCard
            title="Emergency Fund"
            target="Dec 2024"
            amount="$27,000"
            total="$30,000"
            percent={90}
            status="Stable"
          />

          <GoalCard
            title="Car Purchase"
            target="Mar 2026"
            amount="$10,500"
            total="$35,000"
            percent={30}
            status="Needs Attention"
          />

        </div>
      </main>
    </div>
  );
}