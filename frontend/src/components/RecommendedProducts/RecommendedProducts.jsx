import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import styles from './RecommendedProducts.module.css';

const LABELS = {
  recommended: { text: 'Recommended', className: 'labelBlue' },
  popular: { text: 'Popular', className: 'labelAmber' },
  trending: { text: 'Trending', className: 'labelCoral' },
  'best-seller': { text: 'Customers Love This', className: 'labelGreen' },
};

const pickLabel = (tags) => {
  const priority = ['recommended', 'trending', 'best-seller', 'popular'];
  const tag = priority.find((t) => tags.includes(t));
  return LABELS[tag] || LABELS.recommended;
};

export default function RecommendedProducts() {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const items = products
    .filter((p) => p.tags.some((t) => ['recommended', 'popular', 'trending', 'best-seller'].includes(t)))
    .slice(0, 8);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Curated for you</span>
          <h2 className={styles.title}>Recommended For You</h2>
          <p className={styles.subtitle}>
            Based on your recent activity and shoppers with similar taste.
          </p>
        </div>

        <div className={styles.grid}>
          {items.map((product) => {
            const label = pickLabel(product.tags);
            const wishlisted = isWishlisted(product.id);
            return (
              <article className={styles.card} key={product.id}>
                <Link to={`/product/${product.id}`} className={styles.imageLink}>
                  <div className={styles.imageWrap}>
                    <img src={product.image} alt={product.name} loading="lazy" className={styles.image} />
                    <span className={`${styles.label} ${styles[label.className]}`}>{label.text}</span>
                    <button
                      type="button"
                      className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product);
                      }}
                      aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </Link>
                <div className={styles.info}>
                  <Link to={`/product/${product.id}`}>
                    <h3 className={styles.name}>{product.name}</h3>
                  </Link>
                  <div className={styles.metaRow}>
                    <span className={styles.stars}>
                      <Star size={12} fill="var(--color-amber)" stroke="var(--color-amber)" />
                      {product.rating}
                    </span>
                    <span className={styles.price}>${product.price.toFixed(2)}</span>
                  </div>
                  <button type="button" className={styles.addBtn} onClick={() => addToCart(product, 1)}>
                    <ShoppingCart size={14} />
                    Add to cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
