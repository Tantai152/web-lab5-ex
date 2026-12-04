import { useEffect, useRef } from 'react';
import Pusher from 'pusher-js';

export function useRealtimeRoom(roomId, onMessage, onLifecycleLog) {
  const onMessageRef = useRef(onMessage);
  const onLifecycleLogRef = useRef(onLifecycleLog);

  // Keep refs latest without adding them to the effect dependency array,
  // so the socket lifecycle only restarts when roomId actually changes.
  onMessageRef.current = onMessage;
  onLifecycleLogRef.current = onLifecycleLog;

  useEffect(() => {
    if (!roomId) {
      return;
    }

    const key = import.meta.env.VITE_PUSHER_KEY;
    const cluster = import.meta.env.VITE_PUSHER_CLUSTER || 'ap1';

    const log = (event, detail) => {
      const entry = { time: new Date().toLocaleTimeString(), event, detail };
      console.log(`[pusher] ${event}`, entry.detail ?? '');
      onLifecycleLogRef.current?.(entry);
    };

    const client = new Pusher(key, { cluster });
    const channel = client.subscribe(`room-${roomId}`);

    channel.bind('chat-message', (data) => {
      onMessageRef.current?.(data);
    });

    log('SUBSCRIBE', `room-${roomId}`);

    return () => {
      log('CLEANUP', 'channel.unbind_all() -> client.unsubscribe() -> client.disconnect()');
      channel.unbind_all();
      client.unsubscribe(`room-${roomId}`);
      client.disconnect();
      log('DISCONNECT', `room-${roomId}`);
    };
  }, [roomId]);
}
