import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import connectDB from './config/db.js';
import startMessageChangeStream from './streams/changeStream.js';
import messagesRouter from './routes/messages.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(messagesRouter);

app.use((err, req, res, next) => {
  console.error('[error]', err.message);
  res.status(err.statusCode || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

connectDB(process.env.MONGODB_URI).then(() => {
  startMessageChangeStream();
  app.listen(PORT, () => {
    console.log(`[server] Express 5 running on http://localhost:${PORT}`);
  });
});
