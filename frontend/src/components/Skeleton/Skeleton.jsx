import styles from './Skeleton.module.css';

/**
 * A single shimmering placeholder block. Compose these to build skeleton
 * versions of real UI (see ProductCardSkeleton) so loading states match
 * the shape of the content that's about to appear.
 */
export default function Skeleton({ width, height, radius, className = '', style = {} }) {
  return (
    <span
      className={`${styles.skeleton} ${className}`}
      style={{ width, height, borderRadius: radius, ...style }}
    />
  );
}
