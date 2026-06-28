import DashboardSidebar from "@/components/DashboardSidebar";
import InsightsBanner from "@/components/InsightsBanner";
import SavingPotential from "@/components/SavingPotential";
import ExpenseAnomalies from "@/components/ExpenseAnomalies";
import Footer from "@/components/Footer";

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-[#051424] text-white">
      <DashboardSidebar />

      <main className="ml-64 p-8">

        <InsightsBanner />

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <SavingPotential />
          <ExpenseAnomalies />
        </div>

        <Footer />

      </main>
    </div>
  );
}