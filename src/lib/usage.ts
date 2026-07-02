import { createClient, createServiceClient } from "@/lib/supabase/server";
import { PLANS, type PlanType } from "@/lib/constants";
import type { DailyUsage, Profile, UsageHistory } from "@/types/database";

export async function getUserProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return data;
}

export async function getDailyUsage(
  userId: string,
  tool: string
): Promise<number> {
  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];

  const { data } = await supabase
    .from("daily_usage")
    .select("count")
    .eq("user_id", userId)
    .eq("tool", tool)
    .eq("usage_date", today)
    .single();

  return data?.count ?? 0;
}

export async function getUsageInfo(userId: string, tool: string, plan: PlanType) {
  const used = await getDailyUsage(userId, tool);
  const limit = PLANS[plan].dailyLimit;
  const remaining = limit === Infinity ? Infinity : Math.max(0, limit - used);

  return { used, limit, remaining };
}

export async function incrementUsage(userId: string, tool: string): Promise<boolean> {
  const serviceClient = await createServiceClient();
  const today = new Date().toISOString().split("T")[0];

  const { data: existing } = await serviceClient
    .from("daily_usage")
    .select("*")
    .eq("user_id", userId)
    .eq("tool", tool)
    .eq("usage_date", today)
    .single();

  if (existing) {
    const { error } = await serviceClient
      .from("daily_usage")
      .update({ count: existing.count + 1 })
      .eq("id", existing.id);
    return !error;
  }

  const { error } = await serviceClient.from("daily_usage").insert({
    user_id: userId,
    tool,
    usage_date: today,
    count: 1,
  });
  return !error;
}

export async function canUseTool(
  userId: string,
  tool: string,
  plan: PlanType
): Promise<boolean> {
  const { remaining } = await getUsageInfo(userId, tool, plan);
  return remaining > 0 || remaining === Infinity;
}

export async function addUsageHistory(
  userId: string,
  tool: string,
  status: string = "completed"
): Promise<void> {
  const serviceClient = await createServiceClient();
  await serviceClient.from("usage_history").insert({
    user_id: userId,
    tool,
    status,
  });
}

export async function getUsageHistory(userId: string): Promise<UsageHistory[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("usage_history")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20);

  return data ?? [];
}
