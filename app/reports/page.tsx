import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export default async function ReportsPage() {
  const supabase = createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) redirect("/login");

  const { data: attempts } = await supabase
    .from("mock_attempts")
    .select("*")
    .eq("user_id", authData.user.id)
    .order("submitted_at", { ascending: false });

  const avgScore = attempts?.length
    ? attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length
    : 0;

  const avgPercentile = attempts?.length
    ? attempts.reduce((sum, a) => sum + Number(a.percentile), 0) / attempts.length
    : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Progress Reports</h1>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-2">
        <p><strong>Total mocks:</strong> {attempts?.length ?? 0}</p>
        <p><strong>Average score:</strong> {avgScore.toFixed(1)}</p>
        <p><strong>Average percentile:</strong> {avgPercentile.toFixed(1)}%</p>
        <p className="text-slate-300 mt-4">
          Keep improving accuracy, speed, and mock analysis to move toward 99+.
        </p>
      </div>
    </div>
  );
}
