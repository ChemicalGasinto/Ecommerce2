// Mock data for the signed-in customer's account area. Every export mirrors
// the shape a real backend/API would return, so the UI layer can be pointed
// at live endpoints later without changes to the components that consume it.

import { products } from './products.js';

const byId = (id) => products.find((p) => p.id === id);

// Builds a full order record (subtotal/delivery/discount/total) from a
// product + quantity so every figure shown across the dashboard, order
// list, and order detail page always adds up.
const buildOrder = (fields) => {
  const product = byId(fields.productId);
  const subtotal = Math.round(product.price * fields.quantity * 100) / 100;
  const deliveryFee = fields.deliveryFee ?? (subtotal >= 700 ? 0 : 39);
  const discount = fields.discount ?? 0;
  const total = Math.round((subtotal + deliveryFee - discount) * 100) / 100;
  return { ...fields, subtotal, deliveryFee, discount, total };
};

// ---------------------------------------------------------------------------
// Order lifecycle
// ---------------------------------------------------------------------------

export const ORDER_STAGES = ['Order Placed', 'Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

// Active orders currently moving through the fulfillment pipeline.
export const currentOrders = [
  buildOrder({ id: 'ORD-58244', productId: 'p-004', quantity: 1, date: '2026-08-10', estimatedDelivery: 'Aug 19, 2026', status: 'Shipped', stageIndex: 3, paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58301', productId: 'p-007', quantity: 2, date: '2026-08-15', estimatedDelivery: 'Aug 20, 2026', status: 'Processing', stageIndex: 2, paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58317', productId: 'p-017', quantity: 1, date: '2026-08-17', estimatedDelivery: 'Aug 22, 2026', status: 'Confirmed', stageIndex: 1, paymentStatus: 'Paid' }),
];

// Full order history, most recent first — includes completed and cancelled orders.
export const orderHistory = [
  buildOrder({ id: 'ORD-58318', productId: 'p-006', quantity: 1, date: '2026-07-18', status: 'Delivered', paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58306', productId: 'p-002', quantity: 1, date: '2026-07-30', status: 'Delivered', paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58279', productId: 'p-010', quantity: 1, date: '2026-08-05', status: 'Cancelled', paymentStatus: 'Refunded' }),
  buildOrder({ id: 'ORD-58231', productId: 'p-001', quantity: 1, discount: 100, date: '2026-08-01', status: 'Delivered', paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58180', productId: 'p-009', quantity: 1, date: '2026-06-22', status: 'Delivered', paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58122', productId: 'p-005', quantity: 2, date: '2026-06-04', status: 'Delivered', paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58067', productId: 'p-014', quantity: 1, date: '2026-05-19', status: 'Delivered', paymentStatus: 'Paid' }),
  buildOrder({ id: 'ORD-58012', productId: 'p-008', quantity: 1, discount: 30, date: '2026-04-30', status: 'Cancelled', paymentStatus: 'Refunded' }),
];

export const allOrders = [...currentOrders, ...orderHistory];

export const getOrderWithProduct = (order) => ({ ...order, product: byId(order.productId) });

export const getOrderById = (id) => {
  const order = allOrders.find((o) => o.id === id);
  return order ? getOrderWithProduct(order) : null;
};

// ---------------------------------------------------------------------------
// Order + spending analytics
// ---------------------------------------------------------------------------

export const orderStats = {
  totalOrders: allOrders.length,
  pendingOrders: currentOrders.length,
  completedOrders: allOrders.filter((o) => o.status === 'Delivered').length,
  cancelledOrders: allOrders.filter((o) => o.status === 'Cancelled').length,
  ordersThisMonth: allOrders.filter((o) => o.date >= '2026-08-01').length,
  ordersThisYear: allOrders.filter((o) => o.date >= '2026-01-01').length,
};

const nonCancelled = allOrders.filter((o) => o.status !== 'Cancelled');
export const totalSpent = nonCancelled.reduce((sum, o) => sum + o.total, 0);
export const averageOrderValue = Math.round(totalSpent / nonCancelled.length);

export const currentMonthSpending = allOrders
  .filter((o) => o.date >= '2026-08-01' && o.status !== 'Cancelled')
  .reduce((sum, o) => sum + o.total, 0);

export const previousMonthSpending = allOrders
  .filter((o) => o.date >= '2026-07-01' && o.date < '2026-08-01' && o.status !== 'Cancelled')
  .reduce((sum, o) => sum + o.total, 0);

const ORDER_ACTIVITY_7D = [
  { label: 'Wed', orders: 0 }, { label: 'Thu', orders: 1 }, { label: 'Fri', orders: 0 },
  { label: 'Sat', orders: 1 }, { label: 'Sun', orders: 0 }, { label: 'Mon', orders: 0 }, { label: 'Tue', orders: 1 },
];
const ORDER_ACTIVITY_30D = Array.from({ length: 30 }, (_, i) => ({
  label: `${i + 1}`,
  orders: [5, 10, 15, 17].includes(i + 1) ? 1 : i + 1 === 1 ? 1 : 0,
}));
const ORDER_ACTIVITY_6M = [
  { label: 'Mar', orders: 0 }, { label: 'Apr', orders: 1 }, { label: 'May', orders: 1 },
  { label: 'Jun', orders: 2 }, { label: 'Jul', orders: 2 }, { label: 'Aug', orders: 5 },
];
const ORDER_ACTIVITY_1Y = [
  { label: 'Sep', orders: 0 }, { label: 'Oct', orders: 0 }, { label: 'Nov', orders: 0 },
  { label: 'Dec', orders: 0 }, { label: 'Jan', orders: 0 }, { label: 'Feb', orders: 0 },
  { label: 'Mar', orders: 0 }, { label: 'Apr', orders: 1 }, { label: 'May', orders: 1 },
  { label: 'Jun', orders: 2 }, { label: 'Jul', orders: 2 }, { label: 'Aug', orders: 5 },
];

export const orderActivityByRange = {
  '7d': ORDER_ACTIVITY_7D,
  '30d': ORDER_ACTIVITY_30D,
  '6m': ORDER_ACTIVITY_6M,
  '1y': ORDER_ACTIVITY_1Y,
};

const SPENDING_6M = [
  { label: 'Mar', spending: 0 }, { label: 'Apr', spending: 638 }, { label: 'May', spending: 588 },
  { label: 'Jun', spending: 1035 }, { label: 'Jul', spending: 1327 }, { label: 'Aug', spending: 3063 },
];
export const spendingSeries = {
  '7d': [
    { label: 'Wed', spending: 0 }, { label: 'Thu', spending: 899 }, { label: 'Fri', spending: 0 },
    { label: 'Sat', spending: 477 }, { label: 'Sun', spending: 0 }, { label: 'Mon', spending: 0 }, { label: 'Tue', spending: 538 },
  ],
  '30d': SPENDING_6M.slice(-2),
  '6m': SPENDING_6M,
  '1y': SPENDING_6M,
};

export const RANGE_OPTIONS = [
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '6m', label: '6 Months' },
  { value: '1y', label: '1 Year' },
];

// ---------------------------------------------------------------------------
// Specification requests
// ---------------------------------------------------------------------------

export const specRequests = [
  { id: 'SPEC-401', productId: 'p-001', request: 'Custom fabric swatch in sage green, and confirmation of arm width.', date: '2026-08-15', status: 'Pending' },
  { id: 'SPEC-397', productId: 'p-004', request: 'Asking if a 96" extended length is available for 8-person seating.', date: '2026-08-09', status: 'Under Review' },
  { id: 'SPEC-388', productId: 'p-009', request: 'Requesting maximum user weight and seat depth adjustment range.', date: '2026-07-28', status: 'Responded' },
  { id: 'SPEC-372', productId: 'p-018', request: 'Wants confirmation on UV-resistance rating for cushion fabric.', date: '2026-07-05', status: 'Completed' },
];

export const getSpecRequestWithProduct = (req) => ({ ...req, product: byId(req.productId) });

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

export const initialNotifications = [
  { id: 'CNOTE-1', type: 'shipped', title: 'Your order has shipped', message: 'ORD-58244 is on its way — estimated delivery Aug 19.', time: '2026-08-17T16:52:00', read: false },
  { id: 'CNOTE-2', type: 'spec_responded', title: 'Specification request answered', message: 'We responded to your request on Holloway Ergonomic Office Chair.', time: '2026-08-16T11:20:00', read: false },
  { id: 'CNOTE-3', type: 'price_drop', title: 'Price dropped on a wishlist item', message: 'A product on your wishlist just dropped in price.', time: '2026-08-15T09:05:00', read: false },
  { id: 'CNOTE-4', type: 'delivered', title: 'Order delivered', message: 'ORD-58231 was delivered. We hope you love it!', time: '2026-08-06T14:30:00', read: true },
  { id: 'CNOTE-5', type: 'promotion', title: 'New promotion', message: 'Take 15% off outdoor furniture through the end of the month.', time: '2026-08-03T08:00:00', read: true },
];

// ---------------------------------------------------------------------------
// Reviews, addresses, payment methods
// ---------------------------------------------------------------------------

export const customerReviews = [
  { id: 'REV-901', productId: 'p-001', rating: 5, review: "The most comfortable sofa we've owned. Held up beautifully through a full year.", date: '2026-08-10' },
  { id: 'REV-880', productId: 'p-009', rating: 4, review: 'Great value, assembly took about an hour but instructions were clear.', date: '2026-06-25' },
];

export const savedAddresses = [
  { id: 'ADDR-1', label: 'Home', line1: '482 Larkspur Avenue', line2: 'Apt 3B', city: 'San Francisco', state: 'CA', zip: '94110', country: 'United States', isDefault: true },
  { id: 'ADDR-2', label: 'Office', line1: '900 Market Street', line2: 'Suite 210', city: 'San Francisco', state: 'CA', zip: '94103', country: 'United States', isDefault: false },
];

export const savedPaymentMethods = [
  { id: 'PM-1', brand: 'Visa', last4: '4242', expiry: '09/28', isDefault: true },
  { id: 'PM-2', brand: 'Mastercard', last4: '8831', expiry: '02/27', isDefault: false },
];
