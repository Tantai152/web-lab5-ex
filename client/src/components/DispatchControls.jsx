import { useRef } from 'react';
import { useAppDispatch } from '../context/useAppContexts.js';

export default function DispatchControls() {
  const dispatch = useAppDispatch();
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  return (
    <section className="panel-card">
      <h2>Dispatch Controls</h2>
      <p>
        Consumes <code>AppDispatchContext</code> only — dispatch never
        re-renders this panel.
      </p>

      <div className="stat-row">
        <span>Render isolation</span>
        <span className="render-badge isolated">
          Renders: {renderCountRef.current} (Isolated)
        </span>
      </div>

      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        >
          Toggle Theme
        </button>
      </div>

      <div className="btn-group" role="group" aria-label="Switch active tab">
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'SET_TAB', payload: 'reels' })}
        >
          Reels
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'SET_TAB', payload: 'live' })}
        >
          Live
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'SET_TAB', payload: 'agents' })}
        >
          Agents
        </button>
      </div>

      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'INCREMENT_LIVE_TICK' })}
        >
          Simulate Live Update (+1)
        </button>
      </div>
    </section>
  );
}
