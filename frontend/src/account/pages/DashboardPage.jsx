import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag, Clock, CheckCircle2, Wallet, MapPin, Heart,
  Truck, ShoppingCart, FileText, User, ArrowRight, Store,
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { useNotifications } from '../context/NotificationsContext';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import StatCard from '../components/StatCard/StatCard';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import OrderProgress from '../components/OrderProgress/OrderProgress';
import {
  currentOrders, orderHistory, orderStats, totalSpent, averageOrderValue,
  currentMonthSpending, previousMonthSpending, orderActivityByRange, spendingSeries,
  RANGE_OPTIONS, specRequests, getSpecRequestWithProduct, getOrderWithProduct,
} from '../data/customerData';
import { formatCurrency, formatDate, formatDateTime } from '../utils/format';
import styles from '../styles/AccountPage.module.css';
import dashStyles from './DashboardPage.module.css';

const QUICK_ACTIONS = [
  { label: 'Shop Products', to: '/products', icon: ShoppingCart },
  { label: 'Track Order', to: '/account/track-order', icon: Truck },
  { label: 'View Wishlist', to: '/account/wishlist', icon: Heart },
  { label: 'Request Specification', to: '/account/specification-requests', icon: FileText },
  { label: 'View Orders', to: '/account/orders', icon: ShoppingBag },
  { label: 'Edit Profile', to: '/account/profile', icon: User },
];

