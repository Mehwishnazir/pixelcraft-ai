import Stripe from "stripe";

let stripeInstance: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeInstance) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }
    stripeInstance = new Stripe(key, {
      apiVersion: "2026-06-24.dahlia",
    });
  }
  return stripeInstance;
}

export function getPriceId(
  plan: "pro" | "unlimited",
  interval: "monthly" | "yearly"
): string {
  const priceMap: Record<string, string | undefined> = {
    "pro-monthly": process.env.STRIPE_PRICE_PRO_MONTHLY,
    "pro-yearly": process.env.STRIPE_PRICE_PRO_YEARLY,
    "unlimited-monthly": process.env.STRIPE_PRICE_UNLIMITED_MONTHLY,
    "unlimited-yearly": process.env.STRIPE_PRICE_UNLIMITED_YEARLY,
  };
  const key = `${plan}-${interval}`;
  const priceId = priceMap[key];
  if (!priceId) {
    throw new Error(`Missing Stripe price ID for ${key}`);
  }
  return priceId;
}
