import DashboardSidebar from "@/components/DashboardSidebar";
import ReportCard from "@/components/ReportCard";
import ReportsSummary from "@/components/ReportsSummary";

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-[#051424] text-white">

      <DashboardSidebar />

      <main className="ml-64 p-8">

        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-4">
            Reports
          </h1>

          <p className="text-slate-400">
            Generate and download financial reports.
          </p>
        </div>

        <ReportsSummary />

        <div className="grid lg:grid-cols-2 gap-6">

          <ReportCard
            title="Monthly Expense Report"
            description="Detailed spending breakdown and category analysis."
          />

          <ReportCard
            title="Investment Portfolio Report"
            description="Performance analysis of your portfolio."
          />

          <ReportCard
            title="Tax Summary Report"
            description="Tax optimization and deduction opportunities."
          />

          <ReportCard
            title="Financial Health Report"
            description="Comprehensive financial wellness score."
          />

        </div>

      </main>

    </div>
  );
}