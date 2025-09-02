import { Router } from 'express';
import Subscriber from '../models/Subscriber.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { signJWT } from '../utils/jwt.js';

const router = Router();

router.post('/register', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ ok:false, error:'missing_fields' });
  const exists = await Subscriber.findOne({ email });
  if (exists) return res.status(409).json({ ok:false, error:'email_exists' });
  const passwordHash = await hashPassword(password);
  const sub = await Subscriber.create({ email, passwordHash });
  const token = signJWT(sub._id.toString());
  res.json({ ok:true, token });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const sub = await Subscriber.findOne({ email });
  if (!sub) return res.status(401).json({ ok:false, error:'invalid_credentials' });
  const ok = await comparePassword(password, sub.passwordHash);
  if (!ok) return res.status(401).json({ ok:false, error:'invalid_credentials' });
  const token = signJWT(sub._id.toString());
  res.json({ ok:true, token });
});

export default router;
