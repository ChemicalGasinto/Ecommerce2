import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, PackageSearch } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import OrderProgress from '../components/OrderProgress/OrderProgress';
import { currentOrders, getOrderById } from '../data/customerData';
import { formatCurrency, formatDate } from '../utils/format';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './TrackOrderPage.module.css';

export default function TrackOrderPage() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(currentOrders[0] ? getOrderById(currentOrders[0].id) : null);
  const [error, setError] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim().toUpperCase();
    if (!trimmed) return;
    const order = getOrderById(trimmed) || getOrderById(`ORD-${trimmed}`);
    if (order) {
      setResult(order);
      setError('');
    } else {
      setResult(null);
      setError(`We couldn't find an order matching "${query}".`);
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Track Order</h1>
          <p className={styles.pageSubtitle}>Enter your order number to see live tracking updates.</p>
        </div>
      </div>

      <form className={pageStyles.searchForm} onSubmit={handleSearch}>
        <Search size={18} className={pageStyles.searchIcon} />
        <input
          type="text"
          placeholder="e.g. ORD-58244"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Order number"
        />
        <button type="submit" className="btn btn-blue">Track</button>
      </form>

      {error && <p className={pageStyles.errorNote}>{error}</p>}

      {result ? (
        <div className={`${styles.panel} ${styles.sectionGap}`}>
          <div className={styles.panelHeader}>
            <div>
              <span className={styles.panelTitle}>{result.id}</span>
              <p className={styles.panelSubtitle}>Placed {formatDate(result.date)}</p>
            </div>
            <StatusBadge status={result.status} />
          </div>

          <div className={pageStyles.orderSummary}>
            <img src={result.product?.image} alt={result.product?.name} className={pageStyles.orderImg} />
            <div>
              <p className={pageStyles.orderName}>{result.product?.name}</p>
              <p className={pageStyles.orderMeta}>
                Qty {result.quantity} · {formatCurrency(result.total)}
                {result.estimatedDelivery ? ` · Est. ${result.estimatedDelivery}` : ''}
              </p>
            </div>
            <Link to={`/account/orders/${result.id}`} className="btn btn-outline">View Details</Link>
          </div>

          <div className={pageStyles.trackerWrap}>
            <OrderProgress stageIndex={result.stageIndex ?? 5} cancelled={result.status === 'Cancelled'} />
          </div>
        </div>
      ) : (
        !error && (
          <div className={`${styles.panel} ${styles.sectionGap}`}>
            <p className={styles.emptyState}>
              <PackageSearch size={28} style={{ marginBottom: 8, color: 'var(--color-ink-soft)' }} /><br />
              Search for an order above, or browse{' '}
              <Link to="/account/orders" className={styles.linkBtn} style={{ display: 'inline-flex' }}>all your orders</Link>.
            </p>
          </div>
        )
      )}

      {currentOrders.length > 0 && (
        <div className={pageStyles.quickList}>
          <p className={pageStyles.quickListLabel}>Or pick an active order:</p>
          <div className={pageStyles.quickListRow}>
            {currentOrders.map((o) => (
              <button key={o.id} type="button" className={pageStyles.quickChip} onClick={() => { setResult(getOrderById(o.id)); setError(''); setQuery(o.id); }}>
                {o.id}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
