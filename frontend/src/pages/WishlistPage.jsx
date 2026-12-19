import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useSimulatedLoading } from '../hooks/useSimulatedLoading';
import Skeleton from '../components/Skeleton/Skeleton';
import styles from './WishlistPage.module.css';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const isLoading = useSimulatedLoading([items.length]);

  if (isLoading) {
    return (
      <div className={`${styles.page} container`}>
        <h1 className={styles.title}>Your Wishlist</h1>
        <div className={styles.grid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div className={styles.card} key={`skeleton-${i}`}>
              <Skeleton width="100%" height="0" style={{ paddingTop: '100%' }} radius="0" />
              <div className={styles.info}>
                <Skeleton width="80%" height="15px" />
                <Skeleton width="55%" height="12px" style={{ marginTop: 6 }} />
                <div className={styles.bottomRow}>
                  <Skeleton width="60px" height="18px" />
                  <Skeleton width="96px" height="30px" radius="999px" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={`${styles.emptyPage} container`}>
        <div className={styles.emptyIcon}>
          <Heart size={28} />
        </div>
        <h1>Your wishlist is empty</h1>
        <p>Save products you love here so you can find them again easily.</p>
        <Link to="/products" className="btn btn-primary">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className={`${styles.page} container`}>
      <h1 className={styles.title}>Your Wishlist</h1>
      <p className={styles.subtitle}>{items.length} saved item{items.length > 1 ? 's' : ''}</p>

      <div className={styles.grid}>
        {items.map((item) => (
          <div className={styles.card} key={item.id}>
            <button
              type="button"
              className={styles.removeBtn}
              onClick={() => removeFromWishlist(item.id)}
              aria-label={`Remove ${item.name} from wishlist`}
            >
              <X size={15} />
            </button>
            <Link to={`/product/${item.id}`} className={styles.imageLink}>
              <img src={item.image} alt={item.name} className={styles.image} />
            </Link>
            <div className={styles.info}>
              <Link to={`/product/${item.id}`} className={styles.name}>
                {item.name}
              </Link>
              <p className={styles.spec}>{item.spec}</p>
              <div className={styles.bottomRow}>
                <span className={styles.price}>${item.price.toFixed(2)}</span>
                <button type="button" className={styles.addBtn} onClick={() => addToCart(item, 1)}>
                  <ShoppingCart size={14} />
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
