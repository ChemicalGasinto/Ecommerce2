import { useState } from 'react';
import {
  ShoppingCart, Package, Users, ClipboardList, Star, CreditCard, XCircle, CheckCheck,
} from 'lucide-react';
import EmptyState from '../components/EmptyState/EmptyState';
import { adminNotifications as initial } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './NotificationsAdminPage.module.css';

const ICONS = {
  order: ShoppingCart,
  low_stock: Package,
  customer: Users,
  spec_request: ClipboardList,
  review: Star,
  payment_failed: CreditCard,
  order_cancelled: XCircle,
};

export default function NotificationsAdminPage() {
  const [notifications, setNotifications] = useState(initial);
  const [filter, setFilter] = useState('all');

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const filtered = notifications.filter((n) => (filter === 'unread' ? !n.read : true));
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Notifications</h1>
          <p className={styles.pageSubtitle}>{unreadCount} unread notifications</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className="btn btn-outline" onClick={markAllRead}>
            <CheckCheck size={15} />
            Mark all as read
          </button>
        </div>
      </div>

      <div className={styles.toolbar}>
        <select className={styles.selectFilter} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All notifications</option>
          <option value="unread">Unread only</option>
        </select>
      </div>

      <div className={styles.panel}>
        {filtered.length === 0 ? (
          <EmptyState title="You're all caught up" description="No notifications to show." />
        ) : (
          <ul className={pageStyles.list}>
            {filtered.map((n) => {
              const Icon = ICONS[n.type] || ShoppingCart;
              return (
                <li key={n.id} className={n.read ? '' : pageStyles.unread} onClick={() => markRead(n.id)}>
                  <span className={pageStyles.iconWrap}>
                    <Icon size={16} />
                  </span>
                  <div className={pageStyles.body}>
                    <p className={pageStyles.title}>{n.title}</p>
                    <p className={pageStyles.message}>{n.message}</p>
                  </div>
                  <span className={pageStyles.time}>
                    {new Date(n.time).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
