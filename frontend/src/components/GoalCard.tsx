type GoalProps = {
  title: string;
  target: string;
  amount: string;
  total: string;
  percent: number;
  status: string;
};

export default function GoalCard({
  title,
  target,
  amount,
  total,
  percent,
  status,
}: GoalProps) {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold">
            {title}
          </h3>

          <p className="text-slate-400 text-sm">
            Target: {target}
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-[#4edea3]/10 text-[#4edea3] text-sm">
          {status}
        </span>
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span>{amount}</span>
          <span>{percent}%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">
          <div
            className="bg-[#4edea3] h-3 rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="text-slate-400 mt-3">
          of {total} goal
        </p>
      </div>
    </div>
  );
}