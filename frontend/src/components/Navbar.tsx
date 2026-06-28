export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#051424]/90 backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-[#4edea3]">
          FinArc AI
        </h1>

        <div className="hidden md:flex gap-8">

          <a href="#features" className="hover:text-[#4edea3]">
            Features
          </a>

          <a href="/dashboard" className="hover:text-[#4edea3]">
            Dashboard
          </a>

          <a href="/ai-coach" className="hover:text-[#4edea3]">
            AI Coach
          </a>

          <a href="/guru-council" className="hover:text-[#4edea3]">
            Guru Council
          </a>

          <a href="/reports" className="hover:text-[#4edea3]">
            Reports
          </a>

        </div>

      </div>
    </nav>
  );
}