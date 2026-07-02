export type Plan = "free" | "pro" | "unlimited";

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  plan: Plan;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DailyUsage {
  id: string;
  user_id: string;
  tool: string;
  usage_date: string;
  count: number;
}

export interface UsageHistory {
  id: string;
  user_id: string;
  tool: string;
  input_url: string | null;
  output_url: string | null;
  status: string;
  created_at: string;
}
