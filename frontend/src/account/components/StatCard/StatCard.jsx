import styles from './StatCard.module.css';

export default function StatCard({ icon: Icon, label, value, tone = 'blue' }) {
  return (
    <div className={styles.card}>
      <div className={`${styles.iconWrap} ${styles[tone]}`}>
        <Icon size={19} strokeWidth={1.8} />
      </div>
      <div>
        <p className={styles.label}>{label}</p>
        <p className={styles.value}>{value}</p>
      </div>
    </div>
  );
}
