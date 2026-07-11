export default function SidebarProgress({
  current,
  total
}: {
  current: number;
  total: number;
}) {
  const pct = total ? (current / total) * 100 : 0;

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4">
      <p className="text-sm text-slate-400">Progress</p>
      <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full bg-blue-500" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 text-sm text-slate-300">{current}/{total}</p>
    </div>
  );
}
