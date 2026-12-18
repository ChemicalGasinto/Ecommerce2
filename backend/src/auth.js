import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;
if (!secret) throw new Error('JWT_SECRET is missing. Copy .env.example to .env');

export const sign = (user) => jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '7d' });

// Attaches req.user when a valid token is sent; guests pass through
export function readUser(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token) {
    try { req.user = jwt.verify(token, secret); }
    catch { return res.status(401).json({ error: 'Session expired. Log in again.' }); }
  }
  next();
}

export const requireUser = (req, res, next) =>
  req.user ? next() : res.status(401).json({ error: 'Log in first.' });

export const requireAdmin = (req, res, next) =>
  req.user?.role === 'admin' ? next() : res.status(403).json({ error: 'Admins only.' });
