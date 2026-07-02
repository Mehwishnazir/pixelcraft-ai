import { Zap, Shield, Wallet, Sparkles, type LucideIcon } from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Shield,
  Wallet,
  Sparkles,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Why Choose PixelCraft AI?
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Powerful AI tools designed for creators, businesses, and everyday users
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-100 to-indigo-100 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
