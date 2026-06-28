export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <div>
          <h3 className="text-3xl font-bold text-[#4edea3]">
            FinArc AI
          </h3>

          <p className="text-slate-400 mt-2">
            Institutional Grade Wealth Management.
          </p>
        </div>

        <div className="text-slate-400 text-center">
          © 2026 FinArc AI. All Rights Reserved.
        </div>

        <div className="flex gap-6 text-slate-400">
          <a href="#" className="hover:text-[#4edea3]">
            Privacy Policy
          </a>

          <a href="#" className="hover:text-[#4edea3]">
            Terms
          </a>

          <a href="#" className="hover:text-[#4edea3]">
            Security
          </a>

          <a href="#" className="hover:text-[#4edea3]">
            Support
          </a>
        </div>

      </div>
    </footer>
  );
}