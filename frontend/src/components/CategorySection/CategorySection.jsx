import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../../data/products';
import styles from './CategorySection.module.css';

export default function CategorySection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>Browse</span>
            <h2 className={styles.title}>Shop by category</h2>
          </div>
          <Link to="/categories" className={styles.viewAll}>
            View all categories
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className={styles.grid}>
          {categories.map((cat) => (
            <Link to={`/products?category=${cat.id}`} key={cat.id} className={styles.card}>
              <div className={styles.imgWrap}>
                <img src={cat.image} alt="" className={styles.img} loading="lazy" />
              </div>
              <div className={styles.meta}>
                <h3 className={styles.name}>{cat.name}</h3>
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
    </section>
  );
}
