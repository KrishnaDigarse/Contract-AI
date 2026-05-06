import { motion } from "framer-motion";
import { Scale, ShieldAlert, FileText, MessageSquare, ListTree, Zap } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "Extract Key Clauses",
      description: "Automatically identify and extract important clauses, dates, and obligations from lengthy contracts.",
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-red-500" />,
      title: "Highlight Risks",
      description: "Instantly spot hidden liabilities, unusual terms, and potential legal risks before you sign.",
    },
    {
      icon: <Scale className="w-6 h-6 text-green-500" />,
      title: "Simplify Legal Jargon",
      description: "Translate complex legal phrasing into simple, understandable language for non-lawyers.",
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-purple-500" />,
      title: "Chat With Your Contract",
      description: "Ask anything and get context-aware answers instantly based on the specific document you uploaded.",
    },
    {
      icon: <ListTree className="w-6 h-6 text-orange-500" />,
      title: "Smart Summaries",
      description: "Get concise breakdowns and executive summaries of long, tedious legal documents.",
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "Fast & Accurate",
      description: "Process complex files in seconds with high precision, saving you countless hours of manual review.",
    },
  ];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-zinc-100">Powerful Features for Peace of Mind</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Everything you need to confidently review, analyze, and understand any legal agreement.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-panel p-6 rounded-2xl flex flex-col items-start text-left hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 group"
          >
            <div className="p-3 bg-white/5 rounded-xl mb-5 group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/10">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3 text-zinc-100">{feature.title}</h3>
            <p className="text-zinc-400 leading-relaxed text-sm">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
