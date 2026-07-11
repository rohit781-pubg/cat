"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";

export default function LoginPage() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [name, setName] = useState<"Rohit" | "Dishita">("Rohit");

  const handleLogin = async () => {
    localStorage.setItem("desiredProfileName", name);
    const origin = window.location.origin;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${origin}/api/auth/callback`
      }
    });

    if (error) alert(error.message);
    else alert("Check your email for the login link.");
  };

  return (
    <div className="max-w-md mx-auto rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
      <h1 className="text-2xl font-bold">Login</h1>
      <select
        className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-2"
        value={name}
        onChange={(e) => setName(e.target.value as "Rohit" | "Dishita")}
      >
        <option value="Rohit">Rohit</option>
        <option value="Dishita">Dishita</option>
      </select>
      <input
        className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-2"
        placeholder="email@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleLogin} className="w-full rounded-xl bg-blue-600 px-4 py-2 font-semibold">
        Send Magic Link
      </button>
    </div>
  );
}
