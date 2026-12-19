import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Minus, Plus, ShieldCheck, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import { findProduct, productsByCategory } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import QuickViewModal from '../components/QuickView/QuickViewModal';
import styles from './ProductDetailPage.module.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = findProduct(id);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { trackView } = useRecentlyViewed();
  const [qty, setQty] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    if (product) trackView(product.id);
  }, [product, trackView]);

  if (!product) {
    return (
      <div className={`${styles.notFound} container`}>
        <h1>Product not found</h1>
        <p>We couldn&apos;t find the product you were looking for.</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/products')}>
          Browse products
        </button>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock === 0;
  const related = productsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);
  const discountPct = product.previousPrice
    ? Math.round(100 - (product.price / product.previousPrice) * 100)
    : null;

  return (
    <div className={`${styles.page} container`}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={13} />
        <Link to="/products">Products</Link>
        <ChevronRight size={13} />
        <span>{product.name}</span>
      </nav>

      <div className={styles.grid}>
        <div className={styles.imageColumn}>
          <div className={styles.mainImage}>
            <img src={product.image} alt={product.name} />
            {discountPct && <span className={styles.discountBadge}>-{discountPct}%</span>}
          </div>
        </div>

        <div className={styles.infoColumn}>
          <p className={styles.spec}>{product.spec}</p>
          <h1 className={styles.name}>{product.name}</h1>

          <div className={styles.ratingRow}>
            <span className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={15}
                  fill={i < Math.round(product.rating) ? 'var(--color-amber)' : 'none'}
                  stroke="var(--color-amber)"
                />
              ))}
            </span>
            <span className={styles.ratingValue}>{product.rating}</span>
            <span className={styles.reviewCount}>({product.reviews.toLocaleString()} reviews)</span>
            <span className={styles.soldCount}>· {product.sold.toLocaleString()} sold</span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
            {product.previousPrice && (
              <span className={styles.previousPrice}>${product.previousPrice.toFixed(2)}</span>
            )}
          </div>

          <p className={outOfStock ? styles.noStock : styles.inStock}>
            {outOfStock ? 'Currently unavailable' : `${product.stock} in stock — ships within 2 days`}
          </p>

          <div className={styles.qtyRow}>
            <span className={styles.qtyLabel}>Quantity</span>
            <div className={styles.qtyControls}>
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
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
              onClick={() => addToCart(product, qty)}
            >
              <ShoppingCart size={17} />
              Add to cart
            </button>
            <button
              type="button"
              className={styles.buyNowBtn}
              disabled={outOfStock}
              onClick={() => {
                addToCart(product, qty);
                navigate('/checkout');
              }}
            >
              Buy Now
            </button>
            <button
              type="button"
              className={`${styles.wishBtn} ${wishlisted ? styles.wishlisted : ''}`}
              onClick={() => toggleWishlist(product)}
              aria-pressed={wishlisted}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <ul className={styles.trustList}>
            <li>
              <ShieldCheck size={16} />
              Secure checkout, buyer protection included
            </li>
            <li>
              <Truck size={16} />
              Free shipping on orders over $50
            </li>
            <li>
              <RotateCcw size={16} />
              30-day easy returns
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles.relatedTitle}>You might also like</h2>
          <ProductGrid products={related} onQuickView={setQuickViewProduct} />
        </section>
      )}

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
}
