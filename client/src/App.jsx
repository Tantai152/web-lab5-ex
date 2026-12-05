import { useState, useCallback } from 'react';
import { ensureWebMcpPolyfill } from './utils/webmcpShim.js';
import { useEvidenceMcp } from './hooks/useEvidenceMcp.js';
import { TELEMETRY_CLIPS } from './data/telemetryClips.js';
import ClipsTable from './components/ClipsTable.jsx';
import AgentCopilotPanel from './components/AgentCopilotPanel.jsx';

// Ensure the W3C navigator.modelContext polyfill exists before any component mounts.
ensureWebMcpPolyfill();

function queryClips(player) {
  if (!player) {
    return TELEMETRY_CLIPS;
  }
  const q = player.toLowerCase();
  return TELEMETRY_CLIPS.filter((c) => c.player.toLowerCase().includes(q));
}

function TelemetryWorkspace({ filterPlayer, setFilterPlayer }) {
  useEvidenceMcp(queryClips);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
        <input
          className="console-input"
          value={filterPlayer}
          onChange={(e) => setFilterPlayer(e.target.value)}
          placeholder="Filter by player…"
          aria-label="Filter clips by player"
        />
      </div>
      <ClipsTable filterPlayer={filterPlayer} />
      <AgentCopilotPanel />
    </div>
  );
}

export default function App() {
  const [mounted, setMounted] = useState(true);
  const [filterPlayer, setFilterPlayer] = useState('');

  const handleToggle = useCallback(() => {
    setMounted((m) => !m);
  }, []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#34d399', boxShadow: '0 0 10px #34d399' }} aria-hidden="true" />
          Lab 5 — Exercise 3.1: WebMCP Copilot Console
        </h1>
        <button
          type="button"
          className={`btn ${mounted ? 'btn-danger' : ''}`}
          onClick={handleToggle}
          aria-pressed={!mounted}
        >
          {mounted ? 'Unmount Workspace' : 'Mount Workspace'}
        </button>
      </header>

      <div className="workspace-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h2>Client Telemetry View</h2>
          </div>
          <div className="panel-body">
            {mounted ? (
              <TelemetryWorkspace filterPlayer={filterPlayer} setFilterPlayer={setFilterPlayer} />
            ) : (
              <p className="empty-state">Workspace unmounted. WebMCP tools are unregistered.</p>
            )}
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h2>Browser AI Copilot Inspector</h2>
          </div>
          <div className="panel-body">
            <AgentCopilotPanel />
          </div>
        </div>
      </div>
    </div>
  );
}
