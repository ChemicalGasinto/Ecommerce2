import { Router } from 'express';
import { db, all } from '../db.js';
import * as reviews from '../seed/reviews.js';
import * as admin from '../seed/adminData.js';
import * as account from '../seed/customerData.js';

const router = Router();
const orderId = (o) => `ORD-${60000 + o.id}`;
const day = (o) => o.created.slice(0, 10);

function adminData() {
  const real = db.prepare('SELECT * FROM orders ORDER BY id DESC').all().map((o) => ({
    id: orderId(o), customer: JSON.parse(o.shipping).fullName, customerId: String(o.userId ?? 'guest'),
    products: JSON.parse(o.items).map((i) => i.name), value: o.total, paymentStatus: 'Pending',
    status: o.status, date: day(o), delivery: 'Preparing',
  }));
  const extras = new Map(admin.adminProducts.map((p) => [p.id, p]));
  return {
    ...admin,
    orders: [...real, ...admin.orders],
    adminProducts: all('products').map((p) => ({ status: 'Active', ...extras.get(p.id), ...p })),
    adminCategories: all('categories'),
  };
}

// Signed-in customers see their own orders, never the sample customer's
function accountData(userId) {
  const orders = db.prepare('SELECT * FROM orders WHERE userId = ? ORDER BY id DESC').all(userId).map((o) => {
    const [first] = JSON.parse(o.items);
    return {
      id: orderId(o), productId: first.id, quantity: first.quantity, date: day(o), status: o.status,
      stageIndex: Math.max(0, account.ORDER_STAGES.indexOf(o.status)), paymentStatus: 'Pending',
      estimatedDelivery: 'To be confirmed', subtotal: o.total, deliveryFee: 0, discount: 0, total: o.total,
    };
  });
  const done = (s) => ['Delivered', 'Cancelled'].includes(s);
  const spent = orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0);
  return {
    ORDER_STAGES: account.ORDER_STAGES,
    RANGE_OPTIONS: account.RANGE_OPTIONS,
    orderActivityByRange: account.orderActivityByRange,
    spendingSeries: account.spendingSeries,
    allOrders: orders,
    currentOrders: orders.filter((o) => !done(o.status)),
    orderHistory: orders.filter((o) => done(o.status)),
    orderStats: {
      totalOrders: orders.length,
      pendingOrders: orders.filter((o) => !done(o.status)).length,
      completedOrders: orders.filter((o) => o.status === 'Delivered').length,
      cancelledOrders: orders.filter((o) => o.status === 'Cancelled').length,
      ordersThisMonth: orders.filter((o) => o.date.slice(0, 7) === new Date().toISOString().slice(0, 7)).length,
      ordersThisYear: orders.filter((o) => o.date.slice(0, 4) === String(new Date().getFullYear())).length,
    },
    totalSpent: spent,
    averageOrderValue: orders.length ? Math.round(spent / orders.length) : 0,
  };
}

router.get('/bootstrap', (req, res) => res.json({
  products: { products: all('products'), categories: all('categories') },
  reviews: { ...reviews },
  adminData: req.user?.role === 'admin' ? adminData() : {},
  customerData: req.user?.role === 'customer' ? accountData(req.user.id) : {},
}));

export default router;
