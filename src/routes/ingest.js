import { Router } from 'express';
import Signal from '../models/Signal.js';
import Subscription from '../models/Subscription.js';
import Delivery from '../models/Delivery.js';
import { matches } from '../matching.js';

export default function ingestRoutesFactory(io) {
  const router = Router();
  const KEY = process.env.INGEST_KEY;

  router.post('/signal', async (req, res) => {
    if ((req.headers['x-ingest-key'] || '') !== KEY)
      return res.status(401).json({ ok:false, error:'unauthorized' });

    const payload = req.body || {};
    const sig = await Signal.create({
      ...payload,
      parsedAt: new Date(),
    });

    const subs = await Subscription.find({ enabled: true }).lean();
    const deliveries = [];
    for (const sub of subs) {
      if (matches(sig, sub.filters || {})) {
        deliveries.push({
          signalId: sig._id,
          subscriberId: sub.subscriberId,
          subscriptionId: sub._id,
          status: 'queued',
          channel: 'realtime'
        });
        io.to(`subscriber:${sub.subscriberId}`).emit('signal:new', {
          id: sig._id.toString(),
          ...sig.toObject()
        });
      }
    }
    if (deliveries.length) await Delivery.insertMany(deliveries);

    res.json({ ok:true, id: sig._id, matched: deliveries.length });
  });

  return router;
}
