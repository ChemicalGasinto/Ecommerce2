// Filled from the backend at startup (see main.jsx)
export const ACTIVITY_TYPE_META = {};
export const RANGE_OPTIONS = [];
export const adminActivityLog = [];
export const adminCategories = [];
export const adminNotifications = [];
export const adminProducts = [];
export const adminReviews = [];
export const bestPerformingProducts = [];
export const customerActivityFeed = [];
export const customers = [];
export const getCustomerById = (id) => customers.find((c) => c.id === id);
export const getOrderById = (id) => orders.find((o) => o.id === id);
export const getOrdersByCustomer = (id) => orders.filter((o) => o.customerId === id);
export const lowStockProducts = [];
export const mostVisitedProducts = [];
export const newestProducts = [];
export const orderStatusBreakdown = [];
export const orders = [];
export const salesSeriesByRange = {};
export const searchAnalytics = {};
export const siteActivityEvents = [];
export const specRequests = [];
export const websitePerformance = {};

export function hydrate(d = {}) {
  Object.assign(ACTIVITY_TYPE_META, d.ACTIVITY_TYPE_META);
  RANGE_OPTIONS.splice(0, RANGE_OPTIONS.length, ...(d.RANGE_OPTIONS ?? []));
  adminActivityLog.splice(0, adminActivityLog.length, ...(d.adminActivityLog ?? []));
  adminCategories.splice(0, adminCategories.length, ...(d.adminCategories ?? []));
  adminNotifications.splice(0, adminNotifications.length, ...(d.adminNotifications ?? []));
  adminProducts.splice(0, adminProducts.length, ...(d.adminProducts ?? []));
  adminReviews.splice(0, adminReviews.length, ...(d.adminReviews ?? []));
  bestPerformingProducts.splice(0, bestPerformingProducts.length, ...(d.bestPerformingProducts ?? []));
  customerActivityFeed.splice(0, customerActivityFeed.length, ...(d.customerActivityFeed ?? []));
  customers.splice(0, customers.length, ...(d.customers ?? []));
  lowStockProducts.splice(0, lowStockProducts.length, ...(d.lowStockProducts ?? []));
  mostVisitedProducts.splice(0, mostVisitedProducts.length, ...(d.mostVisitedProducts ?? []));
  newestProducts.splice(0, newestProducts.length, ...(d.newestProducts ?? []));
  orderStatusBreakdown.splice(0, orderStatusBreakdown.length, ...(d.orderStatusBreakdown ?? []));
  orders.splice(0, orders.length, ...(d.orders ?? []));
  Object.assign(salesSeriesByRange, d.salesSeriesByRange);
  Object.assign(searchAnalytics, d.searchAnalytics);
  siteActivityEvents.splice(0, siteActivityEvents.length, ...(d.siteActivityEvents ?? []));
  specRequests.splice(0, specRequests.length, ...(d.specRequests ?? []));
  Object.assign(websitePerformance, d.websitePerformance);
}
