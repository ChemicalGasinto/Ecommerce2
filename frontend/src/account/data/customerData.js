// Filled from the backend at startup (see main.jsx)
import { products } from '../../data/products';
const byId = (id) => products.find((p) => p.id === id);
export const ORDER_STAGES = [];
export const RANGE_OPTIONS = [];
export const allOrders = [];
export let averageOrderValue = 0;
export let currentMonthSpending = 0;
export const currentOrders = [];
export const customerReviews = [];
export const getOrderById = (id) => {
  const order = allOrders.find((o) => o.id === id);
  return order ? getOrderWithProduct(order) : null;
};
export const getOrderWithProduct = (order) => ({ ...order, product: byId(order.productId) });
export const getSpecRequestWithProduct = (req) => ({ ...req, product: byId(req.productId) });
export const initialNotifications = [];
export const orderActivityByRange = {};
export const orderHistory = [];
export const orderStats = {};
export let previousMonthSpending = 0;
export const savedAddresses = [];
export const savedPaymentMethods = [];
export const specRequests = [];
export const spendingSeries = {};
export let totalSpent = 0;

export function hydrate(d = {}) {
  ORDER_STAGES.splice(0, ORDER_STAGES.length, ...(d.ORDER_STAGES ?? []));
  RANGE_OPTIONS.splice(0, RANGE_OPTIONS.length, ...(d.RANGE_OPTIONS ?? []));
  allOrders.splice(0, allOrders.length, ...(d.allOrders ?? []));
  averageOrderValue = d.averageOrderValue ?? 0;
  currentMonthSpending = d.currentMonthSpending ?? 0;
  currentOrders.splice(0, currentOrders.length, ...(d.currentOrders ?? []));
  customerReviews.splice(0, customerReviews.length, ...(d.customerReviews ?? []));
  initialNotifications.splice(0, initialNotifications.length, ...(d.initialNotifications ?? []));
  Object.assign(orderActivityByRange, d.orderActivityByRange);
  orderHistory.splice(0, orderHistory.length, ...(d.orderHistory ?? []));
  Object.assign(orderStats, d.orderStats);
  previousMonthSpending = d.previousMonthSpending ?? 0;
  savedAddresses.splice(0, savedAddresses.length, ...(d.savedAddresses ?? []));
  savedPaymentMethods.splice(0, savedPaymentMethods.length, ...(d.savedPaymentMethods ?? []));
  specRequests.splice(0, specRequests.length, ...(d.specRequests ?? []));
  Object.assign(spendingSeries, d.spendingSeries);
  totalSpent = d.totalSpent ?? 0;
}
