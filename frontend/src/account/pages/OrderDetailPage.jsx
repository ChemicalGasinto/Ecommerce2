import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Truck } from 'lucide-react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import OrderProgress from '../components/OrderProgress/OrderProgress';
import { getOrderById } from '../data/customerData';
import { formatCurrency, formatDate } from '../utils/format';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './OrderDetailPage.module.css';

export default function OrderDetailPage() {
  const { id } = useParams();
  const { customer } = useCustomerAuth();
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className={styles.panel}>
        <p className={styles.emptyState}>
          We couldn't find that order. <Link to="/account/orders" className={styles.linkBtn}>Back to My Orders</Link>
        </p>
      </div>
    );
  }

  const cancelled = order.status === 'Cancelled';
  const address = customer?.defaultAddress;

  return (
    <div>
      <Link to="/account/orders" className={pageStyles.backLink}>
        <ArrowLeft size={15} /> Back to My Orders
      </Link>

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>{order.id}</h1>
          <p className={styles.pageSubtitle}>Placed on {formatDate(order.date)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Timeline */}
      <div className={`${styles.panel} ${pageStyles.timelinePanel}`}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Order Timeline</span>
        </div>
        <div className={pageStyles.timelineBody}>
          <OrderProgress stageIndex={order.stageIndex ?? 5} cancelled={cancelled} />
        </div>
      </div>

      <div className={`${styles.twoColGrid} ${styles.sectionGap}`}>
        {/* Product + pricing */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Order Items</span>
          </div>
          <div className={pageStyles.productRow}>
            <img src={order.product?.image} alt={order.product?.name} className={pageStyles.productImg} />
            <div className={pageStyles.productInfo}>
              <p className={pageStyles.productName}>{order.product?.name}</p>
              <p className={pageStyles.productSpec}>{order.product?.spec}</p>
              <p className={pageStyles.productQty}>Qty {order.quantity} · {formatCurrency(order.product?.price)} each</p>
            </div>
            <span className={pageStyles.productTotal}>{formatCurrency(order.subtotal)}</span>
          </div>

          <div className={pageStyles.summary}>
            <div className={pageStyles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className={pageStyles.summaryRow}>
              <span>Delivery fee</span>
              <span>{order.deliveryFee === 0 ? 'Free' : formatCurrency(order.deliveryFee)}</span>
            </div>
            {order.discount > 0 && (
              <div className={pageStyles.summaryRow}>
                <span>Discount</span>
                <span className={pageStyles.discountValue}>-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className={`${pageStyles.summaryRow} ${pageStyles.summaryTotal}`}>
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
            <div className={pageStyles.summaryRow}>
              <span>Payment status</span>
              <StatusBadge status={order.paymentStatus} />
            </div>
          </div>
        </div>

        {/* Shipping */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Delivery Information</span>
          </div>
          <div className={pageStyles.shippingBody}>
            <div className={pageStyles.shippingRow}>
              <MapPin size={16} className={pageStyles.shippingIcon} />
              <div>
                <p className={pageStyles.shippingLabel}>Shipping address</p>
                {address ? (
                  <p className={pageStyles.shippingValue}>
                    {address.label} — {address.line1}{address.line2 ? `, ${address.line2}` : ''}<br />
                    {address.city}, {address.state} {address.zip}<br />
                    {address.country}
                  </p>
                ) : (
                  <p className={pageStyles.shippingValue}>No address on file.</p>
                )}
              </div>
            </div>
            <div className={pageStyles.shippingRow}>
              <Truck size={16} className={pageStyles.shippingIcon} />
              <div>
                <p className={pageStyles.shippingLabel}>Delivery estimate</p>
                <p className={pageStyles.shippingValue}>
                  {cancelled ? 'Order cancelled' : order.estimatedDelivery || (order.status === 'Delivered' ? 'Delivered' : 'Calculating')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
