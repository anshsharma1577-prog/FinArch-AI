import DashboardSidebar from "@/components/DashboardSidebar";
import AIChatSidebar from "@/components/AIChatSidebar";
import AIChatWindow from "@/components/AIChatWindow";

export default function AICoachPage() {
  return (
    <div className="min-h-screen bg-[#051424] text-white flex">

      {/* Main Sidebar */}
      <DashboardSidebar />

      {/* Content Area */}
      <div className="ml-64 flex flex-1">

        {/* Chat History Sidebar */}
        <AIChatSidebar />

        {/* Main Chat Window */}
        <AIChatWindow />

      </div>

    </div>
  );
}