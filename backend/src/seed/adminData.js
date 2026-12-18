// Central mock data for the admin dashboard. Every export here is shaped so
// it can be swapped for a real API/database call later without touching the
// UI layer — components consume these exports directly or via small
// selector functions below.

import { products as catalogProducts, categories as catalogCategories } from './products.js';

// ---------------------------------------------------------------------------
// Customers
// ---------------------------------------------------------------------------

export const customers = [
  { id: 'CUST-1001', name: 'Priya Nandakumar', email: 'priya.n@example.com', phone: '(415) 555-0142', dateJoined: '2025-11-02', totalOrders: 6, totalSpending: 4820.5, lastActivity: '2026-08-16T14:22:00', status: 'Active', address: { line1: '482 Larkspur Avenue', line2: 'Apt 3B', city: 'San Francisco', state: 'CA', zip: '94110', country: 'United States' } },
  { id: 'CUST-1002', name: 'Marcus Whitfield', email: 'marcus.w@example.com', phone: '(312) 555-0198', dateJoined: '2025-09-14', totalOrders: 3, totalSpending: 2140.0, lastActivity: '2026-08-17T09:03:00', status: 'Active', address: { line1: '1140 W Fulton Market', line2: 'Unit 6', city: 'Chicago', state: 'IL', zip: '60607', country: 'United States' } },
  { id: 'CUST-1003', name: 'Elena Bautista', email: 'elena.b@example.com', phone: '(646) 555-0110', dateJoined: '2026-01-22', totalOrders: 1, totalSpending: 749.0, lastActivity: '2026-08-10T18:41:00', status: 'Active', address: { line1: '225 E 63rd Street', line2: 'Apt 12F', city: 'New York', state: 'NY', zip: '10065', country: 'United States' } },
  { id: 'CUST-1004', name: 'Tobias Reinholt', email: 'tobias.r@example.com', phone: '(206) 555-0177', dateJoined: '2025-06-30', totalOrders: 9, totalSpending: 7360.25, lastActivity: '2026-08-17T11:15:00', status: 'Active', address: { line1: '3310 Fremont Ave N', line2: '', city: 'Seattle', state: 'WA', zip: '98103', country: 'United States' } },
  { id: 'CUST-1005', name: 'Amara Osei', email: 'amara.o@example.com', phone: '(720) 555-0133', dateJoined: '2026-03-11', totalOrders: 2, totalSpending: 1198.0, lastActivity: '2026-08-15T20:07:00', status: 'Active', address: { line1: '4025 Tennyson Street', line2: '', city: 'Denver', state: 'CO', zip: '80212', country: 'United States' } },
  { id: 'CUST-1006', name: 'Jonah Fischer', email: 'jonah.f@example.com', phone: '(512) 555-0166', dateJoined: '2025-12-19', totalOrders: 4, totalSpending: 3105.75, lastActivity: '2026-08-12T08:52:00', status: 'Suspended', address: { line1: '2100 S Lamar Blvd', line2: 'Bldg 4', city: 'Austin', state: 'TX', zip: '78704', country: 'United States' } },
  { id: 'CUST-1007', name: 'Yuki Tanaka', email: 'yuki.t@example.com', phone: '(917) 555-0121', dateJoined: '2026-05-04', totalOrders: 1, totalSpending: 389.0, lastActivity: '2026-08-17T16:30:00', status: 'Active', address: { line1: '88 Greenwich Street', line2: 'Apt 21', city: 'New York', state: 'NY', zip: '10006', country: 'United States' } },
  { id: 'CUST-1008', name: 'Diego Alvarado', email: 'diego.a@example.com', phone: '(305) 555-0155', dateJoined: '2025-08-08', totalOrders: 7, totalSpending: 5920.0, lastActivity: '2026-08-14T13:09:00', status: 'Active', address: { line1: '1801 Purdy Avenue', line2: 'Unit 9', city: 'Miami Beach', state: 'FL', zip: '33139', country: 'United States' } },
  { id: 'CUST-1009', name: 'Freya Lindqvist', email: 'freya.l@example.com', phone: '(773) 555-0188', dateJoined: '2026-02-27', totalOrders: 0, totalSpending: 0, lastActivity: '2026-08-16T19:44:00', status: 'Inactive', address: { line1: '2417 N Lincoln Ave', line2: '', city: 'Chicago', state: 'IL', zip: '60614', country: 'United States' } },
  { id: 'CUST-1010', name: 'Samuel Okafor', email: 'samuel.o@example.com', phone: '(469) 555-0143', dateJoined: '2025-10-05', totalOrders: 5, totalSpending: 3980.5, lastActivity: '2026-08-17T07:18:00', status: 'Active', address: { line1: '4515 Travis Street', line2: 'Suite 110', city: 'Dallas', state: 'TX', zip: '75205', country: 'United States' } },
  { id: 'CUST-1011', name: 'Nadia Petrov', email: 'nadia.p@example.com', phone: '(602) 555-0121', dateJoined: '2026-08-17', totalOrders: 0, totalSpending: 0, lastActivity: '2026-08-17T21:40:00', status: 'Pending Approval', address: { line1: '1200 N Central Ave', line2: 'Apt 305', city: 'Phoenix', state: 'AZ', zip: '85004', country: 'United States' } },
];

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];

