import { Scale } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] pt-12 pb-8 relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-primary/20 p-2 rounded-lg border border-primary/30">
            <Scale className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xl font-bold text-zinc-100 tracking-tight">ContractAI</span>
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
          Empowering professionals with AI-driven insights to analyze, understand, and negotiate legal contracts faster than ever before.
        </p>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>&copy; {new Date().getFullYear()} ContractAI. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