export default function DashboardPage() {
  const { customer } = useCustomerAuth();
  const { items: wishlistItems } = useWishlist();
  const { ids: recentlyViewedIds } = useRecentlyViewed();
  const { notifications, markAsRead } = useNotifications();
  const navigate = useNavigate();
  const [range, setRange] = useState('30d');

  const firstName = customer?.name?.split(' ')[0] || 'there';
  const recentOrders = useMemo(
    () => [...currentOrders, ...orderHistory].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6),
    []
  );
  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);
  const activitySeries = orderActivityByRange[range];
  const spendSeries = spendingSeries[range];
  const spendingDelta = previousMonthSpending
    ? Math.round(((currentMonthSpending - previousMonthSpending) / previousMonthSpending) * 100)
    : null;

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Welcome back, {firstName}</h1>
          <p className={styles.pageSubtitle}>Here's what's happening with your Fernwood account.</p>
        </div>
        <div className={styles.headerActions}>
          <Link to="/" className="btn btn-outline">
            <Store size={16} /> View Storefront
          </Link>
        </div>
      </div>

      {/* Summary cards */}
      <div className={styles.statGrid}>
        <StatCard icon={ShoppingBag} label="Total Orders" value={orderStats.totalOrders} tone="blue" />
        <StatCard icon={Clock} label="Pending Orders" value={orderStats.pendingOrders} tone="amber" />
        <StatCard icon={CheckCircle2} label="Completed Orders" value={orderStats.completedOrders} tone="green" />
        <StatCard icon={Wallet} label="Total Spent" value={formatCurrency(totalSpent)} tone="coral" />
      </div>

      {/* Current orders / order progress */}
      <div className={`${styles.panel} ${dashStyles.currentOrdersPanel}`}>
        <div className={styles.panelHeader}>
          <div>
            <span className={styles.panelTitle}>Current Orders</span>
            <p className={styles.panelSubtitle}>Track your active orders in real time.</p>
          </div>
          <Link to="/account/track-order" className={styles.panelLink}>Track Order</Link>
        </div>

        {currentOrders.length === 0 ? (
          <p className={styles.emptyState}>You have no active orders right now.</p>
        ) : (
          <div className={dashStyles.currentOrdersList}>
            {currentOrders.map((order) => {
              const withProduct = getOrderWithProduct(order);
              return (
                <div key={order.id} className={dashStyles.currentOrderCard}>
                  <div className={dashStyles.currentOrderTop}>
                    <img
                      src={withProduct.product?.image}
                      alt={withProduct.product?.name}
                      className={dashStyles.currentOrderImg}
                    />
                    <div className={dashStyles.currentOrderInfo}>
                      <div className={dashStyles.currentOrderHead}>
                        <span className={dashStyles.orderNumber}>{order.id}</span>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className={dashStyles.currentOrderName}>{withProduct.product?.name}</p>
                      <div className={dashStyles.currentOrderMeta}>
                        <span>Qty {order.quantity}</span>
                        <span>·</span>
                        <span>{formatCurrency(order.total)}</span>
                        <span>·</span>
                        <span>Placed {formatDate(order.date)}</span>
                        <span>·</span>
                        <span>Est. {order.estimatedDelivery}</span>
                      </div>
                    </div>
                    <Link to={`/account/orders/${order.id}`} className={`btn btn-outline ${dashStyles.trackBtn}`}>
                      Track Order
                    </Link>
                  </div>
                  <OrderProgress stageIndex={order.stageIndex} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent orders */}
      <div className={`${styles.panel} ${styles.sectionGap}`}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Recent Orders</span>
          <Link to="/account/orders" className={styles.panelLink}>View All Orders</Link>
        </div>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => {
                const withProduct = getOrderWithProduct(order);
                return (
                  <tr key={order.id}>
                    <td className={styles.cellPrimary}>{order.id}</td>
                    <td className={styles.cellMuted}>{formatDate(order.date)}</td>
                    <td>
                      <div className={styles.productCell}>
                        <img src={withProduct.product?.image} alt="" className={styles.productImg} />
                        <span>{withProduct.product?.name}{order.quantity > 1 ? ` ×${order.quantity}` : ''}</span>
                      </div>
                    </td>
                    <td className={styles.cellMono}>{formatCurrency(order.total)}</td>
                    <td><StatusBadge status={order.status} /></td>
                    <td>
                      <Link to={`/account/orders/${order.id}`} className={styles.linkBtn}>
                        View <ArrowRight size={13} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className={styles.cardList}>
          {recentOrders.map((order) => {
            const withProduct = getOrderWithProduct(order);
            return (
              <div key={order.id} className={styles.mobileCard}>
                <div className={styles.mobileCardTop}>
                  <span className={styles.cellPrimary}>{order.id}</span>
                  <StatusBadge status={order.status} />
                </div>
                <div className={styles.productCell}>
                  <img src={withProduct.product?.image} alt="" className={styles.productImg} />
                  <span>{withProduct.product?.name}</span>
                </div>
                <div className={styles.mobileCardRow}>
                  <span>{formatDate(order.date)}</span>
                  <span className={styles.cellMono}>{formatCurrency(order.total)}</span>
                </div>
                <Link to={`/account/orders/${order.id}`} className={styles.linkBtn}>View order <ArrowRight size={13} /></Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order statistics + Spending overview */}
      <div className={`${styles.twoColGrid} ${styles.sectionGap}`}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Order Statistics</span>
            <div className={dashStyles.rangeSwitch}>
              {RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={range === opt.value ? dashStyles.rangeActive : ''}
                  onClick={() => setRange(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className={dashStyles.miniStatRow}>
            <div><span className={dashStyles.miniStatValue}>{orderStats.ordersThisMonth}</span><span className={dashStyles.miniStatLabel}>This month</span></div>
            <div><span className={dashStyles.miniStatValue}>{orderStats.ordersThisYear}</span><span className={dashStyles.miniStatLabel}>This year</span></div>
            <div><span className={dashStyles.miniStatValue}>{orderStats.completedOrders}</span><span className={dashStyles.miniStatLabel}>Completed</span></div>
            <div><span className={dashStyles.miniStatValue}>{orderStats.cancelledOrders}</span><span className={dashStyles.miniStatLabel}>Cancelled</span></div>
          </div>
          <div className={dashStyles.chartWrap}>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={activitySeries} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--color-line)" />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'var(--color-ink-soft)' }} axisLine={{ stroke: 'var(--color-line)' }} tickLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: 'var(--color-ink-soft)' }} axisLine={false} tickLine={false} width={24} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--color-line)', fontSize: 12, fontFamily: 'var(--font-body)' }} />
                <Bar dataKey="orders" fill="#2454ff" radius={[4, 4, 0, 0]} name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Spending Overview</span>
          </div>
          <div className={dashStyles.miniStatRow}>
            <div><span className={dashStyles.miniStatValue}>{formatCurrency(totalSpent)}</span><span className={dashStyles.miniStatLabel}>Total spent</span></div>
            <div><span className={dashStyles.miniStatValue}>{formatCurrency(averageOrderValue)}</span><span className={dashStyles.miniStatLabel}>Avg order value</span></div>
            <div><span className={dashStyles.miniStatValue}>{formatCurrency(currentMonthSpending)}</span><span className={dashStyles.miniStatLabel}>This month</span></div>
            <div>
              <span className={dashStyles.miniStatValue}>{formatCurrency(previousMonthSpending)}</span>
              <span className={dashStyles.miniStatLabel}>
                Last month {spendingDelta !== null && (
                  <em className={spendingDelta >= 0 ? dashStyles.up : dashStyles.down}>({spendingDelta >= 0 ? '+' : ''}{spendingDelta}%)</em>
                )}
              </span>
            </div>
          </div>
          <div className={dashStyles.chartWrap}>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={spendSeries} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--color-line)" />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'var(--color-ink-soft)' }} axisLine={{ stroke: 'var(--color-line)' }} tickLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: 'var(--color-ink-soft)' }} axisLine={false} tickLine={false} width={36} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: '1px solid var(--color-line)', fontSize: 12, fontFamily: 'var(--font-body)' }}
                  formatter={(v) => formatCurrency(v)}
                />
                <Line type="monotone" dataKey="spending" stroke="#167a4c" strokeWidth={2.5} dot={{ r: 3 }} name="Spending" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className={`${styles.sectionGap}`}>
        <span className={dashStyles.blockLabel}>Quick Actions</span>
        <div className={dashStyles.quickActionsGrid}>
          {QUICK_ACTIONS.map((action) => (
            <button key={action.label} type="button" className={dashStyles.quickActionBtn} onClick={() => navigate(action.to)}>
              <action.icon size={19} strokeWidth={1.8} />
              <span>{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Wishlist + Specification requests */}
      <div className={`${styles.twoColGrid} ${styles.sectionGap}`}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <span className={styles.panelTitle}>Wishlist</span>
              <p className={styles.panelSubtitle}>{wishlistItems.length} saved product{wishlistItems.length === 1 ? '' : 's'}</p>
            </div>
            <Link to="/account/wishlist" className={styles.panelLink}>View Wishlist</Link>
          </div>
          {wishlistItems.length === 0 ? (
            <p className={styles.emptyState}>Save products you love to see them here.</p>
          ) : (
            <ul className={dashStyles.wishlistList}>
              {wishlistItems.slice(0, 4).map((item) => {
                const product = products.find((p) => p.id === item.id);
                const outOfStock = product?.stock === 0;
                return (
                  <li key={item.id} className={dashStyles.wishlistRow}>
                    <img src={item.image} alt={item.name} className={dashStyles.wishlistImg} />
                    <div className={dashStyles.wishlistInfo}>
                      <span className={dashStyles.wishlistName}>{item.name}</span>
                      <span className={dashStyles.wishlistSpec}>{item.spec}</span>
                    </div>
                    <div className={dashStyles.wishlistPriceCol}>
                      <span className={dashStyles.wishlistPrice}>{formatCurrency(item.price)}</span>
                      <span className={outOfStock ? dashStyles.outOfStock : dashStyles.inStock}>
                        {outOfStock ? 'Out of stock' : 'In stock'}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Specification Requests</span>
            <Link to="/account/specification-requests" className={styles.panelLink}>View Requests</Link>
          </div>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Request</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {specRequests.slice(0, 4).map((req) => {
                  const withProduct = getSpecRequestWithProduct(req);
                  return (
                    <tr key={req.id}>
                      <td className={styles.cellPrimary}>{withProduct.product?.name}</td>
                      <td className={dashStyles.requestCell}>{req.request}</td>
                      <td><StatusBadge status={req.status} /></td>
                      <td className={styles.cellMuted}>{formatDate(req.date)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recently viewed */}
      {recentlyViewedProducts.length > 0 && (
        <div className={styles.sectionGap}>
          <div className={dashStyles.blockHeader}>
            <span className={dashStyles.blockLabel}>Recently Viewed</span>
            <Link to="/account/recently-viewed" className={styles.panelLink}>See all</Link>
          </div>
          <div className={dashStyles.productGrid}>
            {recentlyViewedProducts.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </div>
      )}

      {/* Notifications */}
      <div className={`${styles.panel} ${styles.sectionGap}`}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Notifications</span>
          <Link to="/account/notifications" className={styles.panelLink}>View all</Link>
        </div>
        <ul className={dashStyles.notifList}>
          {notifications.slice(0, 5).map((n) => (
            <li key={n.id} className={n.read ? '' : dashStyles.notifUnread}>
              <span className={dashStyles.notifDot} />
              <div className={dashStyles.notifBody}>
                <p className={dashStyles.notifTitle}>{n.title}</p>
                <p className={dashStyles.notifMessage}>{n.message}</p>
                <p className={dashStyles.notifTime}>{formatDateTime(n.time)}</p>
              </div>
              {!n.read && (
                <button type="button" className={dashStyles.markReadBtn} onClick={() => markAsRead(n.id)}>
                  Mark as read
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      {customer?.defaultAddress && (
        <div className={`${styles.panel} ${styles.sectionGap}`}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Account Information</span>
            <Link to="/account/profile" className={styles.panelLink}>Edit Profile</Link>
          </div>
          <div className={dashStyles.accountInfoGrid}>
            <div>
              <span className={dashStyles.miniStatLabel}>Name</span>
              <p className={dashStyles.accountInfoValue}>{customer.name}</p>
            </div>
            <div>
              <span className={dashStyles.miniStatLabel}>Email</span>
              <p className={dashStyles.accountInfoValue}>{customer.email}</p>
            </div>
            <div>
              <span className={dashStyles.miniStatLabel}>Phone</span>
              <p className={dashStyles.accountInfoValue}>{customer.phone}</p>
            </div>
            <div>
              <span className={dashStyles.miniStatLabel}><MapPin size={12} /> Default Address</span>
              <p className={dashStyles.accountInfoValue}>
                {customer.defaultAddress.line1}, {customer.defaultAddress.city}, {customer.defaultAddress.state} {customer.defaultAddress.zip}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
