import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Package, CreditCard, Truck, Printer } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import { useToast } from '../components/Toast/ToastContext';
import { getOrderById, getCustomerById } from '../data/adminData';
import { printOrderLabel } from '../utils/printOrderLabel';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './OrderDetailAdminPage.module.css';

const STATUS_FLOW = ['Pending', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

export default function OrderDetailAdminPage() {
  const { id } = useParams();
  const { notify } = useToast();
  const order = getOrderById(id);
  const [status, setStatus] = useState(order?.status || 'Pending');

  if (!order) {
    return (
      <div>
        <Link to="/admin/orders" className={pageStyles.backLink}>
          <ArrowLeft size={15} />
          Back to orders
        </Link>
        <p className={styles.pageSubtitle}>Order not found.</p>
      </div>
    );
  }

  const customer = getCustomerById(order.customerId);
  const isCancelled = order.status === 'Cancelled';

  const handleUpdate = (newStatus) => {
    setStatus(newStatus);
    notify(`Order ${order.id} marked as ${newStatus}.`);
  };

  const handlePrintLabel = () => {
    const opened = printOrderLabel(order, customer);
    if (!opened) {
      notify('Please allow pop-ups to print the order label.', 'error');
    }
  };

  return (
    <div>
      <Link to="/admin/orders" className={pageStyles.backLink}>
        <ArrowLeft size={15} />
        Back to orders
      </Link>

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>{order.id}</h1>
          <p className={styles.pageSubtitle}>Placed on {order.date}</p>
        </div>
        <div className={styles.headerActions}>
          <StatusBadge status={order.paymentStatus} />
          <StatusBadge status={status} />
          <button type="button" className="btn btn-outline" onClick={handlePrintLabel}>
            <Printer size={15} /> Print Label
          </button>
        </div>
      </div>

      <div className={styles.twoColGrid}>
        <div>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>
                <Package size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                Order Items
              </span>
            </div>
            <ul className={pageStyles.itemList}>
              {order.products.map((product) => (
                <li key={product}>
                  <span>{product}</span>
                </li>
              ))}
            </ul>
            <div className={pageStyles.totalRow}>
              <span>Order value</span>
              <span className={styles.cellMono}>${order.value.toFixed(2)}</span>
            </div>
          </div>

          <div className={`${styles.panel} ${styles.sectionGap}`}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>
                <Truck size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                Update Order Status
              </span>
            </div>
            <div className={pageStyles.statusUpdater}>
              {isCancelled ? (
                <p className={styles.pageSubtitle}>This order was cancelled and cannot be progressed further.</p>
              ) : (
                <>
                  <div className={pageStyles.statusSteps}>
                    {STATUS_FLOW.map((s, i) => {
                      const currentIndex = STATUS_FLOW.indexOf(status);
                      const isDone = i <= currentIndex;
                      return (
                        <div key={s} className={`${pageStyles.step} ${isDone ? pageStyles.stepDone : ''}`}>
                          <span className={pageStyles.stepDot} />
                          <span>{s}</span>
                        </div>
                      );
                    })}
                  </div>
                  <select
                    className={styles.selectFilter}
                    value={status}
                    onChange={(e) => handleUpdate(e.target.value)}
                    style={{ marginTop: 16 }}
                  >
                    {STATUS_FLOW.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </div>
        </div>

        <div>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>
                <User size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                Customer
              </span>
            </div>
            <div className={pageStyles.customerBlock}>
              <p className={pageStyles.customerName}>
                {customer ? (
                  <Link to={`/admin/customers/${customer.id}`}>{customer.name}</Link>
                ) : (
                  order.customer
                )}
              </p>
              {customer && (
                <>
                  <p className={styles.cellMuted}>{customer.email}</p>
                  <p className={styles.cellMuted}>{customer.phone}</p>
                </>
              )}
            </div>
          </div>

          <div className={`${styles.panel} ${styles.sectionGap}`}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>
                <CreditCard size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                Delivery
              </span>
            </div>
            <div className={pageStyles.customerBlock}>
              <p className={styles.cellMuted}>{order.delivery}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
