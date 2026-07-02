import Link from "next/link";
import {
  ImageIcon,
  Scissors,
  Maximize2,
  Palette,
  Hexagon,
  Users,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { COMING_SOON_MESSAGE } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  ImageIcon,
  Scissors,
  Maximize2,
  Palette,
  Hexagon,
  Users,
};

interface ToolCardProps {
  name: string;
  description: string;
  icon: string;
  href: string;
  available: boolean;
}

export default function ToolCard({
  name,
  description,
  icon,
  href,
  available,
}: ToolCardProps) {
  const Icon = iconMap[icon] || ImageIcon;

  return (
    <Link
      href={href}
      className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-teal-200 hover:-translate-y-1"
    >
      {!available && (
        <span className="absolute top-4 right-4 px-2.5 py-1 text-xs font-semibold bg-indigo-100 text-indigo-700 rounded-full">
          Coming Soon
        </span>
      )}
      {available && (
        <span className="absolute top-4 right-4 px-2.5 py-1 text-xs font-semibold bg-teal-100 text-teal-700 rounded-full">
          Live
        </span>
      )}
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-100 to-indigo-100 flex items-center justify-center mb-4 group-hover:from-teal-200 group-hover:to-indigo-200 transition-colors">
        <Icon className="w-6 h-6 text-teal-600" />
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-2">{name}</h3>
      <p className="text-sm text-slate-500 leading-relaxed mb-4">{description}</p>
      <div className="flex items-center text-sm font-medium text-teal-600 group-hover:text-indigo-600 transition-colors">
        {available ? "Try Now" : COMING_SOON_MESSAGE}
        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
