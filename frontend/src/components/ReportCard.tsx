type ReportCardProps = {
  title: string;
  description: string;
};

export default function ReportCard({
  title,
  description,
}: ReportCardProps) {
  return (
    <div className="glass-card rounded-xl p-6">

      <h2 className="text-2xl font-bold text-[#4edea3] mb-3">
        {title}
      </h2>

      <p className="text-slate-400 mb-6">
        {description}
      </p>

      <div className="flex gap-3">

        <button className="px-4 py-2 rounded-lg bg-[#4edea3] text-black font-semibold">
          PDF
        </button>

        <button className="px-4 py-2 rounded-lg bg-[#122131]">
          CSV
        </button>

        <button className="px-4 py-2 rounded-lg bg-[#122131]">
          Excel
        </button>

      </div>

    </div>
  );
}