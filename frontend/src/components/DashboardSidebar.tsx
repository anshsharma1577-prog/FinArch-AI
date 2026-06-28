import Link from "next/link";

export default function DashboardSidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0d1c2d] border-r border-white/10 p-6 text-white">

      <h2 className="text-3xl font-bold text-[#4edea3] mb-10">
        FinArc AI
      </h2>

      <nav className="flex flex-col gap-3">

        <Link
          href="/dashboard"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          📊 Dashboard
        </Link>

        <Link
          href="/expenses"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          💳 Expenses
        </Link>

        <Link
          href="/goals"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          🎯 Goals
        </Link>

        <Link
          href="/ai-coach"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          🤖 AI Coach
        </Link>

        <Link
          href="/guru-council"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          🏛 Guru Council
        </Link>

        <Link
          href="/insights"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          📈 Insights
        </Link>

        <Link
          href="/reports"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          📑 Reports
        </Link>

        <Link
          href="/settings"
          className="px-4 py-3 rounded-lg hover:bg-[#122131] hover:text-[#4edea3] transition"
        >
          ⚙️ Settings
        </Link>

      </nav>

    </aside>
  );
}