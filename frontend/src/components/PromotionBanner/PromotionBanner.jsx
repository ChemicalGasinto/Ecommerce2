import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { findProduct } from '../../data/products';
import styles from './PromotionBanner.module.css';

const getTargetTime = () => {
  const target = new Date();
  target.setHours(target.getHours() + 26, target.getMinutes() + 40, 0, 0);
  return target;
};

const useCountdown = () => {
  const [target] = useState(getTargetTime);
  const [remaining, setRemaining] = useState(() => Math.max(0, target - new Date()));

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(Math.max(0, target - new Date()));
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  const totalSeconds = Math.floor(remaining / 1000);
  return {
    hours: String(Math.floor(totalSeconds / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0'),
    seconds: String(totalSeconds % 60).padStart(2, '0'),
  };
};

export default function PromotionBanner() {
  const { hours, minutes, seconds } = useCountdown();
  const product = findProduct('p-010');

  return (
    <section className={styles.section}>
      <div className={`${styles.banner} container`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>Limited time</span>
          <h2 className={styles.title}>Special Deals This Week</h2>
          <p className={styles.subtitle}>Save more on selected products before the timer runs out.</p>

          <div className={styles.countdown} role="timer" aria-label="Time remaining on this deal">
            {[
              { label: 'Hours', value: hours },
              { label: 'Minutes', value: minutes },
              { label: 'Seconds', value: seconds },
            ].map((unit) => (
              <div className={styles.countUnit} key={unit.label}>
                <span className={styles.countValue}>{unit.value}</span>
                <span className={styles.countLabel}>{unit.label}</span>
              </div>
            ))}
          </div>

          <Link to="/products?filter=deals" className={styles.cta}>
            Shop the deals
          </Link>
        </div>

        <div className={styles.productWrap}>
          <div className={styles.productCard}>
            <span className={styles.discountTag}>
              -{Math.round(100 - (product.price / product.previousPrice) * 100)}%
            </span>
            <img src={product.image} alt={product.name} className={styles.productImg} />
            <div className={styles.productMeta}>
              <span className={styles.productName}>{product.name}</span>
              <span className={styles.priceRow}>
                <span className={styles.newPrice}>${product.price.toFixed(2)}</span>
                <span className={styles.oldPrice}>${product.previousPrice.toFixed(2)}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
