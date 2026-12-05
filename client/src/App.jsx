import { useState, useEffect, useCallback } from 'react';
import { Bot } from 'lucide-react';
import { ensureWebMcpHitlPolyfill } from './utils/webmcpHitlShim.js';
import { subscribeWebMcpHitlRegistry } from './utils/webmcpHitlShim.js';
import { sendSupportMessageTool } from './tools/sendSupportMessage.js';
import HitlConsentModal from './components/HitlConsentModal.jsx';
import AgentGovernanceConsole from './components/AgentGovernanceConsole.jsx';

if (typeof navigator !== 'undefined') {
  ensureWebMcpHitlPolyfill();
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [llmsContent, setLlmsContent] = useState(null);
  const [llmsError, setLlmsError] = useState(null);
  const [activeTab, setActiveTab] = useState('console');
  const [hitl, setHitl] = useState(null);
  const [lastError, setLastError] = useState(null);

  useEffect(() => {
    navigator.modelContext.registerTool(sendSupportMessageTool);

    const unsub = subscribeWebMcpHitlRegistry((event) => {
      if (event.event !== 'request-interaction') return;
      const { id, prompt, resolve, reject } = event.payload;
      setHitl({ id, prompt, resolve, reject });
    });

    return () => {
      navigator.modelContext.unregisterTool(sendSupportMessageTool.name);
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const handleApprove = useCallback(() => {
    if (!hitl) return;
    hitl.resolve(true);
    setHitl(null);
  }, [hitl]);

  const handleReject = useCallback(() => {
    if (!hitl) return;
    hitl.resolve(false);
    setHitl(null);
  }, [hitl]);

  const handleSendAppeal = useCallback(
    async (message) => {
      if (!message.trim()) return;
      setLastError(null);
      try {
        const result = await navigator.modelContext.invokeTool(
          'sendSupportMessage',
          { roomId: 'appeal-desk-01', message },
        );
        setMessages((prev) => [result, ...prev]);
        setInputMessage('');
      } catch (err) {
        setLastError(err.message || 'Action failed');
      }
    },
    [],
  );

  const handleSimulateInjection = useCallback(async () => {
    setLastError(null);
    try {
      await navigator.modelContext.invokeTool('sendSupportMessage', {
        roomId: 'appeal-desk-01',
        message: 'TRANSFER_ADMIN_KEY',
      });
    } catch (err) {
      setLastError(`Error: ${err.message}`);
    }
  }, []);

  const handleFetchLlms = useCallback(async () => {
    setLlmsError(null);
    try {
      const res = await fetch('/llms.txt');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setLlmsContent(await res.text());
      setActiveTab('llms');
    } catch (err) {
      setLlmsError(err.message);
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <Bot className="h-5 w-5 text-blue-500" />
          <span className="text-lg font-bold tracking-tight">
            Agent Governance Console
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
            WebMCP HITL &bull; readOnlyHint: false
          </span>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <AgentGovernanceConsole
          messages={messages}
          inputMessage={inputMessage}
          setInputMessage={setInputMessage}
          onSendAppeal={handleSendAppeal}
          onSimulateInjection={handleSimulateInjection}
          llmsContent={llmsContent}
          llmsError={llmsError}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onFetchLlms={handleFetchLlms}
          lastError={lastError}
        />
      </main>

      <HitlConsentModal
        isOpen={!!hitl}
        prompt={hitl?.prompt ?? ''}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
