export default function ReviewTable({
  rows
}: {
  rows: { q: string; selected: string | null; correct: string; isCorrect: boolean }[];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-slate-900 border border-slate-800">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="p-4">Question</th>
            <th className="p-4">Selected</th>
            <th className="p-4">Correct</th>
            <th className="p-4">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-slate-800">
              <td className="p-4">{r.q}</td>
              <td className="p-4">{r.selected ?? "—"}</td>
              <td className="p-4">{r.correct}</td>
              <td className="p-4">{r.isCorrect ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
