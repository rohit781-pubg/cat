import Link from "next/link";
import CountdownTimer from "@/components/CountdownTimer";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <CountdownTimer />
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 md:col-span-2">
          <h1 className="text-3xl font-bold">CAT 2026 Prep Platform</h1>
          <p className="mt-3 text-slate-300">
            Separate profiles, mock tests, live scoring, percentile tracking, and progress reports for 99+.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/login" className="rounded-xl bg-blue-600 px-4 py-2 font-semibold">
              Login
            </Link>
            <Link href="/dashboard" className="rounded-xl border border-slate-700 px-4 py-2 font-semibold">
              Dashboard
            </Link>
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Features</h2>
          <ul className="mt-4 space-y-2 text-slate-300 list-disc list-inside">
            <li>Separate Rohit/Dishita profiles</li>
            <li>Mock score tracking</li>
            <li>Percentile estimator</li>
            <li>Charts and reports</li>
            <li>CAT 2026 timer</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
