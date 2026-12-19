import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../data/products';
import styles from './CategoriesPage.module.css';

export default function CategoriesPage() {
  return (
    <div className={`${styles.page} container`}>
      <h1 className={styles.title}>Shop by Category</h1>
      <p className={styles.subtitle}>Browse the full catalog, organized the way you shop.</p>

      <div className={styles.grid}>
        {categories.map((cat) => (
          <Link to={`/products?category=${cat.id}`} key={cat.id} className={styles.card}>
            <div className={styles.imgWrap}>
              <img src={cat.image} alt="" className={styles.img} loading="lazy" />
            </div>
            <div className={styles.meta}>
              <h2 className={styles.name}>{cat.name}</h2>
              <p className={styles.count}>{cat.count} products</p>
            </div>
            <span className={styles.cta}>
              View category
              <ArrowUpRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
