"use client";

export default function QuestionCard({
  question,
  selected,
  onSelect
}: {
  question: any;
  selected: string | null;
  onSelect: (opt: string) => void;
}) {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
      <p className="text-sm text-slate-400">{question.section}</p>
      <h2 className="text-xl font-semibold">{question.question_text}</h2>

      <div className="grid gap-3">
        {["A", "B", "C", "D"].map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={`text-left rounded-xl border px-4 py-3 ${
              selected === opt
                ? "border-blue-500 bg-blue-500/20"
                : "border-slate-700 bg-slate-950"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
