import AIResponseCard from "./AIResponseCard";
import PromptSuggestions from "./PromptSuggestions";

export default function AIChatWindow() {
  return (
    <section className="flex-1 flex flex-col">

      {/* Header */}
      <div className="text-center py-10">

        <div className="w-16 h-16 mx-auto rounded-full bg-[#4edea3]/10 border border-[#4edea3]/20 flex items-center justify-center text-3xl mb-4">
          🤖
        </div>

        <h2 className="text-3xl font-bold mb-2">
          Good afternoon, Alex.
        </h2>

        <p className="text-slate-400">
          I&apos;m analyzing real-time market data alongside your
          portfolio. How can I assist your wealth strategy today?
        </p>

      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-6 space-y-8">

        {/* User Message */}
        <div className="flex justify-end">

          <div className="max-w-2xl bg-[#1c2b3c] rounded-2xl p-5">
            I&apos;m looking at upgrading my setup. Can I
            comfortably afford a new laptop around
            $2,500 without impacting my savings goals?
          </div>

        </div>

        {/* AI Response */}
        <div className="flex gap-4">

          <div className="w-10 h-10 rounded-full bg-[#4edea3]/10 flex items-center justify-center">
            🤖
          </div>

          <div className="flex-1">
            <AIResponseCard />
          </div>

        </div>

      </div>

      {/* Input Area */}
      <div className="border-t border-white/10 p-6">

    <PromptSuggestions />

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Ask FinArc AI about your finances..."
            className="flex-1 bg-[#122131] border border-white/10 rounded-xl px-4 py-4 outline-none"
          />

          <button className="bg-[#4edea3] text-black px-6 rounded-xl font-semibold">
            Send
          </button>

        </div>

        <p className="text-xs text-slate-500 mt-3 text-center">
          FinArc AI can make mistakes. Verify important
          financial decisions independently.
        </p>

      </div>

    </section>
  );
}