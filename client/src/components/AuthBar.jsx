import { useState, useEffect, useCallback } from 'react';
import {
  subscribeAuth,
  loginWithGoogle,
  logoutUser,
  hasValidConfig,
} from '../config/firebase.js';

export default function AuthBar() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeAuth((user) => {
      setUser(user);
      setLoading(false);
    });
    return () => {
      if (typeof unsub === 'function') {
        unsub();
      }
    };
  }, []);

  const handleLogin = useCallback(async () => {
    try {
      await loginWithGoogle();
    } catch (err) {
      // Demo User fallback when Firebase credentials are not configured.
      setUser({
        displayName: 'Demo User',
        email: 'demo@local.dev',
        photoURL: null,
        demo: true,
      });
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await logoutUser();
    } catch (err) {
      setUser(null);
    }
  }, []);

  if (loading) {
    return (
      <div className="auth-bar">
        <span className="btn" disabled style={{ opacity: 0.6, cursor: 'default' }}>
          Authenticating…
        </span>
        {!hasValidConfig && (
          <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
            Firebase not configured — demo mode
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="auth-bar">
      {user ? (
        <>
          <span className="room-chip is-active" aria-label={user.email || user.displayName}>
            {user.displayName || user.email}
          </span>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleLogout}
            aria-label="Sign Out"
          >
            Sign Out
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            className="btn"
            onClick={handleLogin}
            aria-label="Sign in with Google"
          >
            Sign in with Google
          </button>
          {!hasValidConfig && (
            <span style={{ fontSize: '0.72rem', color: '#fbbf24' }}>
              (Demo User fallback)
            </span>
          )}
        </>
      )}
    </div>
  );
}
