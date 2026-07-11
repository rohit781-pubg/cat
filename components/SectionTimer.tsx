"use client";

import { useEffect, useState } from "react";

export default function SectionTimer({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    setLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    const id = setInterval(() => {
      setLeft((v) => (v > 0 ? v - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const m = Math.floor(left / 60);
  const s = left % 60;

  return (
    <div className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-lg font-bold">
      {m}:{String(s).padStart(2, "0")}
    </div>
  );
}
