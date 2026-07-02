"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { PLANS, type PlanType } from "@/lib/constants";

interface PricingCardProps {
  plan: PlanType;
  isYearly: boolean;
  highlighted?: boolean;
  onCheckout?: (plan: PlanType) => void;
  loading?: boolean;
}

export default function PricingCard({
  plan,
  isYearly,
  highlighted = false,
  onCheckout,
  loading = false,
}: PricingCardProps) {
  const planData = PLANS[plan];
  const price = isYearly ? planData.yearlyPrice : planData.price;
  const monthlyEquivalent =
    isYearly && planData.yearlyPrice > 0
      ? (planData.yearlyPrice / 12).toFixed(2)
      : null;

  return (
    <div
      className={`relative rounded-2xl p-8 transition-all duration-300 ${
        highlighted
          ? "bg-gradient-to-br from-teal-500 to-indigo-700 text-white shadow-2xl scale-105"
          : "bg-white text-slate-800 shadow-md border border-slate-100 hover:shadow-xl"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-400 text-amber-900 text-xs font-bold rounded-full flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          Most Popular
        </div>
      )}

      <h3
        className={`text-xl font-bold mb-1 ${
          highlighted ? "text-white" : "text-slate-800"
        }`}
      >
        {planData.name}
      </h3>

      <div className="mb-6">
        <span className="text-4xl font-extrabold">${price}</span>
        <span
          className={`text-sm ${highlighted ? "text-teal-100" : "text-slate-500"}`}
        >
          /{isYearly ? "year" : "month"}
        </span>
        {monthlyEquivalent && (
          <p className={`text-xs mt-1 ${highlighted ? "text-teal-100" : "text-slate-400"}`}>
            ${monthlyEquivalent}/month billed annually
          </p>
        )}
      </div>

      <ul className="space-y-3 mb-8">
        {planData.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check
              className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                highlighted ? "text-teal-200" : "text-teal-500"
              }`}
            />
            <span className={highlighted ? "text-teal-50" : "text-slate-600"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {plan === "free" ? (
        <Link
          href="/signup"
          className={`block w-full py-3 px-6 text-center font-semibold rounded-xl transition-all ${
            highlighted
              ? "bg-white text-indigo-700 hover:bg-teal-50"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Get Started Free
        </Link>
      ) : (
        <button
          onClick={() => onCheckout?.(plan)}
          disabled={loading}
          className={`w-full py-3 px-6 font-semibold rounded-xl transition-all disabled:opacity-50 ${
            highlighted
              ? "bg-white text-indigo-700 hover:bg-teal-50"
              : "bg-gradient-to-r from-teal-500 to-indigo-600 text-white hover:from-teal-600 hover:to-indigo-700 shadow-md"
          }`}
        >
          {loading ? "Processing..." : "Get Started"}
        </button>
      )}
    </div>
  );
}
