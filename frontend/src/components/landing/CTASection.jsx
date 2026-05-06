import { SignInButton } from "@clerk/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 px-6 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto glass-panel p-10 md:p-20 rounded-3xl text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-[-50%] left-[-20%] w-[70%] h-[150%] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-50%] right-[-20%] w-[50%] h-[150%] bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-zinc-100">Ready to stop guessing?</h2>
          <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who use our AI to review contracts faster, safer, and with complete confidence.
          </p>
          <SignInButton mode="modal">
            <button className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-semibold text-white transition-all duration-300 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/50 focus:ring-offset-background backdrop-blur-md shadow-2xl">
              Start Analyzing Contracts
              <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </SignInButton>
        </motion.div>
      </div>
    </section>
  );
}
