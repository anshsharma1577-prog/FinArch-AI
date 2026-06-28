export default function ReportsSummary() {
  return (
    <div className="glass-card rounded-xl p-8 mb-8">

      <h2 className="text-3xl font-bold text-[#4edea3] mb-4">
        Financial Report Center
      </h2>

      <p className="text-slate-300 mb-6">
        Generate detailed financial reports,
        investment summaries and tax documentation.
      </p>

      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-[#122131] rounded-lg p-4">
          <h3 className="font-semibold">
            Total Reports
          </h3>

          <p className="text-3xl font-bold mt-2">
            24
          </p>
        </div>

        <div className="bg-[#122131] rounded-lg p-4">
          <h3 className="font-semibold">
            This Month
          </h3>

          <p className="text-3xl font-bold mt-2">
            6
          </p>
        </div>

        <div className="bg-[#122131] rounded-lg p-4">
          <h3 className="font-semibold">
            Downloads
          </h3>

          <p className="text-3xl font-bold mt-2">
            91
          </p>
        </div>

      </div>

    </div>
  );
}