import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import WishlistPage from './pages/WishlistPage';
import CategoriesPage from './pages/CategoriesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PlaceholderPage from './pages/PlaceholderPage';
import NotFoundPage from './pages/NotFoundPage';

import ProtectedAdminRoute from './admin/components/ProtectedAdminRoute';
import ProtectedAccountRoute from './account/components/ProtectedAccountRoute';

// Admin dashboard is code-split from the storefront bundle — shoppers never
// download it, and it (plus recharts) only loads when /admin is visited.
const AdminLayout = lazy(() => import('./admin/components/AdminLayout/AdminLayout'));
const AdminLoginPage = lazy(() => import('./admin/pages/AdminLoginPage'));
const DashboardPage = lazy(() => import('./admin/pages/DashboardPage'));
const ProductsAdminPage = lazy(() => import('./admin/pages/ProductsAdminPage'));
const CategoriesAdminPage = lazy(() => import('./admin/pages/CategoriesAdminPage'));
const OrdersAdminPage = lazy(() => import('./admin/pages/OrdersAdminPage'));
const OrderDetailAdminPage = lazy(() => import('./admin/pages/OrderDetailAdminPage'));
const CustomersAdminPage = lazy(() => import('./admin/pages/CustomersAdminPage'));
const CustomerDetailAdminPage = lazy(() => import('./admin/pages/CustomerDetailAdminPage'));
const SpecRequestsAdminPage = lazy(() => import('./admin/pages/SpecRequestsAdminPage'));
const ReviewsAdminPage = lazy(() => import('./admin/pages/ReviewsAdminPage'));
const WishlistActivityAdminPage = lazy(() => import('./admin/pages/WishlistActivityAdminPage'));
const SiteActivityAdminPage = lazy(() => import('./admin/pages/SiteActivityAdminPage'));
const AnalyticsAdminPage = lazy(() => import('./admin/pages/AnalyticsAdminPage'));
const SendMessageAdminPage = lazy(() => import('./admin/pages/SendMessageAdminPage'));
const NotificationsAdminPage = lazy(() => import('./admin/pages/NotificationsAdminPage'));
const SettingsAdminPage = lazy(() => import('./admin/pages/SettingsAdminPage'));

const AdminFallback = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', color: 'var(--color-ink-soft)', fontSize: '0.9rem' }}>
    Loading admin dashboard…
  </div>
);

// Customer account area — also code-split, since it pulls in recharts for
// the dashboard's order/spending charts and shoppers who never sign in
// never need to download it.
const AccountLayout = lazy(() => import('./account/components/AccountLayout/AccountLayout'));
const AccountDashboardPage = lazy(() => import('./account/pages/DashboardPage'));
const AccountOrdersPage = lazy(() => import('./account/pages/OrdersPage'));
const AccountOrderDetailPage = lazy(() => import('./account/pages/OrderDetailPage'));
const AccountTrackOrderPage = lazy(() => import('./account/pages/TrackOrderPage'));
const AccountWishlistPage = lazy(() => import('./account/pages/WishlistPage'));
const AccountRecentlyViewedPage = lazy(() => import('./account/pages/RecentlyViewedPage'));
const AccountSpecRequestsPage = lazy(() => import('./account/pages/SpecRequestsPage'));
const AccountSendMessagePage = lazy(() => import('./account/pages/SendMessagePage'));
const AccountReviewsPage = lazy(() => import('./account/pages/ReviewsPage'));
const AccountAddressesPage = lazy(() => import('./account/pages/AddressesPage'));
const AccountPaymentMethodsPage = lazy(() => import('./account/pages/PaymentMethodsPage'));
const AccountNotificationsPage = lazy(() => import('./account/pages/NotificationsPage'));
const AccountProfilePage = lazy(() => import('./account/pages/ProfilePage'));
const AccountSettingsPage = lazy(() => import('./account/pages/SettingsPage'));

const AccountFallback = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', color: 'var(--color-ink-soft)', fontSize: '0.9rem' }}>
    Loading your account…
  </div>
);

