import { Star, Quote } from 'lucide-react';
import { reviews } from '../../data/reviews';
import styles from './ReviewSection.module.css';

export default function ReviewSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Reviews</span>
          <h2 className={styles.title}>What customers are saying</h2>
          <p className={styles.subtitle}>Real feedback from real Fernwood shoppers.</p>
        </div>

        <div className={styles.grid}>
          {reviews.map((r) => (
            <article className={styles.card} key={r.id}>
              <Quote size={22} className={styles.quoteIcon} />
              <div className={styles.stars} aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < r.rating ? 'var(--color-amber)' : 'none'}
                    stroke="var(--color-amber)"
                  />
                ))}
              </div>
              <p className={styles.text}>&ldquo;{r.review}&rdquo;</p>
              <div className={styles.person}>
                <img src={r.avatar} alt="" className={styles.avatar} />
                <div>
                  <p className={styles.name}>{r.name}</p>
                  <p className={styles.product}>Purchased: {r.product}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
