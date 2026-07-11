"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import { estimatePercentile } from "@/lib/percentile";

export default function MocksPage() {
  const supabase = createClient();
  const [score, setScore] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getUser();
      setUserId(data.user?.id ?? null);
    };
    load();
  }, []);

  const saveMock = async () => {
    if (!userId) return alert("Please login first.");
    const percentile = estimatePercentile(score);

    const { error } = await supabase.from("mock_attempts").insert({
      user_id: userId,
      mock_title: `Mock ${new Date().toISOString().slice(0, 10)}`,
      score,
      percentile,
      accuracy: Math.min(100, Math.max(40, 50 + score / 2))
    });

    if (error) alert(error.message);
    else alert("Mock saved successfully!");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Mocks</h1>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <input
          type="number"
          className="rounded-xl bg-slate-950 border border-slate-700 px-4 py-2 w-40"
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          placeholder="Score"
        />
        <p className="text-slate-300">
          Estimated percentile: <strong>{estimatePercentile(score).toFixed(1)}%</strong>
        </p>
        <button onClick={saveMock} className="rounded-xl bg-blue-600 px-4 py-2 font-semibold">
          Save Mock Result
        </button>
      </div>
    </div>
  );
}
