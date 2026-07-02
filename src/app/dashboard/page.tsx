import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getUsageInfo, getUsageHistory } from "@/lib/usage";
import { PLANS } from "@/lib/constants";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/dashboard");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const plan = profile?.plan ?? "free";
  const usageInfo = await getUsageInfo(user.id, "background-remover", plan);
  const history = await getUsageHistory(user.id);

  return (
    <DashboardClient
      profile={{
        email: profile?.email ?? user.email ?? "",
        fullName: profile?.full_name ?? "",
        plan,
      }}
      usageInfo={usageInfo}
      history={history}
      planFeatures={PLANS[plan as keyof typeof PLANS]?.features ?? []}
    />
  );
}
