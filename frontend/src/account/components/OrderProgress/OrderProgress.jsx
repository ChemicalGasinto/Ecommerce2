import { Check } from 'lucide-react';
import { ORDER_STAGES } from '../../data/customerData';
import styles from './OrderProgress.module.css';

export default function OrderProgress({ stageIndex, cancelled = false, compact = false }) {
  if (cancelled) {
    return <p className={styles.cancelledNote}>This order was cancelled.</p>;
  }

  return (
    <ol className={`${styles.tracker} ${compact ? styles.compact : ''}`}>
      {ORDER_STAGES.map((stage, i) => {
        const done = i < stageIndex;
        const current = i === stageIndex;
        return (
          <li
            key={stage}
            className={`${styles.step} ${done ? styles.done : ''} ${current ? styles.current : ''}`}
          >
            <span className={styles.dot}>{done ? <Check size={12} strokeWidth={3} /> : null}</span>
            <span className={styles.stepLabel}>{stage}</span>
          </li>
        );
      })}
    </ol>
  );
}
