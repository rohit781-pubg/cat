import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function GET() {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase.auth.getUser();
  return NextResponse.json({ user: data.user ?? null });
}
