"use client";

import { useMemo, useState } from "react";
import { mockBank } from "@/lib/mock-bank";
import { calculateScore } from "@/lib/scoring";
import QuestionCard from "@/components/QuestionCard";
import SectionTimer from "@/components/SectionTimer";
import SidebarProgress from "@/components/SidebarProgress";
import Link from "next/link";

export default function MockPage() {
  const questions = mockBank;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | null>>({});
  const [submitted, setSubmitted] = useState(false);

  const current = questions[index];

  const result = useMemo(() => {
    const shaped = questions.map((q) => ({
      selected: answers[q.id] ?? null,
      correct: q.correct_option
    }));
    return calculateScore(shaped);
  }, [answers, questions]);

  if (submitted) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Mock Result</h1>
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-2">
          <p>Score: <strong>{result.score}</strong></p>
          <p>Correct: <strong>{result.correct}</strong></p>
          <p>Wrong: <strong>{result.wrong}</strong></p>
          <p>Attempted: <strong>{result.attempted}</strong></p>
          <p>Accuracy: <strong>{result.accuracy.toFixed(1)}%</strong></p>
        </div>

        <Link href="/mock/demo/result" className="inline-block rounded-xl bg-blue-600 px-4 py-2 font-semibold">
          Open Review Page
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Mock Test</h1>
          <SectionTimer seconds={180 * 60} />
        </div>

        <QuestionCard
          question={current}
          selected={answers[current.id] ?? null}
          onSelect={(opt) => setAnswers((prev) => ({ ...prev, [current.id]: opt }))}
        />

        <div className="flex gap-3 flex-wrap">
          <button
            disabled={index === 0}
            onClick={() => setIndex((v) => Math.max(0, v - 1))}
            className="rounded-xl border border-slate-700 px-4 py-2 disabled:opacity-40"
          >
            Previous
          </button>
          <button
            disabled={index === questions.length - 1}
            onClick={() => setIndex((v) => Math.min(questions.length - 1, v + 1))}
            className="rounded-xl border border-slate-700 px-4 py-2 disabled:opacity-40"
          >
            Next
          </button>
          <button onClick={() => setSubmitted(true)} className="rounded-xl bg-blue-600 px-4 py-2 font-semibold">
            Submit
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <SidebarProgress current={index + 1} total={questions.length} />
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4">
          <p className="text-sm text-slate-400">Answered</p>
          <p className="text-2xl font-bold">
            {Object.values(answers).filter(Boolean).length}
          </p>
        </div>
      </div>
    </div>
  );
}
