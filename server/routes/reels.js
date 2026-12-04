import { Router } from 'express';
import mongoose from 'mongoose';
import Reel from '../models/Reel.js';

const router = Router();

const SEED_REELS = [
  {
    title: 'Deep-sea coral reef at dawn',
    author: '@marinestudios',
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    endorsements: 0,
  },
  {
    title: 'Sintel forest chase sequence',
    author: '@wildlifemotion',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    endorsements: 0,
  },
];

router.get('/api/v2/reels', async (req, res, next) => {
  try {
    let reels = await Reel.find().sort({ createdAt: -1 });
    if (reels.length === 0) {
      reels = await Reel.create(SEED_REELS);
    }
    return res.status(200).json(reels);
  } catch (err) {
    next(err);
  }
});

router.patch('/api/v2/reels/:id/endorse', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid Reel ID format' });
    }
    const updated = await Reel.findByIdAndUpdate(
      req.params.id,
      { $inc: { endorsements: 1 } },
      { new: true, runValidators: true },
    );
    if (!updated) {
      return res.status(404).json({ error: 'Reel not found' });
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

export default router;
