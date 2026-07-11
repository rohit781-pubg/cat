export default function PercentileCard({ value }: { value: number }) {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
      <p className="text-sm text-slate-400">Projected Percentile</p>
      <h3 className="mt-2 text-3xl font-bold text-green-400">{value.toFixed(1)}%</h3>
      <p className="mt-1 text-sm text-slate-500">Goal: 99.0%+</p>
    </div>
  );
}
