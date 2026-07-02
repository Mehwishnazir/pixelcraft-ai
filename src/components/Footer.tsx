import Link from "next/link";
import { Sparkles } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-indigo-700 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">{APP_NAME}</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              AI-powered creative tools for everyone. Create stunning visuals in seconds.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/tools/image-generator" className="hover:text-teal-400 transition-colors">Image Generator</Link></li>
              <li><Link href="/tools/background-remover" className="hover:text-teal-400 transition-colors">Background Remover</Link></li>
              <li><Link href="/tools/upscaler" className="hover:text-teal-400 transition-colors">AI Upscaler</Link></li>
              <li><Link href="/tools/art-generator" className="hover:text-teal-400 transition-colors">Art Generator</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/pricing" className="hover:text-teal-400 transition-colors">Pricing</Link></li>
              <li><Link href="/dashboard" className="hover:text-teal-400 transition-colors">Dashboard</Link></li>
              <li><Link href="/login" className="hover:text-teal-400 transition-colors">Login</Link></li>
              <li><Link href="/signup" className="hover:text-teal-400 transition-colors">Sign Up</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="text-slate-500 cursor-default">Privacy Policy</span></li>
              <li><span className="text-slate-500 cursor-default">Terms of Service</span></li>
              <li><span className="text-slate-500 cursor-default">Cookie Policy</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Made with ❤️ for creators everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
