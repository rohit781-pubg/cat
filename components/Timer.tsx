"use client";

import { useEffect, useState } from "react";

export default function Timer({ seconds }: { seconds: number }) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((r) => (r > 0 ? r - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const m = Math.floor(remaining / 60);
  const s = remaining % 60;

  return <div className="text-2xl font-bold">{m}:{String(s).padStart(2, "0")}</div>;
}