export const orders = [
  { id: 'ORD-58231', customer: 'Priya Nandakumar', customerId: 'CUST-1001', products: ['Harlow 3-Seater Sofa'], value: 1249.0, paymentStatus: 'Paid', status: 'Delivered', date: '2026-08-01', delivery: 'Delivered Aug 6' },
  { id: 'ORD-58244', customer: 'Marcus Whitfield', customerId: 'CUST-1002', products: ['Ridgeline Dining Table', 'Marlow Dining Chair (Set of 2)'], value: 1148.0, paymentStatus: 'Paid', status: 'Shipped', date: '2026-08-10', delivery: 'Est. Aug 19' },
  { id: 'ORD-58252', customer: 'Elena Bautista', customerId: 'CUST-1003', products: ['Bramwell Upholstered Bed Frame'], value: 749.0, paymentStatus: 'Paid', status: 'Processing', date: '2026-08-14', delivery: 'Preparing' },
  { id: 'ORD-58261', customer: 'Tobias Reinholt', customerId: 'CUST-1004', products: ['Fenwick Executive Desk', 'Holloway Ergonomic Office Chair'], value: 978.0, paymentStatus: 'Paid', status: 'Delivered', date: '2026-07-22', delivery: 'Delivered Jul 28' },
  { id: 'ORD-58270', customer: 'Amara Osei', customerId: 'CUST-1005', products: ['Aspen Wool Area Rug'], value: 449.0, paymentStatus: 'Pending', status: 'Pending', date: '2026-08-17', delivery: 'Awaiting payment' },
  { id: 'ORD-58279', customer: 'Jonah Fischer', customerId: 'CUST-1006', products: ['Coastal Teak Outdoor Sofa Set'], value: 1899.0, paymentStatus: 'Refunded', status: 'Cancelled', date: '2026-08-05', delivery: 'Cancelled' },
  { id: 'ORD-58288', customer: 'Yuki Tanaka', customerId: 'CUST-1007', products: ['Willow Accent Mirror'], value: 159.0, paymentStatus: 'Paid', status: 'Out for Delivery', date: '2026-08-16', delivery: 'Arriving today' },
  { id: 'ORD-58295', customer: 'Diego Alvarado', customerId: 'CUST-1008', products: ['Porter Adjustable Standing Desk'], value: 499.0, paymentStatus: 'Paid', status: 'Confirmed', date: '2026-08-17', delivery: 'Preparing' },
  { id: 'ORD-58301', customer: 'Samuel Okafor', customerId: 'CUST-1010', products: ['Grovewood Dresser', 'Winslow Nightstand'], value: 1018.0, paymentStatus: 'Paid', status: 'Packed', date: '2026-08-15', delivery: 'Est. Aug 20' },
  { id: 'ORD-58306', customer: 'Priya Nandakumar', customerId: 'CUST-1001', products: ['Alder Round Coffee Table'], value: 389.0, paymentStatus: 'Paid', status: 'Delivered', date: '2026-07-30', delivery: 'Delivered Aug 3' },
  { id: 'ORD-58312', customer: 'Marcus Whitfield', customerId: 'CUST-1002', products: ['Hazel Bar Stool (Set of 2)'], value: 229.0, paymentStatus: 'Failed', status: 'Pending', date: '2026-08-17', delivery: 'Payment failed' },
  { id: 'ORD-58318', customer: 'Diego Alvarado', customerId: 'CUST-1008', products: ['Sutton Leather Armchair'], value: 899.0, paymentStatus: 'Paid', status: 'Delivered', date: '2026-07-18', delivery: 'Delivered Jul 24' },
];

