import mongoose from 'mongoose';
const SubscrSchema = new mongoose.Schema({
  subscriberId: { type: mongoose.Types.ObjectId, ref: 'Subscriber', index: true },
  name: String,
  filters: {
    symbols: [String],
    minConfidence: Number,
    sources: [String],
    tags: [String],
    priceBetween: [Number]
  },
  delivery: {
    realtime: { type: Boolean, default: true }
  },
  limits: {
    maxPerDay: { type: Number, default: 500 }
  },
  enabled: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
SubscrSchema.index({ subscriberId: 1, enabled: 1 });
export default mongoose.model('Subscription', SubscrSchema);
