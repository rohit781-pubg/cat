import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import StatCard from "@/components/StatCard";
import PercentileCard from "@/components/PercentileCard";
import MockChart from "@/components/MockChart";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", authData.user.id)
    .maybeSingle();

  const { data: attempts } = await supabase
    .from("mock_attempts")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("submitted_at", { ascending: true });

  const scores = attempts?.map((a) => a.score) ?? [];
  const labels = attempts?.map((a, i) => `Mock ${i + 1}`) ?? [];
  const avgScore = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  const avgPercentile = attempts?.length
    ? attempts.reduce((a, b) => a + Number(b.percentile), 0) / attempts.length
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">{profile?.name ?? "Student"}'s Dashboard</h1>
        <Link href="/mock/demo" className="rounded-xl bg-blue-600 px-4 py-2 font-semibold w-fit">
          Start Mock
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Total Mocks" value={attempts?.length ?? 0} />
        <StatCard title="Avg Score" value={avgScore.toFixed(1)} />
        <StatCard title="Avg Percentile" value={`${avgPercentile.toFixed(1)}%`} />
        <StatCard title="Target" value={`${profile?.target_percentile ?? 99}%`} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PercentileCard value={avgPercentile || 0} />
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
          <h2 className="text-xl font-semibold">99+ Action Plan</h2>
          <ul className="mt-3 list-disc list-inside text-slate-300 space-y-2">
            <li>Take 2–3 mocks weekly</li>
            <li>Spend equal time in analysis</li>
            <li>Improve weak section systematically</li>
            <li>Track accuracy and speed</li>
          </ul>
        </div>
      </div>

      <MockChart labels={labels} scores={scores} />
    </div>
  );
}
