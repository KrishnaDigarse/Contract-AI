import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, PanelLeft, Bot, User, AlertTriangle, CheckCircle, X, FileText as FileIcon, Upload, Mail, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { uploadDocument, queryDocument, sendEmailReport } from '../services/api';

const SUMMARY_PROMPT = "Please provide a concise but detailed legal summary of the uploaded document, highlighting key terms, obligations, and potential risks.";

export default function ChatArea({ toggleSidebar, isSidebarOpen, documentUploaded, filename, messages, setMessages, onDocumentUploaded, onNewAnalysis }) {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [emailStatus, setEmailStatus] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const endOfMessagesRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setUploadError('');
    }
  };

  // Upload the selected file to the backend
  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadError('');

    try {
      const result = await uploadDocument(selectedFile);

      if (result.success) {
        // Notify parent about the upload
        onDocumentUploaded(result.filename, {
          text_length: result.length,
          vector_store_ready: result.vector_db_enabled,
          vector_db_available: result.vector_db_enabled,
        });

        setSelectedFile(null);

        // Auto-generate summary (mirroring Streamlit's "Start Chatting" flow)
        setIsTyping(true);
        try {
          const summaryRes = await queryDocument(SUMMARY_PROMPT);
          setMessages((prev) => [...prev, {
            role: 'ai',
            content: summaryRes.answer || '⚠️ Failed to generate summary.',
          }]);
        } catch (err) {
          setMessages((prev) => [...prev, {
            role: 'ai',
            content: `⚠️ Could not generate summary: ${err.message}`,
          }]);
        } finally {
          setIsTyping(false);
        }
      } else {
        setUploadError('Document parsing failed — the file may be empty.');
      }
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  // Send a chat query to the backend
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !documentUploaded) return;

    const userQuery = input.trim();
    const userMsg = { role: 'user', content: userQuery };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await queryDocument(userQuery);
      setMessages((prev) => [...prev, {
        role: 'ai',
        content: res.answer || '⚠️ No answer received.',
      }]);
    } catch (err) {
      setMessages((prev) => [...prev, {
        role: 'ai',
        content: `⚠️ Error: ${err.message}`,
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Send email report
  const handleSendEmail = async () => {
    if (!emailAddress.trim()) return;

    setIsSendingEmail(true);
    setEmailStatus('');

    try {
      const res = await sendEmailReport(emailAddress.trim());
      setEmailStatus(res.status || '✅ Report sent!');
      setEmailAddress('');
      setTimeout(() => {
        setShowEmailInput(false);
        setEmailStatus('');
      }, 3000);
    } catch (err) {
      setEmailStatus(`❌ ${err.message}`);
    } finally {
      setIsSendingEmail(false);
    }
  };

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const renderMarkdown = (text) => {
    return (
      <div className="prose prose-invert max-w-none text-zinc-300">
        <ReactMarkdown
          components={{
            p: ({node, ...props}) => {
              if (props.children[0] && typeof props.children[0] === 'string' && props.children[0].includes('High Risk Detected:')) {
                 return (
                   <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 my-4 flex gap-3 text-red-200">
                     <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                     <div>{props.children}</div>
                   </div>
                 )
              }
              if (props.children[0] && typeof props.children[0] === 'string' && props.children[0].includes('Obligation:')) {
                 return (
                   <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 my-4 flex gap-3 text-green-200">
                     <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                     <div>{props.children}</div>
                   </div>
                 )
              }
              return <p {...props} />
            }
          }}
        >
          {text.replace(/<risk>/g, '').replace(/<\/risk>/g, '').replace(/<obligation>/g, '').replace(/<\/obligation>/g, '')}
        </ReactMarkdown>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background relative">
      {/* Header */}
      <header className="h-14 flex items-center px-4 border-b border-border/50 backdrop-blur-md sticky top-0 z-10">
        {!isSidebarOpen && (
          <button 
            onClick={toggleSidebar}
            className="p-2 mr-3 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <PanelLeft className="w-5 h-5" />
          </button>
        )}
        <h2 className="text-sm font-semibold text-zinc-200 flex-1">
          {documentUploaded ? `Analyzing: ${filename}` : 'Contract Analysis Session'}
        </h2>

        {/* Header actions — only when a doc is uploaded */}
        {documentUploaded && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowEmailInput(!showEmailInput)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-zinc-100 hover:bg-white/5 rounded-lg transition-colors border border-white/10"
            >
              <Mail className="w-3.5 h-3.5" />
              Email Report
            </button>
            <button
              onClick={onNewAnalysis}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-zinc-100 hover:bg-white/5 rounded-lg transition-colors border border-white/10"
            >
              <Upload className="w-3.5 h-3.5" />
              New Document
            </button>
          </div>
        )}
      </header>

      {/* Email Report Bar */}
      <AnimatePresence>
        {showEmailInput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-border/50"
          >
            <div className="flex items-center gap-3 px-4 py-3 bg-zinc-900/50">
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder="Enter email for detailed report..."
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:ring-1 focus:ring-primary/50"
                onKeyDown={(e) => e.key === 'Enter' && handleSendEmail()}
              />
              <button
                onClick={handleSendEmail}
                disabled={!emailAddress.trim() || isSendingEmail}
                className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
              >
                {isSendingEmail ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Send'
                )}
              </button>
              <button
                onClick={() => { setShowEmailInput(false); setEmailStatus(''); }}
                className="p-2 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {emailStatus && (
              <div className="px-4 py-2 text-sm text-zinc-300 bg-zinc-900/30">{emailStatus}</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth custom-scrollbar">
        <div className="max-w-3xl mx-auto flex flex-col gap-8 pb-32">
          {messages.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-20 text-center flex flex-col items-center"
            >
              {!documentUploaded ? (
                /* ---- Upload-First Welcome Screen ---- */
                <>
                  <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/5 border border-primary/20">
                    <Upload className="w-10 h-10 text-primary" />
                  </div>
                  <h1 className="text-3xl font-bold text-zinc-100 mb-3">Upload a Legal Document</h1>
                  <p className="text-zinc-400 max-w-md mb-8">
                    Start by uploading a contract, NDA, or agreement. I'll analyze it for risks, obligations, and key clauses.
                  </p>

                  {/* Upload Zone */}
                  <div className="w-full max-w-md">
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      className="hidden" 
                      accept=".pdf,.doc,.docx,.txt"
                    />
                    
                    {!selectedFile ? (
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full border-2 border-dashed border-zinc-700 hover:border-primary/50 rounded-2xl p-10 flex flex-col items-center gap-4 transition-colors group cursor-pointer"
                      >
                        <div className="w-12 h-12 bg-zinc-800 group-hover:bg-primary/20 rounded-xl flex items-center justify-center transition-colors">
                          <Paperclip className="w-6 h-6 text-zinc-400 group-hover:text-primary transition-colors" />
                        </div>
                        <div>
                          <p className="text-zinc-300 font-medium">Click to upload a document</p>
                          <p className="text-zinc-500 text-sm mt-1">PDF, DOCX, or TXT supported</p>
                        </div>
                      </button>
                    ) : (
                      <div className="border border-zinc-700 rounded-2xl p-6 flex flex-col items-center gap-4">
                        <div className="flex items-center gap-3 w-full">
                          <FileIcon className="w-5 h-5 text-primary shrink-0" />
                          <span className="text-sm text-zinc-200 truncate flex-1">{selectedFile.name}</span>
                          <button 
                            onClick={() => { setSelectedFile(null); setUploadError(''); }}
                            className="p-1 hover:bg-white/10 rounded-full text-zinc-400 hover:text-zinc-200 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          onClick={handleUpload}
                          disabled={isUploading}
                          className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-xl transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                        >
                          {isUploading ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Processing...
                            </>
                          ) : (
                            <>
                              <Upload className="w-4 h-4" />
                              Analyze Document
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {uploadError && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex gap-3 text-red-200 text-sm"
                      >
                        <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{uploadError}</span>
                      </motion.div>
                    )}
                  </div>
                </>
              ) : (
                /* ---- Post-Upload Empty State (shouldn't normally show since auto-summary triggers) ---- */
                <>
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/5 border border-primary/20">
                    <Bot className="w-8 h-8 text-primary" />
                  </div>
                  <h1 className="text-3xl font-bold text-zinc-100 mb-3">How can I help you today?</h1>
                  <p className="text-zinc-400 max-w-md">
                    Ask me anything about <strong className="text-zinc-200">{filename}</strong>. I can extract clauses, find hidden risks, and simplify terms.
                  </p>
                </>
              )}
            </motion.div>
          ) : (
            messages.map((msg, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={idx} 
                className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                )}
                
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === 'user' 
                    ? 'bg-zinc-800 text-zinc-100 rounded-tr-sm' 
                    : 'bg-transparent text-zinc-300'
                }`}>
                  {msg.role === 'user' ? (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  ) : (
                    renderMarkdown(msg.content)
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-zinc-300" />
                  </div>
                )}
              </motion.div>
            ))
          )}
          
          {isTyping && (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="flex gap-4 justify-start"
             >
               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                 <Bot className="w-5 h-5 text-primary" />
               </div>
               <div className="flex items-center gap-1.5 bg-transparent p-4">
                 <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                 <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                 <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
               </div>
             </motion.div>
          )}
          <div ref={endOfMessagesRef} />
        </div>
      </div>

      {/* Input Area — only visible when document is uploaded */}
      {documentUploaded && (
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background via-background to-transparent pt-10 pb-6 px-4">
          <div className="max-w-3xl mx-auto">
            <form 
              onSubmit={handleSend}
              className="relative flex items-end gap-2 bg-[#18181b] border border-border rounded-2xl p-2 shadow-2xl focus-within:ring-1 focus-within:ring-primary/50 transition-shadow"
            >
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question about the document..."
                className="w-full max-h-32 min-h-[44px] bg-transparent resize-none outline-none text-zinc-100 placeholder:text-zinc-500 py-3 px-3 custom-scrollbar"
                rows={1}
                disabled={isTyping}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(e);
                  }
                }}
              />
              
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:hover:bg-primary shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            <div className="text-center text-xs text-zinc-500 mt-3">
              AI can make mistakes. Consider verifying important legal information.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
