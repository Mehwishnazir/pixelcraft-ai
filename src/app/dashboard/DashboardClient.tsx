"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  User,
  Zap,
  History,
  LogOut,
  Crown,
  Scissors,
  ArrowRight,
} from "lucide-react";
import type { UsageHistory } from "@/types/database";

interface DashboardClientProps {
  profile: {
    email: string;
    fullName: string;
    plan: string;
  };
  usageInfo: {
    used: number;
    limit: number;
    remaining: number;
  };
  history: UsageHistory[];
  planFeatures: readonly string[];
}

export default function DashboardClient({
  profile,
  usageInfo,
  history,
  planFeatures,
}: DashboardClientProps) {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const planColors: Record<string, string> = {
    free: "bg-slate-100 text-slate-700",
    pro: "bg-teal-100 text-teal-700",
    unlimited: "bg-indigo-100 text-indigo-700",
  };

  const remainingDisplay =
    usageInfo.remaining === Infinity
      ? "Unlimited"
      : `${usageInfo.remaining}/${usageInfo.limit}`;

  return (
    <div className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
            <p className="text-slate-500 mt-1">Manage your account and track usage</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:text-red-600 border border-slate-200 rounded-xl hover:border-red-200 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                <User className="w-5 h-5 text-teal-600" />
              </div>
              <h2 className="font-semibold text-slate-800">Profile</h2>
            </div>
            <p className="text-lg font-bold text-slate-800">
              {profile.fullName || "User"}
            </p>
            <p className="text-sm text-slate-500">{profile.email}</p>
            <div className="mt-3">
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                  planColors[profile.plan] || planColors.free
                }`}
              >
                <Crown className="w-3 h-3" />
                {profile.plan} Plan
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                <Zap className="w-5 h-5 text-indigo-600" />
              </div>
              <h2 className="font-semibold text-slate-800">Today&apos;s Usage</h2>
            </div>
            <p className="text-3xl font-extrabold text-slate-800">
              {remainingDisplay}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              generations left today
            </p>
            {profile.plan === "free" && (
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 text-sm text-teal-600 hover:text-indigo-600 font-medium mt-3"
              >
                Upgrade for more <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                <Scissors className="w-5 h-5 text-teal-600" />
              </div>
              <h2 className="font-semibold text-slate-800">Quick Action</h2>
            </div>
            <Link
              href="/tools/background-remover"
              className="block w-full py-2.5 text-center bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all text-sm"
            >
              Remove Background
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <History className="w-5 h-5 text-slate-600" />
              <h2 className="font-semibold text-slate-800">Recent History</h2>
            </div>
            {history.length === 0 ? (
              <p className="text-sm text-slate-400 py-8 text-center">
                No activity yet. Try the Background Remover!
              </p>
            ) : (
              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-700 capitalize">
                        {item.tool.replace("-", " ")}
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        item.status === "completed"
                          ? "bg-teal-50 text-teal-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
            <h2 className="font-semibold text-slate-800 mb-4">Plan Features</h2>
            <ul className="space-y-2">
              {planFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
            {profile.plan === "free" && (
              <Link
                href="/pricing"
                className="block mt-6 py-2.5 text-center bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all text-sm"
              >
                Upgrade Plan
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