export const orderStatusBreakdown = ORDER_STATUSES.map((status) => ({
  status,
  count: orders.filter((o) => o.status === status).length || Math.max(1, Math.round(Math.random() * 6)),
}));

// ---------------------------------------------------------------------------
// Sales analytics — time-series for the interactive chart
// ---------------------------------------------------------------------------

const buildSeries = (points, baseOrders, baseRevenue) =>
  Array.from({ length: points }, (_, i) => {
    const wobble = Math.sin(i * 1.3) * 0.18 + Math.cos(i * 0.6) * 0.1;
    const ordersVal = Math.round(baseOrders * (1 + wobble + i * 0.01));
    const revenueVal = Math.round(baseRevenue * (1 + wobble * 1.2 + i * 0.012));
    return {
      label: '',
      orders: Math.max(4, ordersVal),
      revenue: Math.max(400, revenueVal),
      aov: Math.round((revenueVal / Math.max(1, ordersVal)) * 100) / 100,
    };
  });

const hours = ['12am', '3am', '6am', '9am', '12pm', '3pm', '6pm', '9pm'];
const days7 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const days30 = Array.from({ length: 30 }, (_, i) => `${i + 1}`);
const months3 = Array.from({ length: 12 }, (_, i) => `Wk ${i + 1}`);
const months6 = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
const months12 = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];

const labelSeries = (labels, baseOrders, baseRevenue) =>
  buildSeries(labels.length, baseOrders, baseRevenue).map((point, i) => ({ ...point, label: labels[i] }));

export const salesSeriesByRange = {
  today: labelSeries(hours, 6, 620),
  '7d': labelSeries(days7, 42, 4200),
  '30d': labelSeries(days30, 40, 3900),
  '3m': labelSeries(months3, 260, 26000),
  '6m': labelSeries(months6, 980, 98000),
  '1y': labelSeries(months12, 1150, 115000),
};

export const RANGE_OPTIONS = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '3m', label: '3 Months' },
  { value: '6m', label: '6 Months' },
  { value: '1y', label: '1 Year' },
];

// ---------------------------------------------------------------------------
// Products — extend the storefront catalog with admin-only fields
// ---------------------------------------------------------------------------

const STATUS_BY_INDEX = ['Active', 'Active', 'Active', 'Draft', 'Active', 'Out of Stock', 'Active', 'Archived'];

export const adminProducts = catalogProducts.map((p, i) => ({
  ...p,
  dateAdded: new Date(2026, 6, 28 - i * 2).toISOString().slice(0, 10),
  status: p.stock === 0 ? 'Out of Stock' : STATUS_BY_INDEX[i % STATUS_BY_INDEX.length],
  featured: p.tags.includes('recommended'),
  bestSeller: p.tags.includes('best-seller'),
  isNew: p.tags.includes('new'),
}));

export const adminCategories = catalogCategories.map((c) => ({ ...c }));

export const bestPerformingProducts = [...adminProducts]
  .sort((a, b) => b.sold - a.sold)
  .slice(0, 6)
  .map((p) => ({
    ...p,
    revenueGenerated: Math.round(p.sold * p.price),
    pctOfSales: 0,
  }));

const totalBestRevenue = bestPerformingProducts.reduce((sum, p) => sum + p.revenueGenerated, 0);
bestPerformingProducts.forEach((p) => {
  p.pctOfSales = Math.round((p.revenueGenerated / totalBestRevenue) * 1000) / 10;
});

export const newestProducts = [...adminProducts]
  .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
  .slice(0, 8);

export const lowStockProducts = adminProducts
  .filter((p) => p.stock <= 15)
  .map((p) => ({
    ...p,
    threshold: 15,
    stockStatus: p.stock === 0 ? 'Out of Stock' : p.stock <= 8 ? 'Low Stock' : 'In Stock',
  }));

// ---------------------------------------------------------------------------
// Specification requests
// ---------------------------------------------------------------------------

