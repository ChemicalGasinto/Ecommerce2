import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Printer } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import EmptyState from '../components/EmptyState/EmptyState';
import Pagination from '../components/Pagination/Pagination';
import { useToast } from '../components/Toast/ToastContext';
import { orders, getCustomerById } from '../data/adminData';
import { printOrderLabel } from '../utils/printOrderLabel';
import styles from '../styles/AdminPage.module.css';

const PAGE_SIZE = 8;
const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];
const PAYMENT_OPTIONS = ['Paid', 'Pending', 'Failed', 'Refunded'];

export default function OrdersAdminPage() {
  const { notify } = useToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [page, setPage] = useState(1);

  const handlePrintLabel = (order) => {
    const opened = printOrderLabel(order, getCustomerById(order.customerId));
    if (!opened) {
      notify('Please allow pop-ups to print the order label.', 'error');
    }
  };

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const q = search.toLowerCase();
      const matchesSearch = o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q);
      const matchesStatus = !statusFilter || o.status === statusFilter;
      const matchesPayment = !paymentFilter || o.paymentStatus === paymentFilter;
      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [search, statusFilter, paymentFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Orders</h1>
          <p className={styles.pageSubtitle}>{orders.length} total orders</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} />
          <input
            type="search"
            placeholder="Search order ID or customer..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <select className={styles.selectFilter} value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select className={styles.selectFilter} value={paymentFilter} onChange={(e) => { setPaymentFilter(e.target.value); setPage(1); }}>
          <option value="">All payment statuses</option>
          {PAYMENT_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className={styles.panel}>
        {pageItems.length === 0 ? (
          <EmptyState title="No orders found" description="Try adjusting your search or filters." />
        ) : (
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Products</th>
                  <th>Value</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((o) => (
                  <tr key={o.id}>
                    <td className={`${styles.cellPrimary} ${styles.cellMono}`}>{o.id}</td>
                    <td>{o.customer}</td>
                    <td className={styles.cellMuted}>{o.products.join(', ')}</td>
                    <td className={styles.cellMono}>${o.value.toFixed(2)}</td>
                    <td><StatusBadge status={o.paymentStatus} /></td>
                    <td><StatusBadge status={o.status} /></td>
                    <td className={styles.cellMuted}>{o.date}</td>
                    <td>
                      <div className={styles.rowActions}>
                        <button
                          type="button"
                          className={styles.iconAction}
                          onClick={() => handlePrintLabel(o)}
                          title="Print order label"
                          aria-label={`Print label for ${o.id}`}
                        >
                          <Printer size={14} />
                        </button>
                        <Link to={`/admin/orders/${o.id}`} className={styles.iconAction} aria-label={`View order ${o.id}`}>
                          <Eye size={14} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination page={page} totalPages={totalPages} onChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>
    </div>
  );
}
