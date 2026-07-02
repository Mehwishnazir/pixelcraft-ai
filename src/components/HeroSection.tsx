"use client";

import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import Link from "next/link";

const sampleImages = [
  { id: 1, gradient: "from-teal-400 to-cyan-500", label: "Nature" },
  { id: 2, gradient: "from-indigo-400 to-purple-500", label: "Portrait" },
  { id: 3, gradient: "from-amber-400 to-orange-500", label: "Product" },
  { id: 4, gradient: "from-rose-400 to-pink-500", label: "Art" },
];

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-indigo-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
            AI-Powered Creative Tools
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Create Stunning Visuals with{" "}
            <span className="bg-gradient-to-r from-teal-500 to-indigo-700 bg-clip-text text-transparent">
              PixelCraft AI
            </span>
          </h1>

          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform your ideas into beautiful images, remove backgrounds instantly,
            and unleash your creativity — all powered by cutting-edge AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto mb-12">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search AI tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-slate-800 placeholder:text-slate-400"
              />
            </div>
            <Link
              href="/tools/background-remover"
              className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-teal-600 hover:to-indigo-700 transition-all whitespace-nowrap"
            >
              Start Creating
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {sampleImages.map((img) => (
              <div
                key={img.id}
                className={`aspect-square rounded-2xl bg-gradient-to-br ${img.gradient} shadow-lg flex items-end p-3 hover:scale-105 transition-transform cursor-pointer`}
              >
                <span className="text-white text-sm font-medium bg-black/20 backdrop-blur-sm px-2 py-1 rounded-lg">
                  {img.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
