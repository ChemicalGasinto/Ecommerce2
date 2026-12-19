import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { findProduct } from '../../data/products';
import ProductGrid from '../ProductGrid/ProductGrid';
import styles from './RecentlyViewedSection.module.css';

export default function RecentlyViewedSection() {
  const { ids } = useRecentlyViewed();
  const items = ids.map(findProduct).filter(Boolean);

  if (items.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pick up where you left off</span>
          <h2 className={styles.title}>Recently Viewed</h2>
        </div>
        <ProductGrid products={items} rail />
      </div>
    </section>
  );
}
