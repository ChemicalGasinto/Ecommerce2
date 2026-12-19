import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../ProductCard/ProductCard';
import ProductCardSkeleton from '../ProductCard/ProductCardSkeleton';
import { useSimulatedLoading } from '../../hooks/useSimulatedLoading';
import styles from './ProductGrid.module.css';

/**
 * Renders products either as a responsive CSS grid, or — when `rail` is set —
 * as a horizontally scrollable rail with desktop nav arrows (and native swipe
 * on touch devices). Shows skeleton cards briefly while "loading" (this
 * app's data is local/static, but the loading UX should still look and feel
 * like a real API-backed page).
 */
export default function ProductGrid({ products, rail = false, rankOffset, onQuickView }) {
  const scrollerRef = useRef(null);
  const isLoading = useSimulatedLoading([products]);

  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: 'smooth' });
  };

  const skeletonCount = Math.min(products.length || 8, rail ? 6 : 12);

  if (rail) {
    return (
      <div className={styles.railWrap}>
        <button
          type="button"
          className={`${styles.railArrow} ${styles.railArrowLeft}`}
          onClick={() => scrollBy(-1)}
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>
        <div className={`${styles.rail} scroll-rail`} ref={scrollerRef}>
          {isLoading
            ? Array.from({ length: skeletonCount }).map((_, i) => (
                <div className={styles.railItem} key={`skeleton-${i}`}>
                  <ProductCardSkeleton />
                </div>
              ))
            : products.map((product, i) => (
                <div className={styles.railItem} key={product.id}>
                  <ProductCard
                    product={product}
                    rank={rankOffset ? rankOffset + i : undefined}
                    onQuickView={onQuickView}
                  />
                </div>
              ))}
        </div>
        <button
          type="button"
          className={`${styles.railArrow} ${styles.railArrowRight}`}
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {isLoading
        ? Array.from({ length: skeletonCount }).map((_, i) => <ProductCardSkeleton key={`skeleton-${i}`} />)
        : products.map((product) => (
            <ProductCard product={product} key={product.id} onQuickView={onQuickView} />
          ))}
    </div>
  );
}
