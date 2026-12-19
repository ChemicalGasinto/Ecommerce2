import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { customerReviews } from '../data/customerData';
import { products } from '../../data/products';
import { formatDate } from '../utils/format';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './ReviewsPage.module.css';

export default function ReviewsPage() {
  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Reviews</h1>
          <p className={styles.pageSubtitle}>Reviews you've left on products you've purchased.</p>
        </div>
      </div>

      {customerReviews.length === 0 ? (
        <div className={styles.panel}>
          <p className={styles.emptyState}>You haven't written any reviews yet.</p>
        </div>
      ) : (
        <div className={pageStyles.list}>
          {customerReviews.map((review) => {
            const product = products.find((p) => p.id === review.productId);
            return (
              <div key={review.id} className={styles.panel}>
                <div className={pageStyles.reviewRow}>
                  <Link to={`/product/${product?.id}`}>
                    <img src={product?.image} alt={product?.name} className={pageStyles.reviewImg} />
                  </Link>
                  <div className={pageStyles.reviewBody}>
                    <div className={pageStyles.reviewHead}>
                      <Link to={`/product/${product?.id}`} className={pageStyles.reviewProductName}>{product?.name}</Link>
                      <span className={styles.cellMuted}>{formatDate(review.date)}</span>
                    </div>
                    <div className={pageStyles.stars}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill={i < review.rating ? 'var(--color-amber)' : 'none'} stroke="var(--color-amber)" />
                      ))}
                    </div>
                    <p className={pageStyles.reviewText}>{review.review}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
