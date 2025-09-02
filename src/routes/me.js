import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import Delivery from '../models/Delivery.js';
import Signal from '../models/Signal.js';
import Subscription from '../models/Subscription.js';

const router = Router();
router.use(auth);

// أرشيف آخر التوصيات التي وُزّعت للمستخدم
router.get('/signals', async (req, res) => {
  const limit = Number(req.query.limit || 50);
  const dels = await Delivery.find({ subscriberId: req.user.id })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  const ids = dels.map((d) => d.signalId);
  const sigs = await Signal.find({ _id: { $in: ids } }).lean();
  const byId = Object.fromEntries(sigs.map((s) => [s._id.toString(), s]));
  const items = dels.map((d) => ({
    delivery: d,
    signal: byId[d.signalId.toString()],
  }));
  res.json({ ok: true, items });
});

// إنشاء/تعديل اشتراك
router.post('/subscriptions', async (req, res) => {
  const doc = await Subscription.create({
    subscriberId: req.user.id,
    ...req.body,
    enabled: true,
  });
  res.json({ ok: true, subscription: doc });
});

router.get('/subscriptions', async (req, res) => {
  const list = await Subscription.find({ subscriberId: req.user.id }).lean();
  res.json({ ok: true, list });
});

router.put('/subscriptions/:id', async (req, res) => {
  await Subscription.updateOne(
    { _id: req.params.id, subscriberId: req.user.id },
    { $set: req.body }
  );
  res.json({ ok: true });
});

// تأكيد مشاهدة
router.post('/ack', async (req, res) => {
  const { deliveryId } = req.body || {};
  await Delivery.updateOne(
    { _id: deliveryId, subscriberId: req.user.id },
    { $set: { status: 'seen', updatedAt: new Date() } }
  );
  res.json({ ok: true });
});

export default router;
