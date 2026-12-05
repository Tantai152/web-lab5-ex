import mongoose from 'mongoose';

export async function connectDB(uri) {
  await mongoose.connect(uri);
  console.log(`[db] Mongoose connected: ${mongoose.connection.host}`);
}
