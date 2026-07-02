"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import { COMING_SOON_MESSAGE } from "@/lib/constants";

interface ComingSoonToolProps {
  toolName: string;
  description: string;
}

export default function ComingSoonTool({ toolName, description }: ComingSoonToolProps) {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-12 text-center">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-100 to-indigo-100 flex items-center justify-center mx-auto mb-6">
          <Clock className="w-10 h-10 text-indigo-600" />
        </div>

        <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full mb-4">
          Coming Soon
        </span>

        <h1 className="text-3xl font-bold text-slate-800 mb-3">{toolName}</h1>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">{description}</p>

        <button
          onClick={() => {
            setShowMessage(true);
            setTimeout(() => setShowMessage(false), 3000);
          }}
          className="px-8 py-3 bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:from-teal-600 hover:to-indigo-700 transition-all"
        >
          Notify Me
        </button>

        {showMessage && (
          <div className="mt-6 px-4 py-3 bg-teal-50 border border-teal-200 text-teal-700 rounded-xl font-medium animate-pulse">
            {COMING_SOON_MESSAGE} 🚀
          </div>
        )}
      </div>
    </div>
  );
}
