import Message from '../models/Message.js';
import pusher from '../config/pusher.js';

export function startMessageChangeStream() {
  const messageStream = Message.watch([
    { $match: { operationType: 'insert' } },
  ]);

  messageStream.on('change', async (change) => {
    try {
      const doc = change.fullDocument;
      await pusher.trigger(`room-${doc.roomId}`, 'chat-message', {
        _id: doc._id.toString(),
        text: doc.text,
        senderName: doc.senderName,
        role: doc.role,
        createdAt: doc.createdAt,
      });
      console.log(`[ChangeStream] Broadcasted message ${doc._id} to room-${doc.roomId}`);
    } catch (err) {
      console.error('[ChangeStream] Broadcast error:', err.message);
    }
  });

  messageStream.on('error', (err) => {
    console.error(
      '[ChangeStream] Stream warning (requires MongoDB Replica Set / Atlas):',
      err.message,
    );
  });

  return messageStream;
}
