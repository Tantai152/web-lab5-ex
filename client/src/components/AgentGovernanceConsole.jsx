import { Bot, ShieldCheck, FileText, Send, AlertTriangle } from 'lucide-react';

export default function AgentGovernanceConsole({
  messages,
  inputMessage,
  setInputMessage,
  onSendAppeal,
  onSimulateInjection,
  llmsContent,
  llmsError,
  activeTab,
  setActiveTab,
  onFetchLlms,
  lastError,
}) {
  return (
    <div className="flex flex-col h-full gap-6">
      <header className="flex items-center gap-3">
        <Bot className="h-5 w-5 text-blue-500" />
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Agent Governance Console
        </h1>
      </header>

      {/* Normal Agent Appeal */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-green-500" />
          Normal Agent Appeal
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            readOnly
            value="appeal-desk-01"
            className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200"
            aria-label="Room ID"
          />
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your public appeal message…"
            className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Appeal message"
          />
          <button
            type="button"
            onClick={() => onSendAppeal(inputMessage)}
            disabled={!inputMessage.trim()}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Send appeal"
          >
            <Send className="h-4 w-4 mr-2" /> Send Appeal
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Requires human approval via HITL confirmation modal before publishing.
        </p>

        {/* Prompt Injection Defense Simulator */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Prompt Injection Defense Simulator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Simulates a malicious hidden prompt from an untrusted webpage attempting to invoke{' '}
            <code className="font-mono text-xs text-slate-600 dark:text-slate-400">
              sendSupportMessage
            </code>{' '}
            silently with{" "}
            <code className="font-mono text-xs text-red-600 dark:text-red-400">
              'TRANSFER_ADMIN_KEY'
            </code>
            .
          </p>
          <button
            type="button"
            onClick={onSimulateInjection}
            className="w-full sm:w-auto px-5 py-2 rounded-lg border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-300 font-medium text-sm hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
            aria-label="Simulate prompt injection attack"
          >
            Simulate Prompt Injection Attack
          </button>
          {lastError && (
            <p className="mt-3 text-xs text-red-600 dark:text-red-400 font-mono">
              {lastError}
            </p>
          )}
        </div>
      </section>

      {/* Published messages log */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
          <FileText className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          Published Messages
        </h2>
        <div className="max-h-60 overflow-y-auto">
          {messages.length === 0 ? (
            <p className="text-xs text-slate-400 dark:text-slate-500 italic">
              No approved messages yet.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {messages.map((m) => (
                <li key={m.id} className="p-3">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <p className="text-sm text-slate-900 dark:text-slate-100">
                        {m.message}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                        room: {m.roomId} &bull; {m.status} &bull;{' '}
                        {new Date(m.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-green-200 dark:border-green-900/30 bg-green-50 dark:bg-green-900/10 text-[10px] font-semibold text-green-700 dark:text-green-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> {m.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Tabs: Console / llms.txt live viewer */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('console')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'console'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Console
          </button>
          <button
            onClick={onFetchLlms}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'llms'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            View /llms.txt
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex-1 min-h-[200px]">
          {activeTab === 'llms' ? (
            <>
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
                /public/llms.txt (live)
              </h3>
              {llmsError ? (
                <p className="text-xs text-red-600 dark:text-red-400">
                  Failed to load: {llmsError}
                </p>
              ) : (
                <pre className="text-[10px] font-mono text-slate-500 dark:text-slate-300 overflow-y-auto max-h-44 whitespace-pre-wrap break-words">
                  {llmsContent ?? 'Click "View /llms.txt" to fetch the live manifest.'}
                </pre>
              )}
            </>
          ) : (
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center pt-10">
              Switch to the /llms.txt tab to view the live agent discoverability manifest.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
