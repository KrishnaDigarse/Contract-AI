import { UserButton } from "@clerk/react";
import { Plus, MessageSquare, PanelLeftClose, Database, Search, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar({ isOpen, toggleSidebar, filename, documentUploaded, documentStatus, onNewAnalysis }) {
  return (
    <motion.aside
      initial={false}
      animate={{ 
        width: isOpen ? 260 : 0,
        opacity: isOpen ? 1 : 0
      }}
      className="h-full bg-sidebar flex flex-col border-r border-border overflow-hidden shrink-0"
    >
      <div className="p-3 flex items-center justify-between">
        <button 
          onClick={onNewAnalysis}
          className="flex-1 flex items-center gap-2 hover:bg-white/5 p-2 rounded-lg transition-colors text-sm font-medium text-zinc-200"
        >
          <div className="bg-primary/20 p-1 rounded-md">
            <Plus className="w-4 h-4 text-primary" />
          </div>
          New Analysis
        </button>
        <button 
          onClick={toggleSidebar}
          className="p-2 ml-2 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors hidden md:block"
        >
          <PanelLeftClose className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-2 custom-scrollbar">
        {/* Current Document */}
        {documentUploaded && filename ? (
          <>
            <div className="text-xs font-semibold text-zinc-500 mb-3 px-2">Current Document</div>
            <div className="flex items-center gap-3 w-full p-2.5 bg-white/5 rounded-lg border border-white/10">
              <FileText className="w-4 h-4 text-primary shrink-0" />
              <div className="flex-1 overflow-hidden">
                <div className="text-sm text-zinc-200 truncate">{filename}</div>
                {documentStatus && (
                  <div className="text-xs text-zinc-500 mt-0.5">
                    {documentStatus.text_length?.toLocaleString()} chars
                  </div>
                )}
              </div>
            </div>

            {/* Vector DB Status */}
            {documentStatus && (
              <div className="mt-3 px-2">
                <div className="text-xs font-semibold text-zinc-500 mb-2">Search Mode</div>
                {documentStatus.vector_store_ready ? (
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <Database className="w-3.5 h-3.5" />
                    <span>AI Semantic Search Active</span>
                  </div>
                ) : documentStatus.vector_db_available ? (
                  <div className="flex items-center gap-2 text-xs text-amber-400">
                    <Database className="w-3.5 h-3.5" />
                    <span>Vector DB available</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Search className="w-3.5 h-3.5" />
                    <span>Keyword Search Only</span>
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="px-2 py-8 text-center">
            <div className="text-zinc-500 text-sm">No document loaded</div>
            <div className="text-zinc-600 text-xs mt-1">Upload a contract to begin</div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border bg-sidebar/50 backdrop-blur-md">
        <div className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-xl transition-colors cursor-pointer">
          <UserButton 
            appearance={{
              elements: {
                userButtonAvatarBox: "w-8 h-8",
              }
            }}
          />
          <span className="text-sm font-medium text-zinc-300">My Account</span>
        </div>
      </div>
    </motion.aside>
  );
}
