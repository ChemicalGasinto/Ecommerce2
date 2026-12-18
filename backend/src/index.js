import express from 'express';
import helmet from 'helmet';
import { readUser } from './auth.js';
import auth from './routes/auth.js';
import catalog from './routes/catalog.js';
import orders from './routes/orders.js';
import data from './routes/data.js';

const app = express();
app.use(helmet());
app.use(express.json({ limit: '100kb' }));
app.use('/api/auth', auth);
app.use('/api', readUser);
app.use('/api', catalog);
app.use('/api', data);
app.use('/api/orders', orders);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.status < 500 ? 'Bad request.' : 'Server error.' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
