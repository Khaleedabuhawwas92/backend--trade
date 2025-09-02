import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  try {
    await mongoose.connect(uri, { autoIndex: true });
    console.log('[DB] connected to', uri);
  } catch (err) {
    console.error('[DB] connection error:', err);
    process.exit(1);
  }
}
