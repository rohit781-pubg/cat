import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export default async function ProfilePage() {
  const supabase = createServerSupabaseClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", authData.user.id)
    .maybeSingle();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Profile</h1>
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
        <p><strong>Name:</strong> {profile?.name ?? "Not set yet"}</p>
        <p className="mt-2"><strong>Target:</strong> {profile?.target_percentile ?? 99}%</p>
        <p className="mt-2"><strong>User ID:</strong> {authData.user.id}</p>
      </div>
    </div>
  );
}