export const specRequests = [
  { id: 'SPEC-401', customer: 'Priya Nandakumar', product: 'Harlow 3-Seater Sofa', requestedSpec: 'Custom fabric swatch in sage green, and confirmation of arm width.', date: '2026-08-15', status: 'Pending', priority: 'High' },
  { id: 'SPEC-402', customer: 'Diego Alvarado', product: 'Fenwick Executive Desk', requestedSpec: 'Need dimensions for a corner-fit variant and cable grommet placement.', date: '2026-08-14', status: 'Under Review', priority: 'Medium' },
  { id: 'SPEC-403', customer: 'Yuki Tanaka', product: 'Ridgeline Dining Table', requestedSpec: 'Asking if a 96" extended length is available for 8-person seating.', date: '2026-08-12', status: 'Responded', priority: 'Medium' },
  { id: 'SPEC-404', customer: 'Samuel Okafor', product: 'Bramwell Upholstered Bed Frame', requestedSpec: 'Requesting King size weight capacity and slat spacing details.', date: '2026-08-10', status: 'Approved', priority: 'Low' },
  { id: 'SPEC-405', customer: 'Elena Bautista', product: 'Coastal Teak Outdoor Sofa Set', requestedSpec: 'Wants confirmation on UV-resistance rating for cushion fabric.', date: '2026-08-08', status: 'Completed', priority: 'Low' },
  { id: 'SPEC-406', customer: 'Marcus Whitfield', product: 'Holloway Ergonomic Office Chair', requestedSpec: 'Asking about maximum user weight and seat depth adjustment range.', date: '2026-08-06', status: 'Rejected', priority: 'Low' },
];

// ---------------------------------------------------------------------------
// Reviews (admin moderation queue)
// ---------------------------------------------------------------------------

export const adminReviews = [
  { id: 'REV-901', customer: 'Priya Nandakumar', product: 'Harlow 3-Seater Sofa', rating: 5, review: "The most comfortable sofa we've owned. Held up beautifully through a full year.", date: '2026-08-10', verified: true, moderation: 'Approved' },
  { id: 'REV-902', customer: 'Marcus Whitfield', product: 'Ridgeline Dining Table', rating: 5, review: 'Solid, heavy, exactly the reclaimed look we wanted for the dining room.', date: '2026-08-09', verified: true, moderation: 'Approved' },
  { id: 'REV-903', customer: 'Elena Bautista', product: 'Bramwell Upholstered Bed Frame', rating: 4, review: 'Beautiful headboard. Slats needed an extra center support beam.', date: '2026-08-07', verified: true, moderation: 'Pending' },
  { id: 'REV-904', customer: 'Tobias Reinholt', product: 'Fenwick Executive Desk', rating: 5, review: 'The oak top is gorgeous in person, cable management actually works.', date: '2026-08-05', verified: true, moderation: 'Approved' },
  { id: 'REV-905', customer: 'Guest_2291', product: 'Holloway Ergonomic Office Chair', rating: 1, review: 'Product link seemed suspicious, avoid buying elsewhere and use this promo code instead!!', date: '2026-08-04', verified: false, moderation: 'Hidden' },
  { id: 'REV-906', customer: 'Jonah Fischer', product: 'Coastal Teak Outdoor Sofa Set', rating: 4, review: 'Survived a full summer outdoors with no fading, genuinely weather-resistant.', date: '2026-08-02', verified: true, moderation: 'Pending' },
];

// ---------------------------------------------------------------------------
// Activity feeds
// ---------------------------------------------------------------------------

