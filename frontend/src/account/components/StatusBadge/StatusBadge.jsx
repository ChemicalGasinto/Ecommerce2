import styles from './StatusBadge.module.css';

const TONE_MAP = {
  delivered: 'green', completed: 'green', responded: 'green', paid: 'green',
  pending: 'amber', confirmed: 'amber', processing: 'amber', shipped: 'amber',
  'out for delivery': 'amber', 'under review': 'amber',
  cancelled: 'red', failed: 'red', unpaid: 'red',
};

export default function StatusBadge({ status }) {
  const tone = TONE_MAP[String(status).toLowerCase()] || 'blue';
  return <span className={`${styles.badge} ${styles[tone]}`}>{status}</span>;
}
