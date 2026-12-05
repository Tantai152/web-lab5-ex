import { useState, useEffect, useRef } from 'react';
import { subscribeWebMcpRegistry } from '../utils/webmcpShim.js';

export default function AgentCopilotPanel() {
  const [tools, setTools] = useState([]);
  const [invocationResult, setInvocationResult] = useState(null);
  const [invocationError, setInvocationError] = useState(null);
  const [playerInput, setPlayerInput] = useState('TenZ');
  const [invoking, setInvoking] = useState(false);

  const listenerRef = useRef(null);

  useEffect(() => {
    const unsubscribe = subscribeWebMcpRegistry((event) => {
      setTools(() => navigator.modelContext.listTools());
    });
    listenerRef.current = unsubscribe;

    // Initialize with current tools if polyfill already registered
    if ('modelContext' in navigator) {
      setTools(navigator.modelContext.listTools());
    }

    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, []);

  const handleInvoke = async () => {
    setInvocationResult(null);
    setInvocationError(null);
    setInvoking(true);

    try {
      if (!('modelContext' in navigator)) {
        throw new Error('navigator.modelContext is not available');
      }
      const result = await navigator.modelContext.invokeTool('searchEvidenceClips', {
        player: playerInput,
      });
      setInvocationResult(result);
    } catch (err) {
      setInvocationError(err.message);
    } finally {
      setInvoking(false);
    }
  };

  const handleClear = () => {
    setInvocationResult(null);
    setInvocationError(null);
  };

  const searchTool = tools.find((t) => t.name === 'searchEvidenceClips');

  return (
    <div className="panel-card agent-console">
      <div className="panel-header">
        <h2>Browser AI Copilot</h2>
        <span className="badge-readonly">readOnlyHint: true</span>
      </div>

      <div className="panel-body">
        <div style={{ marginBottom: '0.75rem', fontSize: '0.72rem', color: '#94a3b8' }}>
          Registered WebMCP tools: {tools.length}
        </div>

        <div className="schema-box">
          {searchTool ? (
            <>
              <div className="schema-row">
                <span className="schema-key">name</span>
                <span className="schema-value">{searchTool.name}</span>
              </div>
              <div className="schema-row">
                <span className="schema-key">description</span>
                <span className="schema-value">{searchTool.description}</span>
              </div>
              <div className="schema-row">
                <span className="schema-key">readOnlyHint</span>
                <span className="schema-value">{String(searchTool.readOnlyHint)}</span>
              </div>
              <div className="schema-row">
                <span className="schema-key">parameters</span>
                <span className="schema-value">
                  {JSON.stringify(searchTool.parameters || {}, null, 2)}
                </span>
              </div>
            </>
          ) : (
            <p style={{ color: '#94a3b8', fontSize: '0.72rem' }}>
              No tools registered yet. Mount the workspace to register searchEvidenceClips.
            </p>
          )}
        </div>

        <div className="console-input-row">
          <input
            className="console-input"
            value={playerInput}
            onChange={(e) => setPlayerInput(e.target.value)}
            placeholder="Player name (e.g. TenZ)"
            aria-label="Player name input"
          />
          <button
            type="button"
            className="btn"
            onClick={handleInvoke}
            disabled={invoking || !searchTool}
            aria-label="Invoke searchEvidenceClips tool"
          >
            {invoking ? 'Invoking…' : 'Invoke Tool via navigator.modelContext'}
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleClear}
            aria-label="Clear tool output"
          >
            Clear
          </button>
        </div>

        <div className="console-output">
          {invocationError ? `ERROR: ${invocationError}` : ''}
          {invocationResult !== null ? JSON.stringify(invocationResult, null, 2) : ''}
        </div>
      </div>
    </div>
  );
}