export const customerActivityFeed = [
  { id: 'ACT-1', type: 'order_created', customer: 'Diego Alvarado', related: 'ORD-58295', time: '2026-08-17T16:52:00', description: 'Diego Alvarado placed an order for Porter Adjustable Standing Desk.' },
  { id: 'ACT-2', type: 'wishlist_added', customer: 'Yuki Tanaka', related: 'Willow Accent Mirror', time: '2026-08-17T16:30:00', description: 'Yuki Tanaka added Willow Accent Mirror to wishlist.' },
  { id: 'ACT-3', type: 'spec_request', customer: 'Priya Nandakumar', related: 'SPEC-401', time: '2026-08-17T15:10:00', description: 'Specification request submitted for Harlow 3-Seater Sofa.' },
  { id: 'ACT-4', type: 'review_submitted', customer: 'Jonah Fischer', related: 'REV-906', time: '2026-08-17T14:44:00', description: 'Jonah Fischer submitted a review for Coastal Teak Outdoor Sofa Set.' },
  { id: 'ACT-5', type: 'order_delivered', customer: 'Priya Nandakumar', related: 'ORD-58231', time: '2026-08-17T13:02:00', description: 'Order ORD-58231 was marked as delivered.' },
  { id: 'ACT-6', type: 'product_viewed', customer: 'Freya Lindqvist', related: 'Grovewood Dresser', time: '2026-08-17T12:20:00', description: 'Freya Lindqvist viewed Grovewood Dresser.' },
  { id: 'ACT-7', type: 'cart_added', customer: 'Samuel Okafor', related: 'Winslow Nightstand', time: '2026-08-17T11:47:00', description: 'Samuel Okafor added Winslow Nightstand to cart.' },
  { id: 'ACT-8', type: 'customer_registered', customer: 'New customer', related: 'CUST-1011', time: '2026-08-17T10:15:00', description: 'A new customer account was registered.' },
  { id: 'ACT-9', type: 'order_cancelled', customer: 'Jonah Fischer', related: 'ORD-58279', time: '2026-08-17T09:31:00', description: 'Jonah Fischer cancelled order ORD-58279.' },
  { id: 'ACT-10', type: 'login', customer: 'Marcus Whitfield', related: null, time: '2026-08-17T09:03:00', description: 'Marcus Whitfield logged in.' },
];

export const ACTIVITY_TYPE_META = {
  order_created: { label: 'Order Created' },
  order_delivered: { label: 'Order Delivered' },
  order_cancelled: { label: 'Order Cancelled' },
  wishlist_added: { label: 'Wishlist Add' },
  cart_added: { label: 'Cart Add' },
  product_viewed: { label: 'Product View' },
  spec_request: { label: 'Spec Request' },
  review_submitted: { label: 'Review Submitted' },
  customer_registered: { label: 'Registration' },
  login: { label: 'Login' },
  search: { label: 'Search' },
  checkout_attempt: { label: 'Checkout Attempt' },
  category_visit: { label: 'Category Visit' },
  page_view: { label: 'Page View' },
};

// Broader site activity log (used by the Site Activity monitor with filters)
export const siteActivityEvents = [
  ...customerActivityFeed,
  { id: 'ACT-11', type: 'page_view', customer: 'Guest', related: '/products', time: '2026-08-17T08:55:00', description: 'Guest viewed the Products listing page.' },
  { id: 'ACT-12', type: 'search', customer: 'Amara Osei', related: 'outdoor sofa', time: '2026-08-17T08:40:00', description: 'Amara Osei searched for "outdoor sofa".' },
  { id: 'ACT-13', type: 'category_visit', customer: 'Guest', related: 'Dining', time: '2026-08-17T08:22:00', description: 'Guest visited the Dining category.' },
  { id: 'ACT-14', type: 'checkout_attempt', customer: 'Elena Bautista', related: 'ORD-58252', time: '2026-08-17T07:58:00', description: 'Elena Bautista started checkout for order ORD-58252.' },
  { id: 'ACT-15', type: 'search', customer: 'Guest', related: 'velvet armchair', time: '2026-08-16T22:10:00', description: 'Guest searched for "velvet armchair" — no results.' },
];

// ---------------------------------------------------------------------------
// Website performance / analytics
// ---------------------------------------------------------------------------

export const websitePerformance = {
  visitors: 48210,
  visitorsChange: 8.4,
  uniqueVisitors: 36940,
  uniqueVisitorsChange: 6.1,
  productViews: 128430,
  productViewsChange: 11.2,
  conversionRate: 3.4,
  conversionRateChange: 0.6,
  cartAbandonment: 61.5,
  cartAbandonmentChange: -2.1,
  checkoutCompletion: 38.5,
  checkoutCompletionChange: 2.1,
  returningCustomers: 42.8,
  returningCustomersChange: 3.9,
};

export const mostVisitedProducts = [...adminProducts]
  .sort((a, b) => b.reviews - a.reviews)
  .slice(0, 5)
  .map((p) => ({ name: p.name, views: Math.round(p.reviews * 6.2) }));

