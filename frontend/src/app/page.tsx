import Navbar from "@/components/Navbar";
import FeatureGrid from "@/components/FeatureGrid";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#051424] text-white">

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center px-6 py-32">
          <h1 className="text-6xl font-bold max-w-4xl leading-tight">
            Understand Your Money.
            <br />
            <span className="text-[#4edea3]">
              Build Your Wealth.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-xl text-slate-300">
            AI-powered financial coaching, expense intelligence,
            goal planning, and wealth management in one platform.
          </p>

          <div className="flex gap-4 mt-10">

            <a
              href="/dashboard"
              className="primary-btn px-6 py-3 rounded-lg font-semibold"
            >
              Start Free
            </a>

            <button className="glass-card px-6 py-3 rounded-lg">
              Watch Demo
            </button>

          </div>
        </section>

        {/* Features Section */}
        <FeatureGrid />

      </main>
    </>
  );
}