const PLACEHOLDER_ROUTES = [
  { path: '/about', title: 'About Us', description: 'The Fernwood story — who we are and what we believe in.' },
  { path: '/contact', title: 'Contact', description: 'Ways to reach our team for support or partnership inquiries.' },
  { path: '/careers', title: 'Careers', description: 'Open roles at Fernwood will be listed here soon.' },
  { path: '/help', title: 'Help Center', description: 'Answers to common questions about orders, shipping and returns.' },
  { path: '/shipping', title: 'Shipping Information', description: 'Delivery timeframes, carriers and shipping rates.' },
  { path: '/returns', title: 'Returns', description: 'How to start a return or exchange within 30 days of delivery.' },
  { path: '/faqs', title: 'FAQs', description: 'Frequently asked questions about shopping with Fernwood.' },
  { path: '/privacy', title: 'Privacy Policy', description: 'How we collect, use and protect your information.' },
  { path: '/terms', title: 'Terms of Service', description: 'The terms that govern your use of Fernwood.' },
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* Convenience redirects into the signed-in account area */}
        <Route path="/orders" element={<Navigate to="/account/orders" replace />} />
        <Route path="/track-order" element={<Navigate to="/account/track-order" replace />} />
        {PLACEHOLDER_ROUTES.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<PlaceholderPage title={route.title} description={route.description} />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin dashboard — separate layout, gated by AdminAuthContext, code-split from the storefront */}
      <Route
        path="/admin/login"
        element={
          <Suspense fallback={<AdminFallback />}>
            <AdminLoginPage />
          </Suspense>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <Suspense fallback={<AdminFallback />}>
              <AdminLayout />
            </Suspense>
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<Suspense fallback={<AdminFallback />}><DashboardPage /></Suspense>} />
        <Route path="products" element={<Suspense fallback={<AdminFallback />}><ProductsAdminPage /></Suspense>} />
        <Route path="categories" element={<Suspense fallback={<AdminFallback />}><CategoriesAdminPage /></Suspense>} />
        <Route path="orders" element={<Suspense fallback={<AdminFallback />}><OrdersAdminPage /></Suspense>} />
        <Route path="orders/:id" element={<Suspense fallback={<AdminFallback />}><OrderDetailAdminPage /></Suspense>} />
        <Route path="customers" element={<Suspense fallback={<AdminFallback />}><CustomersAdminPage /></Suspense>} />
        <Route path="customers/:id" element={<Suspense fallback={<AdminFallback />}><CustomerDetailAdminPage /></Suspense>} />
        <Route path="specification-requests" element={<Suspense fallback={<AdminFallback />}><SpecRequestsAdminPage /></Suspense>} />
        <Route path="reviews" element={<Suspense fallback={<AdminFallback />}><ReviewsAdminPage /></Suspense>} />
        <Route path="wishlist-activity" element={<Suspense fallback={<AdminFallback />}><WishlistActivityAdminPage /></Suspense>} />
        <Route path="site-activity" element={<Suspense fallback={<AdminFallback />}><SiteActivityAdminPage /></Suspense>} />
        <Route path="analytics" element={<Suspense fallback={<AdminFallback />}><AnalyticsAdminPage /></Suspense>} />
        <Route path="messages" element={<Suspense fallback={<AdminFallback />}><SendMessageAdminPage /></Suspense>} />
        <Route path="notifications" element={<Suspense fallback={<AdminFallback />}><NotificationsAdminPage /></Suspense>} />
        <Route path="settings" element={<Suspense fallback={<AdminFallback />}><SettingsAdminPage /></Suspense>} />
      </Route>

      {/* Customer account — gated by CustomerAuthContext, code-split from the storefront */}
      <Route
        path="/account"
        element={
          <ProtectedAccountRoute>
            <Suspense fallback={<AccountFallback />}>
              <AccountLayout />
            </Suspense>
          </ProtectedAccountRoute>
        }
      >
        <Route index element={<Suspense fallback={<AccountFallback />}><AccountDashboardPage /></Suspense>} />
        <Route path="orders" element={<Suspense fallback={<AccountFallback />}><AccountOrdersPage /></Suspense>} />
        <Route path="orders/:id" element={<Suspense fallback={<AccountFallback />}><AccountOrderDetailPage /></Suspense>} />
        <Route path="track-order" element={<Suspense fallback={<AccountFallback />}><AccountTrackOrderPage /></Suspense>} />
        <Route path="wishlist" element={<Suspense fallback={<AccountFallback />}><AccountWishlistPage /></Suspense>} />
        <Route path="recently-viewed" element={<Suspense fallback={<AccountFallback />}><AccountRecentlyViewedPage /></Suspense>} />
        <Route path="specification-requests" element={<Suspense fallback={<AccountFallback />}><AccountSpecRequestsPage /></Suspense>} />
        <Route path="messages" element={<Suspense fallback={<AccountFallback />}><AccountSendMessagePage /></Suspense>} />
        <Route path="reviews" element={<Suspense fallback={<AccountFallback />}><AccountReviewsPage /></Suspense>} />
        <Route path="addresses" element={<Suspense fallback={<AccountFallback />}><AccountAddressesPage /></Suspense>} />
        <Route path="payment-methods" element={<Suspense fallback={<AccountFallback />}><AccountPaymentMethodsPage /></Suspense>} />
        <Route path="notifications" element={<Suspense fallback={<AccountFallback />}><AccountNotificationsPage /></Suspense>} />
        <Route path="profile" element={<Suspense fallback={<AccountFallback />}><AccountProfilePage /></Suspense>} />
        <Route path="settings" element={<Suspense fallback={<AccountFallback />}><AccountSettingsPage /></Suspense>} />
      </Route>
    </Routes>
  );
}
