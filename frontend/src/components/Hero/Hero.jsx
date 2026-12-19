import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { findProduct } from '../../data/products';
import styles from './Hero.module.css';

export default function Hero() {
  const feature = findProduct('p-001');
  const side1 = findProduct('p-002');
  const side2 = findProduct('p-006');

  return (
    <section className={styles.hero}>
      <div className={`${styles.inner} container`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            <Sparkles size={14} />
            New arrivals dropping weekly
          </span>
          <h1 className={styles.headline}>
            Furniture
            <br />
            you&apos;ll love living with.
          </h1>
          <p className={styles.subhead}>
            Thoughtfully made sofas, tables and storage for every room —
            solid materials, honest craftsmanship, delivered to your door.
          </p>
          <div className={styles.ctaRow}>
            <Link to="/products" className="btn btn-primary">
              Shop Now
            </Link>
            <Link to="/products" className="btn btn-outline">
              Explore Products
            </Link>
          </div>
          <p className={styles.trust}>
            <ShieldCheck size={16} />
            White-glove delivery available · 30-day returns
          </p>
        </div>

        <div className={styles.visual}>
          <span className={styles.promoBadge}>Up to 40% off this week</span>

          <div className={styles.shelf}>
            <div className={styles.featureCard}>
              <img src={feature.image} alt={feature.name} className={styles.featureImg} />
              <div className={styles.featureMeta}>
                <span className={styles.featureName}>{feature.name}</span>
                <span className={styles.featurePrice}>${feature.price.toFixed(2)}</span>
              </div>
            </div>

            <div className={styles.stackedCard}>
              <img src={side1.image} alt={side1.name} className={styles.stackedImg} />
              <div className={styles.stackedMeta}>
                <span className={styles.stackedName}>{side1.name}</span>
                <span className={styles.stars}>★ {side1.rating}</span>
              </div>
            </div>

            <div className={styles.stackedCard}>
              <img src={side2.image} alt={side2.name} className={styles.stackedImg} />
              <div className={styles.stackedMeta}>
                <span className={styles.stackedName}>{side2.name}</span>
                <span className={styles.stars}>★ {side2.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
