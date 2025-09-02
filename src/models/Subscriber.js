import mongoose from 'mongoose';
const SubscriberSchema = new mongoose.Schema({
  email: { type: String, unique: true, sparse: true },
  passwordHash: String,
  plan: { type: String, default: 'free' },
  status: { type: String, default: 'active' },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model('Subscriber', SubscriberSchema);
