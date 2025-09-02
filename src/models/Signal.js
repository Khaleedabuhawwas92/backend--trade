import mongoose from 'mongoose';
const SignalSchema = new mongoose.Schema({
  symbol: { type: String, index: true },
  entries: [Number],
  tps: [Number],
  sl: Number,
  source: String,
  confidence: Number,
  rawText: String,
  tags: [String],
  parsedAt: { type: Date, default: Date.now, index: true }
}, { timestamps: true });

SignalSchema.index({ symbol: 1, parsedAt: -1 });
export default mongoose.model('Signal', SignalSchema);
