import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import styles from './ProductCard.module.css';

const formatPrice = (value) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export default function ProductCard({ product, rank, onQuickView, compact = false }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 15;
  const discountPct = product.previousPrice
    ? Math.round(100 - (product.price / product.previousPrice) * 100)
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
    navigate('/checkout');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    onQuickView?.(product);
  };

  return (
    <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
      <Link to={`/product/${product.id}`} className={styles.imageLink} aria-label={product.name}>
        <div className={styles.imageWrap}>
          <img src={product.image} alt={product.name} loading="lazy" className={styles.image} />

          <div className={styles.badges}>
            {rank && <span className={styles.rankBadge}>#{rank}</span>}
            {product.tags?.includes('new') && <span className={styles.newBadge}>New</span>}
            {discountPct && <span className={styles.discountBadge}>-{discountPct}%</span>}
          </div>

          <button
            type="button"
            className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ''}`}
            onClick={handleWishlist}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={17} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>

          {onQuickView && (
            <button type="button" className={styles.quickViewBtn} onClick={handleQuickView}>
              <Eye size={15} />
              Quick view
            </button>
          )}

          {outOfStock && <div className={styles.outOfStockOverlay}>Out of stock</div>}
        </div>
      </Link>

      <div className={styles.info}>
        <p className={styles.spec}>{product.spec}</p>
        <Link to={`/product/${product.id}`} className={styles.nameLink}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>

        <div className={styles.ratingRow}>
          <span className={styles.stars}>
            <Star size={13} fill="var(--color-amber)" stroke="var(--color-amber)" />
            {product.rating}
          </span>
          <span className={styles.reviewCount}>({product.reviews.toLocaleString()})</span>
          {product.sold && (
            <span className={styles.soldCount}>· {product.sold.toLocaleString()} sold</span>
          )}
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          {product.previousPrice && (
            <span className={styles.previousPrice}>{formatPrice(product.previousPrice)}</span>
          )}
        </div>

        <p className={`${styles.stockStatus} ${lowStock ? styles.lowStock : ''} ${outOfStock ? styles.noStock : ''}`}>
          {outOfStock ? 'Currently unavailable' : lowStock ? `Only ${product.stock} left` : 'In stock'}
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.addToCartBtn}
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label="Add to cart"
          >
            <ShoppingCart size={16} />
            <span>Add to cart</span>
          </button>
          <button
            type="button"
            className={styles.buyNowBtn}
            onClick={handleBuyNow}
            disabled={outOfStock}
            aria-label="Buy now"
          >
            <span>Buy Now</span>
          </button>
        </div>
      </div>
    </article>
  );
}
