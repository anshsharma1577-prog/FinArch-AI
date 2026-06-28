export default function AIChatSidebar() {
  return (
    <aside className="w-80 border-r border-white/10 bg-[#081624] flex flex-col">
      
      <div className="p-4 border-b border-white/10">
        <button className="w-full bg-[#4edea3] text-black py-3 rounded-lg font-semibold">
          + New Conversation
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">

        <div className="mb-8">
          <h3 className="text-slate-400 text-sm uppercase mb-3">
            Today
          </h3>

          <div className="space-y-2">

            <div className="glass-card p-3 rounded-lg border-l-4 border-[#4edea3]">
              Analyzing Q3 Tech Stock Portfolio
            </div>

            <div className="glass-card p-3 rounded-lg">
              Tax implications for crypto gains
            </div>

          </div>
        </div>

        <div>
          <h3 className="text-slate-400 text-sm uppercase mb-3">
            Previous 7 Days
          </h3>

          <div className="space-y-2">

            <div className="glass-card p-3 rounded-lg">
              Retirement projection update
            </div>

            <div className="glass-card p-3 rounded-lg">
              Mortgage refinance analysis
            </div>

            <div className="glass-card p-3 rounded-lg">
              Auto loan vs Cash payment
            </div>

          </div>
        </div>

      </div>
    </aside>
  );
}