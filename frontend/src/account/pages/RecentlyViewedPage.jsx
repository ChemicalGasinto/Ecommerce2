import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductCardSkeleton from '../../components/ProductCard/ProductCardSkeleton';
import { useSimulatedLoading } from '../../hooks/useSimulatedLoading';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './GridPage.module.css';

export default function RecentlyViewedPage() {
  const { ids } = useRecentlyViewed();
  const viewedProducts = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const isLoading = useSimulatedLoading([ids.length]);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Recently Viewed</h1>
          <p className={styles.pageSubtitle}>Products you've looked at recently.</p>
        </div>
      </div>

      {isLoading ? (
        <div className={pageStyles.grid}>
          {Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={`skeleton-${i}`} />)}
        </div>
      ) : viewedProducts.length === 0 ? (
        <div className={styles.panel}>
          <div className={pageStyles.emptyBlock}>
            <Eye size={32} strokeWidth={1.5} />
            <p>Products you view will show up here.</p>
            <Link to="/products" className="btn btn-blue">Shop Products</Link>
          </div>
        </div>
      ) : (
        <div className={pageStyles.grid}>
          {viewedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
