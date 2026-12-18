import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { rateLimit } from 'express-rate-limit';
import { db } from '../db.js';
import { sign } from '../auth.js';

const router = Router();
router.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, message: { error: 'Too many attempts. Try again later.' } }));

const session = (u) => ({
  token: sign(u),
  user: { id: u.id, name: u.name, email: u.email, role: u.role, memberSince: u.created?.slice(0, 10) },
});
const findByEmail = (email) => db.prepare('SELECT * FROM users WHERE email = ?').get(email);
const clean = (v) => String(v ?? '').trim();

router.post('/register', async (req, res) => {
  const name = clean(req.body.name);
  const email = clean(req.body.email).toLowerCase();
  const password = String(req.body.password ?? '');
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8)
    return res.status(400).json({ error: 'Enter a name, valid email and password (8+ characters).' });
  const hash = await bcrypt.hash(password, 12);
  if (findByEmail(email)) return res.status(409).json({ error: 'That email is already registered.' });
  db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, hash);
  res.status(201).json(session(findByEmail(email)));
});

router.post('/login', async (req, res) => {
  const user = findByEmail(clean(req.body.email).toLowerCase());
  if (!user || !(await bcrypt.compare(String(req.body.password ?? ''), user.password)))
    return res.status(401).json({ error: 'Incorrect email or password.' });
  res.json(session(user));
});

export default router;
