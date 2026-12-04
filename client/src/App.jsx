import { useState, useCallback } from 'react';
import AuthBar from './components/AuthBar.jsx';
import RealtimeRoomPanel from './components/RealtimeRoomPanel.jsx';

const ROOMS = ['general', 'scrims-vip', 'support-desk'];

export default function App() {
  const [roomId, setRoomId] = useState('general');
  const [mounted, setMounted] = useState(true);
  const [logs, setLogs] = useState([]);
  const [activeConnections, setActiveConnections] = useState(0);

  const onLifecycleLog = useCallback(
    (entry) => {
      setLogs((prev) => [entry, ...prev].slice(0, 200));
      if (entry.event === 'SUBSCRIBE') {
        setActiveConnections((c) => c + 1);
      } else if (entry.event === 'DISCONNECT') {
        setActiveConnections((c) => Math.max(0, c - 1));
      }
    },
    [],
  );

  // When the panel unmounts, useRealtimeRoom's cleanup fires DISCONNECT,
  // bringing the live connection count back to zero.
  const handleToggleMount = useCallback(() => {
    setMounted((m) => {
      if (!m) {
        setActiveConnections(1);
      } else {
        setActiveConnections(0);
      }
      return !m;
    });
  }, []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>
          <span className="dot" aria-hidden="true" />
          Lab 5 — Exercise 2.1: Realtime Rooms & WebSocket Leak Guard
        </h1>
        <div className="auth-bar">
          <AuthBar />
        </div>
      </header>

      <div className="main">
        <aside style={{ width: 260, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="room-selector">
            <label>Room</label>
            {ROOMS.map((r) => (
              <button
                key={r}
                type="button"
                className={`room-chip ${roomId === r ? 'is-active' : ''}`}
                aria-pressed={roomId === r}
                onClick={() => setRoomId(r)}
              >
                {r}
              </button>
            ))}
          </div>

          <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className={`btn ${mounted ? 'btn-danger' : ''}`}
              onClick={handleToggleMount}
              aria-pressed={!mounted}
            >
              {mounted ? 'Unmount Room Panel' : 'Mount Room Panel'}
            </button>
          </div>
        </aside>

        {mounted && (
          <RealtimeRoomPanel roomId={roomId} onLifecycleLog={onLifecycleLog} />
        )}
      </div>

      <section className="lifecycle-terminal">
        <div className="lifecycle-header">
          <h3>WebSocket Lifecycle Terminal</h3>
          <span className="connection-count">
            Active Connections: {mounted ? activeConnections : 0}
          </span>
        </div>

        <div className="lifecycle-log" aria-label="Pusher subscription and teardown events">
          {logs.length === 0 ? (
            <p className="empty-log">No lifecycle events yet. Mount the room panel to connect.</p>
          ) : (
            logs.map((entry, index) => (
              <div
                key={index}
                className={`lifecycle-entry ${entry.event.toLowerCase().replace(' ', '-')}`}
              >
                <span className="lifecycle-time">{entry.time}</span>
                <span className={`lifecycle-event ${entry.event.toLowerCase().replace(' ', '-')}`}>
                  {entry.event}
                </span>
                <span className={`lifecycle-detail ${entry.event === 'DISCONNECT' ? 'cyan' : ''}`}>
                  {entry.detail}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
