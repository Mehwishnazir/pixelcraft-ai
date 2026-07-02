"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PricingCard from "@/components/PricingCard";
import { type PlanType } from "@/lib/constants";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [loading, setLoading] = useState<PlanType | null>(null);
  const router = useRouter();

  const handleCheckout = async (plan: PlanType) => {
    if (plan === "free") {
      router.push("/signup");
      return;
    }

    setLoading(plan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, interval: isYearly ? "yearly" : "monthly" }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else if (data.error === "Unauthorized") {
        router.push("/login?redirect=/pricing");
      } else {
        alert(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      alert("Failed to start checkout. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
            Start free with 10 daily generations. Upgrade anytime for more power.
          </p>

          <div className="inline-flex items-center bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                !isYearly
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                isYearly
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Yearly
              <span className="ml-1.5 text-xs text-teal-600 font-bold">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
          <PricingCard
            plan="free"
            isYearly={isYearly}
            onCheckout={handleCheckout}
          />
          <PricingCard
            plan="pro"
            isYearly={isYearly}
            highlighted
            onCheckout={handleCheckout}
            loading={loading === "pro"}
          />
          <PricingCard
            plan="unlimited"
            isYearly={isYearly}
            onCheckout={handleCheckout}
            loading={loading === "unlimited"}
          />
        </div>

        <p className="text-center text-sm text-slate-400 mt-10">
          All paid plans use Stripe test mode. No real charges will be made.
        </p>
      </div>
    </div>
  );
}
