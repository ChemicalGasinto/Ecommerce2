import Skeleton from '../Skeleton/Skeleton';
import styles from './ProductCard.module.css';

export default function ProductCardSkeleton({ compact = false }) {
  return (
    <div className={`${styles.card} ${compact ? styles.compact : ''}`} aria-hidden="true">
      <div className={styles.imageWrap}>
        <Skeleton width="100%" height="100%" radius="0" />
      </div>
      <div className={styles.info}>
        <Skeleton width="40%" height="10px" />
        <Skeleton width="85%" height="15px" style={{ marginTop: 4 }} />
        <Skeleton width="55%" height="15px" style={{ marginTop: 2 }} />
        <Skeleton width="35%" height="12px" style={{ marginTop: 6 }} />
        <Skeleton width="45%" height="18px" style={{ marginTop: 8 }} />
        <div className={styles.actions}>
          <Skeleton width="100%" height="34px" radius="999px" />
          <Skeleton width="100%" height="34px" radius="999px" />
        </div>
      </div>
    </div>
  );
}
