import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import styles from './StatCard.module.css';

export default function StatCard({ icon: Icon, label, value, change, comparisonLabel = 'vs previous period' }) {
  const isPositive = change === undefined || change === null ? null : change >= 0;

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        {Icon && (
          <span className={styles.iconWrap}>
            <Icon size={17} strokeWidth={1.8} />
          </span>
        )}
      </div>
      <p className={styles.value}>{value}</p>
      {isPositive !== null && (
        <p className={`${styles.change} ${isPositive ? styles.up : styles.down}`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(change)}%
          <span className={styles.comparison}>{comparisonLabel}</span>
        </p>
      )}
    </div>
  );
}
