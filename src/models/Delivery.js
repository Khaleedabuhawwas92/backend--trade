import mongoose from 'mongoose';
const DeliverySchema = new mongoose.Schema({
  signalId: { type: mongoose.Types.ObjectId, ref: 'Signal', index: true },
  subscriberId: {
    type: mongoose.Types.ObjectId,
    ref: 'Subscriber',
    index: true,
  },
  subscriptionId: {
    type: mongoose.Types.ObjectId,
    ref: 'Subscription',
    index: true,
  },
  status: {
    type: String,
    enum: ['queued', 'sent', 'seen', 'failed'],
    default: 'queued',
    index: true,
  },
  channel: { type: String, enum: ['realtime'], default: 'realtime' },
  error: String,
  createdAt: { type: Date, default: Date.now, index: true },
  updatedAt: { type: Date, default: Date.now },
});
DeliverySchema.index({ subscriberId: 1, createdAt: -1 });
export default mongoose.model('Delivery', DeliverySchema);
