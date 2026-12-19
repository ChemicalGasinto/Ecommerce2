import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import { allOrders, getOrderWithProduct } from '../data/customerData';
import { formatCurrency, formatDate } from '../utils/format';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './OrdersPage.module.css';

const FILTERS = ['All', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];

export default function OrdersPage() {
  const [filter, setFilter] = useState('All');

  const orders = useMemo(() => {
    const sorted = [...allOrders].sort((a, b) => new Date(b.date) - new Date(a.date));
    if (filter === 'All') return sorted;
    return sorted.filter((o) => o.status === filter);
  }, [filter]);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>My Orders</h1>
          <p className={styles.pageSubtitle}>{allOrders.length} orders placed with Fernwood.</p>
        </div>
      </div>

      <div className={pageStyles.filterRow}>
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`${pageStyles.chip} ${filter === f ? pageStyles.chipActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={styles.panel}>
        {orders.length === 0 ? (
          <p className={styles.emptyState}>No orders match this filter.</p>
        ) : (
          <>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const withProduct = getOrderWithProduct(order);
                    return (
                      <tr key={order.id}>
                        <td className={styles.cellPrimary}>{order.id}</td>
                        <td className={styles.cellMuted}>{formatDate(order.date)}</td>
                        <td>
                          <div className={styles.productCell}>
                            <img src={withProduct.product?.image} alt="" className={styles.productImg} />
                            <span>{withProduct.product?.name}{order.quantity > 1 ? ` ×${order.quantity}` : ''}</span>
                          </div>
                        </td>
                        <td className={styles.cellMono}>{formatCurrency(order.total)}</td>
                        <td><StatusBadge status={order.status} /></td>
                        <td>
                          <Link to={`/account/orders/${order.id}`} className={styles.linkBtn}>
                            View <ArrowRight size={13} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className={styles.cardList}>
              {orders.map((order) => {
                const withProduct = getOrderWithProduct(order);
                return (
                  <div key={order.id} className={styles.mobileCard}>
                    <div className={styles.mobileCardTop}>
                      <span className={styles.cellPrimary}>{order.id}</span>
                      <StatusBadge status={order.status} />
                    </div>
                    <div className={styles.productCell}>
                      <img src={withProduct.product?.image} alt="" className={styles.productImg} />
                      <span>{withProduct.product?.name}</span>
                    </div>
                    <div className={styles.mobileCardRow}>
                      <span>{formatDate(order.date)}</span>
                      <span className={styles.cellMono}>{formatCurrency(order.total)}</span>
                    </div>
                    <Link to={`/account/orders/${order.id}`} className={styles.linkBtn}>View order <ArrowRight size={13} /></Link>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
