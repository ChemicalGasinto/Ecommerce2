import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductCardSkeleton from '../../components/ProductCard/ProductCardSkeleton';
import { useSimulatedLoading } from '../../hooks/useSimulatedLoading';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './GridPage.module.css';

export default function WishlistPage() {
  const { items } = useWishlist();
  const wishlistProducts = items
    .map((item) => products.find((p) => p.id === item.id))
    .filter(Boolean);
  const isLoading = useSimulatedLoading([items.length]);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Wishlist</h1>
          <p className={styles.pageSubtitle}>
            {wishlistProducts.length} saved product{wishlistProducts.length === 1 ? '' : 's'}.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className={pageStyles.grid}>
          {Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={`skeleton-${i}`} />)}
        </div>
      ) : wishlistProducts.length === 0 ? (
        <div className={styles.panel}>
          <div className={pageStyles.emptyBlock}>
            <Heart size={32} strokeWidth={1.5} />
            <p>Nothing saved yet. Tap the heart icon on any product to add it here.</p>
            <Link to="/products" className="btn btn-blue">Shop Products</Link>
          </div>
        </div>
      ) : (
        <div className={pageStyles.grid}>
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
