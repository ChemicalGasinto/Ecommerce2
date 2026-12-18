import { Router } from 'express';
import { db } from '../db.js';
import { requireUser, requireAdmin } from '../auth.js';

const router = Router();
const METHODS = ['momo', 'card', 'bank', 'cod'];
const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const format = (o) => ({ ...o, id: `ORD-${60000 + o.id}`, items: JSON.parse(o.items), shipping: JSON.parse(o.shipping) });

// Guests can check out. Prices always come from the database, never the browser.
router.post('/', (req, res) => {
  const { items, shipping, method } = req.body;
  const missing = ['fullName', 'phone', 'address', 'city'].some((k) => !String(shipping?.[k] ?? '').trim());
  if (!Array.isArray(items) || !items.length || missing || !METHODS.includes(method))
    return res.status(400).json({ error: 'Order is incomplete.' });

  db.exec('BEGIN');
  try {
    let subtotal = 0;
    const lines = items.map(({ id, quantity }) => {
      const row = db.prepare('SELECT data FROM products WHERE id = ?').get(String(id));
      const p = row && JSON.parse(row.data);
      if (!p || !Number.isInteger(quantity) || quantity < 1 || quantity > p.stock)
        throw new Error(p ? `Not enough stock for ${p.name}.` : 'A product in your cart is no longer available.');
      p.stock -= quantity;
      p.sold += quantity;
      db.prepare('UPDATE products SET data = ? WHERE id = ?').run(JSON.stringify(p), p.id);
      subtotal += p.price * quantity;
      return { id: p.id, name: p.name, price: p.price, quantity };
    });
    const total = Math.round((subtotal + (subtotal > 50 ? 0 : 6.99)) * 100) / 100;
    const { lastInsertRowid } = db
      .prepare('INSERT INTO orders (userId, items, shipping, method, total) VALUES (?, ?, ?, ?, ?)')
      .run(req.user?.id ?? null, JSON.stringify(lines), JSON.stringify(shipping), method, total);
    db.exec('COMMIT');
    res.status(201).json({ id: `ORD-${60000 + Number(lastInsertRowid)}`, total, method });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(409).json({ error: err.message });
  }
});

router.get('/mine', requireUser, (req, res) =>
  res.json(db.prepare('SELECT * FROM orders WHERE userId = ? ORDER BY id DESC').all(req.user.id).map(format)));

router.get('/', requireAdmin, (req, res) =>
  res.json(db.prepare('SELECT * FROM orders ORDER BY id DESC').all().map(format)));

router.patch('/:id', requireAdmin, (req, res) => {
  if (!STATUSES.includes(req.body.status)) return res.status(400).json({ error: 'Unknown status.' });
  const { changes } = db.prepare('UPDATE orders SET status = ? WHERE id = ?')
    .run(req.body.status, Number(req.params.id.replace('ORD-', '')) - 60000);
  res.status(changes ? 204 : 404).end();
});

export default router;
