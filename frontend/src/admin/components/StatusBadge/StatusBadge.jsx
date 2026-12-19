import styles from './StatusBadge.module.css';

// Maps a wide vocabulary of statuses used across the admin dashboard to one
// of five visual tones, so any new status string still renders sensibly.
const TONE_MAP = {
  active: 'green', delivered: 'green', approved: 'green', completed: 'green',
  paid: 'green', 'in stock': 'green', responded: 'green', confirmed: 'green',
  pending: 'amber', processing: 'amber', packed: 'amber', shipped: 'amber',
  'out for delivery': 'amber', 'under review': 'amber', 'low stock': 'amber',
  draft: 'amber', 'pending approval': 'amber',
  cancelled: 'red', rejected: 'red', 'out of stock': 'red', failed: 'red',
  suspended: 'red', refunded: 'red', hidden: 'red',
  archived: 'grey', inactive: 'grey',
};

export default function StatusBadge({ status }) {
  const tone = TONE_MAP[String(status).toLowerCase()] || 'blue';
  return <span className={`${styles.badge} ${styles[tone]}`}>{status}</span>;
}
