import { Truck, PackageCheck, MessageSquareText, Tag, Megaphone, Bell, Mail } from 'lucide-react';
import { useNotifications } from '../context/NotificationsContext';
import { formatDateTime } from '../utils/format';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './NotificationsPage.module.css';

const ICONS = {
  shipped: Truck,
  delivered: PackageCheck,
  spec_responded: MessageSquareText,
  price_drop: Tag,
  promotion: Megaphone,
  admin_message: Mail,
};

export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Notifications</h1>
          <p className={styles.pageSubtitle}>
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount === 1 ? '' : 's'}` : 'You\'re all caught up.'}
          </p>
        </div>
        {unreadCount > 0 && (
          <div className={styles.headerActions}>
            <button type="button" className="btn btn-outline" onClick={markAllAsRead}>Mark all as read</button>
          </div>
        )}
      </div>

      <div className={styles.panel}>
        {notifications.length === 0 ? (
          <div className={pageStyles.emptyBlock}>
            <Bell size={30} strokeWidth={1.5} />
            <p>No notifications yet.</p>
          </div>
        ) : (
          <ul className={pageStyles.list}>
            {notifications.map((n) => {
              const Icon = ICONS[n.type] || Bell;
              return (
                <li key={n.id} className={n.read ? '' : pageStyles.unread}>
                  <span className={pageStyles.iconWrap}><Icon size={17} strokeWidth={1.8} /></span>
                  <div className={pageStyles.body}>
                    <p className={pageStyles.title}>{n.title}</p>
                    <p className={pageStyles.message}>{n.message}</p>
                    <p className={pageStyles.time}>{formatDateTime(n.time)}</p>
                  </div>
                  {!n.read && (
                    <button type="button" className={pageStyles.markReadBtn} onClick={() => markAsRead(n.id)}>
                      Mark as read
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
