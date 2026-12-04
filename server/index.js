import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import connectDB from './config/db.js';
import reelsRouter from './routes/reels.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(reelsRouter);
app.use(errorHandler);

connectDB(process.env.MONGODB_URI).then(() => {
  app.listen(PORT, () => {
    console.log(`[server] Express 5 running on http://localhost:${PORT}`);
  });
});
