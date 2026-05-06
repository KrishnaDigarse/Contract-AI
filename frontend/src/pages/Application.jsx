import { useState, useCallback } from 'react';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import { clearDocument as clearDocumentAPI } from '../services/api';

export default function Application() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Lifted document state so Sidebar + ChatArea can share it
  const [documentUploaded, setDocumentUploaded] = useState(false);
  const [filename, setFilename] = useState('');
  const [documentStatus, setDocumentStatus] = useState(null);
  const [messages, setMessages] = useState([]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleDocumentUploaded = useCallback((name, status) => {
    setDocumentUploaded(true);
    setFilename(name);
    setDocumentStatus(status);
  }, []);

  const handleNewAnalysis = useCallback(async () => {
    try {
      await clearDocumentAPI();
    } catch {
      // Backend might be unreachable, still reset local state
    }
    setDocumentUploaded(false);
    setFilename('');
    setDocumentStatus(null);
    setMessages([]);
  }, []);

  return (
    <div className="flex h-screen w-full bg-[#09090b] overflow-hidden text-foreground">
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        filename={filename}
        documentUploaded={documentUploaded}
        documentStatus={documentStatus}
        onNewAnalysis={handleNewAnalysis}
      />
      <main className="flex-1 flex flex-col relative transition-all duration-300">
        <ChatArea
          toggleSidebar={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
          documentUploaded={documentUploaded}
          filename={filename}
          messages={messages}
          setMessages={setMessages}
          onDocumentUploaded={handleDocumentUploaded}
          onNewAnalysis={handleNewAnalysis}
        />
      </main>
    </div>
  );
}
