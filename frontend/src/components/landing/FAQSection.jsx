import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      question: "What is this platform?",
      answer: "This is an AI-powered Legal Contract Analyzer designed to help individuals and businesses quickly understand complex legal documents, highlight potential risks, and extract important obligations."
    },
    {
      question: "Do I need legal knowledge?",
      answer: "Not at all! The platform is specifically built to translate dense legal jargon into plain, understandable English so that anyone can grasp the terms of a contract."
    },
    {
      question: "Is my data secure?",
      answer: "Yes. We take privacy seriously. Your uploaded documents are processed securely and are never used to train public AI models. They are deleted from our servers based on your account settings."
    },
    {
      question: "Can it replace a lawyer?",
      answer: "No. While our AI is highly accurate at spotting standard clauses and risks, it does not provide legal advice. We recommend consulting a qualified attorney for final review of high-stakes agreements."
    },
    {
      question: "What file formats are supported?",
      answer: "Currently, we support PDF, DOCX, and TXT formats for contract analysis. Image-based PDFs are automatically processed using OCR."
    },
    {
      question: "How accurate is it?",
      answer: "Our AI model is trained on millions of legal documents and achieves high accuracy in clause extraction. However, as with all AI, it is a tool to assist human review, not replace it entirely."
    }
  ];

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="w-full py-24 px-6 max-w-4xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}

        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-zinc-100">Frequently Asked Questions</h2>
        <p className="text-zinc-400 text-lg">Got questions? We've got answers.</p>
      </motion.div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="glass-panel rounded-2xl overflow-hidden"
          >
            <button 
              onClick={() => toggleFAQ(idx)}
              className="w-full text-left p-6 flex justify-between items-center focus:outline-none hover:bg-white/5 transition-colors"
            >
              <span className="font-semibold text-lg text-zinc-200">{faq.question}</span>
              <ChevronDown 
                className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${openIdx === idx ? 'rotate-180' : ''}`} 
              />
            </button>
            <AnimatePresence>
              {openIdx === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-6 pb-6 text-zinc-400 text-base leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
