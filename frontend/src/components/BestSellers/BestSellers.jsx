import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame } from 'lucide-react';
import ProductGrid from '../ProductGrid/ProductGrid';
import { productsByTag } from '../../data/products';
import styles from './BestSellers.module.css';

export default function BestSellers({ onQuickView }) {
  const items = [...productsByTag('best-seller')].sort((a, b) => b.sold - a.sold);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              <Flame size={13} />
              Top performers
            </span>
            <h2 className={styles.title}>Best Sellers</h2>
            <p className={styles.subtitle}>Ranked by units sold in the last 30 days.</p>
          </div>
          <Link to="/products?filter=best-seller" className={styles.viewAll}>
            View All Best Sellers
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <ProductGrid products={items} rail rankOffset={1} onQuickView={onQuickView} />
      </div>
    </section>
  );
}