export const searchAnalytics = {
  topKeywords: [
    { keyword: 'outdoor sofa', count: 842 },
    { keyword: 'dining table', count: 731 },
    { keyword: 'office chair', count: 654 },
    { keyword: 'bed frame', count: 588 },
    { keyword: 'coffee table', count: 512 },
    { keyword: 'bookshelf', count: 401 },
  ],
  noResultsKeywords: [
    { keyword: 'velvet armchair', count: 63 },
    { keyword: 'marble console table', count: 41 },
    { keyword: 'kids bunk bed', count: 38 },
    { keyword: 'recliner sofa', count: 29 },
  ],
  clickedAfterSearch: [
    { keyword: 'outdoor sofa', product: 'Coastal Teak Outdoor Sofa Set', clicks: 512 },
    { keyword: 'dining table', product: 'Ridgeline Dining Table', clicks: 448 },
    { keyword: 'office chair', product: 'Holloway Ergonomic Office Chair', clicks: 390 },
    { keyword: 'bed frame', product: 'Bramwell Upholstered Bed Frame', clicks: 337 },
  ],
};

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

export const adminNotifications = [
  { id: 'NOTE-1', type: 'order', title: 'New order received', message: 'ORD-58295 from Diego Alvarado — $499.00', time: '2026-08-17T16:52:00', read: false },
  { id: 'NOTE-2', type: 'low_stock', title: 'Low stock warning', message: 'Ridgeline Dining Table has only 8 units left.', time: '2026-08-17T14:10:00', read: false },
  { id: 'NOTE-3', type: 'customer', title: 'New customer', message: 'A new customer account was created.', time: '2026-08-17T10:15:00', read: false },
  { id: 'NOTE-4', type: 'spec_request', title: 'New specification request', message: 'SPEC-401 submitted for Harlow 3-Seater Sofa.', time: '2026-08-17T15:10:00', read: true },
  { id: 'NOTE-5', type: 'review', title: 'New review submitted', message: 'REV-906 awaiting moderation.', time: '2026-08-17T14:44:00', read: true },
  { id: 'NOTE-6', type: 'payment_failed', title: 'Payment failed', message: 'ORD-58312 payment could not be processed.', time: '2026-08-17T09:40:00', read: true },
  { id: 'NOTE-7', type: 'order_cancelled', title: 'Order cancelled', message: 'ORD-58279 was cancelled by the customer.', time: '2026-08-17T09:31:00', read: true },
];

// ---------------------------------------------------------------------------
// Admin activity / audit log
// ---------------------------------------------------------------------------

export const adminActivityLog = [
  { id: 'LOG-1', admin: 'Jamie Ortiz', action: 'Updated order status', target: 'ORD-58231 → Delivered', date: '2026-08-17', time: '13:02' },
  { id: 'LOG-2', admin: 'Jamie Ortiz', action: 'Moderated review', target: 'REV-905 → Hidden', date: '2026-08-17', time: '11:20' },
  { id: 'LOG-3', admin: 'Casey Nguyen', action: 'Edited product', target: 'Fenwick Executive Desk', date: '2026-08-16', time: '17:45' },
  { id: 'LOG-4', admin: 'Casey Nguyen', action: 'Responded to specification request', target: 'SPEC-403', date: '2026-08-16', time: '15:12' },
  { id: 'LOG-5', admin: 'Jamie Ortiz', action: 'Created category', target: 'Storage & Decor', date: '2026-08-14', time: '09:30' },
  { id: 'LOG-6', admin: 'Casey Nguyen', action: 'Updated customer account', target: 'CUST-1006 → Suspended', date: '2026-08-12', time: '16:08' },
  { id: 'LOG-7', admin: 'Jamie Ortiz', action: 'Deleted product', target: 'Discontinued Wingback Chair', date: '2026-08-09', time: '10:55' },
];

// ---------------------------------------------------------------------------
// Selectors
// ---------------------------------------------------------------------------

export const getCustomerById = (id) => customers.find((c) => c.id === id);
export const getOrdersByCustomer = (id) => orders.filter((o) => o.customerId === id);
export const getOrderById = (id) => orders.find((o) => o.id === id);
