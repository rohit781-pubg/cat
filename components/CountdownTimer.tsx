"use client";

import { useEffect, useState } from "react";

const CAT_DATE = new Date("2026-11-29T00:00:00");

export default function CountdownTimer() {
  const [text, setText] = useState("");

  useEffect(() => {
    const update = () => {
      const diff = CAT_DATE.getTime() - Date.now();
      if (diff <= 0) return setText("CAT 2026 is here!");
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setText(`${d}d ${h}h ${m}m ${s}s`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-6">
      <p className="text-sm opacity-90">CAT 2026 Countdown</p>
      <h2 className="mt-2 text-3xl font-bold">{text}</h2>
    </div>
  );
}
