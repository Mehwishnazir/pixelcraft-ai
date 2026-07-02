import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import ToolCard from "@/components/ToolCard";
import StatsBar from "@/components/StatsBar";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import PricingCard from "@/components/PricingCard";
import { TOOLS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Popular AI Tools
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Explore our suite of AI-powered creative tools designed to make your workflow effortless
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS.map((tool) => (
              <ToolCard key={tool.id} {...tool} />
            ))}
          </div>
        </div>
      </section>

      <StatsBar />
      <WhyChooseUs />

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Start free, upgrade when you need more. No hidden fees.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            <PricingCard plan="free" isYearly={false} />
            <PricingCard plan="pro" isYearly={false} highlighted />
            <PricingCard plan="unlimited" isYearly={false} />
          </div>
          <div className="text-center mt-8">
            <Link
              href="/pricing"
              className="text-teal-600 hover:text-indigo-600 font-semibold transition-colors"
            >
              View all pricing options →
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
