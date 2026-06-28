type AdvisorProps = {
  name: string;
  style: string;
  recommendation: string;
};

export default function AdvisorCard({
  name,
  style,
  recommendation,
}: AdvisorProps) {
  return (
    <div className="glass-card rounded-xl p-6">
      <h2 className="text-2xl font-bold text-[#4edea3] mb-2">
        {name}
      </h2>

      <p className="text-slate-400 mb-6">
        {style}
      </p>

      <div className="bg-[#122131] rounded-lg p-4">
        <h3 className="font-semibold text-[#4edea3] mb-2">
          AI Recommendation
        </h3>

        <p className="text-slate-300">
          {recommendation}
        </p>
      </div>
    </div>
  );
}