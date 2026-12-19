import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import QuickViewModal from '../components/QuickView/QuickViewModal';
import { products, categories } from '../data/products';
import styles from './ProductsPage.module.css';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCategory = searchParams.get('category') || '';
  const activeFilter = searchParams.get('filter') || '';
  const searchQuery = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'featured';

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const filtered = useMemo(() => {
    let list = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q)
      );
    }

    if (activeCategory) {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (activeFilter === 'new') list = list.filter((p) => p.tags.includes('new'));
    if (activeFilter === 'best-seller') list = list.filter((p) => p.tags.includes('best-seller'));
    if (activeFilter === 'deals') list = list.filter((p) => p.previousPrice);

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list = [...list].reverse();
        break;
      default:
        break;
    }

    return list;
  }, [searchQuery, activeCategory, activeFilter, sort]);

  const activeCategoryName = categories.find((c) => c.id === activeCategory)?.name;

  return (
    <div className={`${styles.page} container`}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>
            {searchQuery
              ? `Results for “${searchQuery}”`
              : activeCategoryName || (activeFilter === 'new' ? 'New Arrivals' : activeFilter === 'best-seller' ? 'Best Sellers' : activeFilter === 'deals' ? 'This Week\u2019s Deals' : 'All Products')}
          </h1>
          <p className={styles.count}>{filtered.length} products</p>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.filterToggle}
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
          <select
            className={styles.sortSelect}
            value={sort}
            onChange={(e) => setParam('sort', e.target.value)}
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.layout}>
        <aside className={`${styles.sidebar} ${filtersOpen ? styles.sidebarOpen : ''}`}>
          <div className={styles.sidebarHeader}>
            <h2>Categories</h2>
            <button
              type="button"
              className={styles.closeFilters}
              onClick={() => setFiltersOpen(false)}
              aria-label="Close filters"
            >
              <X size={18} />
            </button>
          </div>
          <ul className={styles.categoryList}>
            <li>
              <button
                type="button"
                className={!activeCategory ? styles.categoryActive : ''}
                onClick={() => setParam('category', '')}
              >
                All Products
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  className={activeCategory === cat.id ? styles.categoryActive : ''}
                  onClick={() => setParam('category', cat.id)}
                >
                  {cat.name}
                  <span>{cat.count}</span>
                </button>
              </li>
            ))}
          </ul>

          <h2 className={styles.filterHeading}>Quick filters</h2>
          <ul className={styles.categoryList}>
            {[
              { key: 'new', label: 'New Arrivals' },
              { key: 'best-seller', label: 'Best Sellers' },
              { key: 'deals', label: 'On Sale' },
            ].map((f) => (
              <li key={f.key}>
                <button
                  type="button"
                  className={activeFilter === f.key ? styles.categoryActive : ''}
                  onClick={() => setParam('filter', activeFilter === f.key ? '' : f.key)}
                >
                  {f.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.results}>
          {filtered.length > 0 ? (
            <ProductGrid products={filtered} onQuickView={setQuickViewProduct} />
          ) : (
            <div className={styles.empty}>
              <p>No products match these filters yet.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSearchParams({})}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
}
