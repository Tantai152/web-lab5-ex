import { useState, useCallback } from 'react';
import { useRealtimeRoom } from '../hooks/useRealtimeRoom.js';

export default function RealtimeRoomPanel({ roomId }) {
  const [messages, setMessages] = useState([]);
  const [logs, setLogs] = useState([]);

  const handleIncomingMessage = useCallback(
    (data) => {
      setMessages((prev) => [
        ...prev,
        {
          ...data,
          receivedAt: new Date().toLocaleTimeString(),
        },
      ]);
    },
    [],
  );

  const onLifecycleLog = useCallback(
    (entry) => {
      setLogs((prev) => [entry, ...prev].slice(0, 200));
    },
    [],
  );

  // Leak-free: hook subscribes to `room-${roomId}` and fully tears down
  // (unbind_all → unsubscribe → disconnect) on unmount or room change.
  useRealtimeRoom(roomId, handleIncomingMessage, onLifecycleLog);

  const handleSendPreview = useCallback(() => {
    const demo = {
      user: 'Demo Local',
      text: `Simulated local message in ${roomId} at ${new Date().toLocaleTimeString()}`,
      time: new Date().toLocaleTimeString(),
      local: true,
    };
    setMessages((prev) => [...prev, demo]);
  }, [roomId]);

  return (
    <section className="chat-panel">
      <div className="chat-header">
        <h2>Room • <span className="room-tag">{`room-${roomId}`}</span></h2>
      </div>

      <div className="message-list" aria-live="polite">
        {messages.length === 0 ? (
          <p style={{ color: '#94a3b8', fontSize: '0.82rem', textAlign: 'center', marginTop: '1.5rem' }}>
            No messages yet. Switch rooms or send a preview message.
          </p>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message-item ${msg.local ? 'is-own' : ''}`}>
              <div className="message-avatar">
                {msg.local ? 'L' : (msg.user?.charAt(0) || '?').toUpperCase()}
              </div>
              <div className="message-body">
                <div className="message-meta">
                  <span className="message-author">{msg.user || 'Unknown'}</span>
                  <span>{msg.receivedAt || msg.time}</span>
                </div>
                <div className="message-text">{msg.text || ''}</div>
              </div>
            </div>
          ))
        )}
      </div>

      <div
        className="chat-header"
        style={{
          borderTop: '1px solid var(--border)',
          borderBottom: 'none',
          justifyContent: 'flex-end',
          padding: '0.6rem 1rem',
        }}
      >
        <button
          type="button"
          className="btn"
          onClick={handleSendPreview}
          aria-label="Send simulated local message preview"
        >
          Simulate Local Message
        </button>
      </div>
    </section>
  );
}
