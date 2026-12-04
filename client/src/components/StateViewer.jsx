import { useRef } from 'react';
import { useAppState } from '../context/useAppContexts.js';

export default function StateViewer() {
  const state = useAppState();
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  return (
    <section className="panel-card">
      <h2>State Viewer</h2>
      <p>
        Consumes <code>AppStateContext</code> — every state update re-renders
        this panel.
      </p>

      <div className="stat-row">
        <span>Render count</span>
        <span className="render-badge">
          Renders: {renderCountRef.current}
        </span>
      </div>

      <div className="stat-row">
        <span>Theme</span>
        <span className="stat-value">{state.theme}</span>
      </div>

      <div className="stat-row">
        <span>Active tab</span>
        <span className="stat-value">{state.activeTab}</span>
      </div>

      <div className="stat-row">
        <span>Live tick</span>
        <span className="stat-value">{state.liveTick}</span>
      </div>
    </section>
  );
}
