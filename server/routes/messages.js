import { Router } from 'express';
import Message from '../models/Message.js';
import { verifyFirebaseToken } from '../middleware/verifyFirebaseToken.js';

const router = Router();

router.get('/api/v2/rooms/:roomId/messages', async (req, res, next) => {
  try {
    const { roomId } = req.params;
    const messages = await Message.find({ roomId })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    res.json(messages.reverse());
  } catch (err) {
    next(err);
  }
});

router.post('/api/v2/messages', verifyFirebaseToken, async (req, res, next) => {
  try {
    const { roomId, text } = req.body;

    if (!roomId || !text) {
      return res.status(400).json({ error: 'roomId and text are required' });
    }

    const message = await Message.create({
      roomId,
      senderUid: req.user.uid,
      senderName: req.user.name,
      role: req.user.role,
      text,
    });

    res.status(201).json(message);
  } catch (err) {
    next(err);
  }
});

export default router;
