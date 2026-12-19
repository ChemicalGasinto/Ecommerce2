import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Star, Minus, Plus, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import styles from './QuickViewModal.module.css';

export default function QuickViewModal({ product, onClose }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock === 0;

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close quick view">
          <X size={18} />
        </button>

        <div className={styles.body}>
          <div className={styles.imageWrap}>
            <img src={product.image} alt={product.name} className={styles.image} />
          </div>

          <div className={styles.details}>
            <p className={styles.spec}>{product.spec}</p>
            <h2 className={styles.name}>{product.name}</h2>

            <div className={styles.ratingRow}>
              <Star size={14} fill="var(--color-amber)" stroke="var(--color-amber)" />
              <span>{product.rating}</span>
              <span className={styles.reviewCount}>({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.price}>${product.price.toFixed(2)}</span>
              {product.previousPrice && (
                <span className={styles.previousPrice}>${product.previousPrice.toFixed(2)}</span>
              )}
            </div>

            <p className={outOfStock ? styles.noStock : styles.inStock}>
              {outOfStock ? 'Currently unavailable' : `${product.stock} in stock`}
            </p>

            <div className={styles.qtyRow}>
              <span className={styles.qtyLabel}>Quantity</span>
              <div className={styles.qtyControls}>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.addBtn}
                disabled={outOfStock}
                onClick={() => {
                  addToCart(product, qty);
                  onClose();
                }}
              >
                <ShoppingCart size={16} />
                Add to cart
              </button>
              <button
                type="button"
                className={`${styles.wishBtn} ${wishlisted ? styles.wishlisted : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-pressed={wishlisted}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link to={`/product/${product.id}`} className={styles.fullDetails} onClick={onClose}>
              View full details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
