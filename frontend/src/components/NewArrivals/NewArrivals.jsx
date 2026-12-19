import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProductGrid from '../ProductGrid/ProductGrid';
import { productsByTag } from '../../data/products';
import styles from './NewArrivals.module.css';

export default function NewArrivals({ onQuickView }) {
  const items = productsByTag('new');

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>Just landed</span>
            <h2 className={styles.title}>New Arrivals</h2>
            <p className={styles.subtitle}>Fresh pieces added to the showroom this week.</p>
          </div>
          <Link to="/products?filter=new" className={styles.viewAll}>
            View all new arrivals
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <ProductGrid products={items} rail onQuickView={onQuickView} />
      </div>
    </section>
  );
}
