import { Router } from 'express';
import { db, all } from '../db.js';
import { requireAdmin } from '../auth.js';

const router = Router();

router.get('/catalog', (req, res) => res.json({ products: all('products'), categories: all('categories') }));

router.put('/products/:id', requireAdmin, (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || !(price > 0) || !Number.isInteger(stock) || stock < 0)
    return res.status(400).json({ error: 'name, a positive price and a whole-number stock are required.' });
  const product = { tags: [], rating: 0, reviews: 0, sold: 0, ...req.body, id: req.params.id };
  db.prepare('INSERT INTO products VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data')
    .run(product.id, JSON.stringify(product));
  res.json(product);
});

router.delete('/products/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  res.status(204).end();
});

export default router;
