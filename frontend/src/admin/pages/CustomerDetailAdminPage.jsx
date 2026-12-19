import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, DollarSign, UserCheck, Ban, UserX } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import ConfirmModal from '../components/ConfirmModal/ConfirmModal';
import { useCustomers } from '../context/CustomersContext';
import { useToast } from '../components/Toast/ToastContext';
import { getOrdersByCustomer, adminReviews, specRequests, customerActivityFeed } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './CustomerDetailAdminPage.module.css';

const CONFIRM_COPY = {
  suspend: { title: 'Suspend this account?', confirmLabel: 'Suspend', body: 'will be temporarily blocked from signing in until reactivated.' },
  deactivate: { title: 'Deactivate this account?', confirmLabel: 'Deactivate', body: "will lose access to their account until it's reactivated." },
};

export default function CustomerDetailAdminPage() {
  const { id } = useParams();
  const { getCustomerById, approveCustomer, suspendCustomer, deactivateCustomer, reactivateCustomer } = useCustomers();
  const { notify } = useToast();
  const [confirmType, setConfirmType] = useState(null);
  const customer = getCustomerById(id);

  if (!customer) {
    return (
      <div>
        <Link to="/admin/customers" className={pageStyles.backLink}>
          <ArrowLeft size={15} />
          Back to customers
        </Link>
        <p className={styles.pageSubtitle}>Customer not found.</p>
      </div>
    );
  }

  const customerOrders = getOrdersByCustomer(customer.id);
  const customerReviews = adminReviews.filter((r) => r.customer === customer.name);
  const customerSpecs = specRequests.filter((s) => s.customer === customer.name);
  const customerActivity = customerActivityFeed.filter((a) => a.customer === customer.name);

  const runConfirmedAction = () => {
    if (confirmType === 'suspend') {
      suspendCustomer(customer.id);
      notify(`${customer.name} has been suspended.`, 'error');
    } else if (confirmType === 'deactivate') {
      deactivateCustomer(customer.id);
      notify(`${customer.name}'s account has been deactivated.`, 'error');
    }
    setConfirmType(null);
  };

  const handleApprove = () => {
    approveCustomer(customer.id);
    notify(`${customer.name}'s account has been approved.`);
  };

  const handleReactivate = () => {
    reactivateCustomer(customer.id);
    notify(`${customer.name}'s account has been reactivated.`);
  };

  return (
    <div>
      <Link to="/admin/customers" className={pageStyles.backLink}>
        <ArrowLeft size={15} />
        Back to customers
      </Link>

      <div className={styles.pageHeader}>
        <div className={pageStyles.identity}>
          <span className={pageStyles.avatar}>{customer.name[0]}</span>
          <div>
            <h1 className={styles.pageTitle}>{customer.name}</h1>
            <p className={styles.pageSubtitle}>{customer.id}</p>
          </div>
        </div>
        <div className={pageStyles.headerRight}>
          <StatusBadge status={customer.status} />
          <div className={pageStyles.accountActions}>
            {customer.status === 'Pending Approval' && (
              <button type="button" className="btn btn-outline" onClick={handleApprove}>
                <UserCheck size={15} /> Approve
              </button>
            )}
            {customer.status === 'Active' && (
              <button type="button" className="btn btn-outline" onClick={() => setConfirmType('suspend')}>
                <Ban size={15} /> Suspend
              </button>
            )}
            {(customer.status === 'Suspended' || customer.status === 'Inactive') && (
              <button type="button" className="btn btn-outline" onClick={handleReactivate}>
                <UserCheck size={15} /> Reactivate
              </button>
            )}
            {customer.status !== 'Inactive' && (
              <button type="button" className={pageStyles.dangerAction} onClick={() => setConfirmType('deactivate')}>
                <UserX size={15} /> Deactivate
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.statGrid} style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className={pageStyles.infoCard}>
          <Mail size={16} />
          <div>
            <p className={pageStyles.infoLabel}>Email</p>
            <p className={pageStyles.infoValue}>{customer.email}</p>
          </div>
        </div>
        <div className={pageStyles.infoCard}>
          <Phone size={16} />
          <div>
            <p className={pageStyles.infoLabel}>Phone</p>
            <p className={pageStyles.infoValue}>{customer.phone}</p>
          </div>
        </div>
        <div className={pageStyles.infoCard}>
          <Calendar size={16} />
          <div>
            <p className={pageStyles.infoLabel}>Joined</p>
            <p className={pageStyles.infoValue}>{customer.dateJoined}</p>
          </div>
        </div>
        <div className={pageStyles.infoCard}>
          <DollarSign size={16} />
          <div>
            <p className={pageStyles.infoLabel}>Total Spent</p>
            <p className={pageStyles.infoValue}>${customer.totalSpending.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className={styles.twoColGrid}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Orders ({customerOrders.length})</span>
          </div>
          {customerOrders.length === 0 ? (
            <p className={pageStyles.emptyNote}>No orders yet.</p>
          ) : (
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Value</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {customerOrders.map((o) => (
                    <tr key={o.id}>
                      <td className={styles.cellMono}>
                        <Link to={`/admin/orders/${o.id}`} style={{ color: 'var(--color-blue)' }}>{o.id}</Link>
                      </td>
                      <td className={styles.cellMono}>${o.value.toFixed(2)}</td>
                      <td><StatusBadge status={o.status} /></td>
                      <td className={styles.cellMuted}>{o.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Activity History</span>
          </div>
          {customerActivity.length === 0 ? (
            <p className={pageStyles.emptyNote}>No recent activity.</p>
          ) : (
            <ul className={pageStyles.activityList}>
              {customerActivity.map((a) => (
                <li key={a.id}>{a.description}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={`${styles.twoColGrid} ${styles.sectionGap}`}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Reviews ({customerReviews.length})</span>
          </div>
          {customerReviews.length === 0 ? (
            <p className={pageStyles.emptyNote}>No reviews submitted.</p>
          ) : (
            <ul className={pageStyles.reviewList}>
              {customerReviews.map((r) => (
                <li key={r.id}>
                  <p className={pageStyles.reviewProduct}>{r.product} — {r.rating}★</p>
                  <p className={styles.cellMuted}>{r.review}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Specification Requests ({customerSpecs.length})</span>
          </div>
          {customerSpecs.length === 0 ? (
            <p className={pageStyles.emptyNote}>No specification requests.</p>
          ) : (
            <ul className={pageStyles.reviewList}>
              {customerSpecs.map((s) => (
                <li key={s.id}>
                  <p className={pageStyles.reviewProduct}>{s.product}</p>
                  <p className={styles.cellMuted}>{s.requestedSpec}</p>
                  <StatusBadge status={s.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(confirmType)}
        title={confirmType ? CONFIRM_COPY[confirmType].title : ''}
        description={confirmType ? `${customer.name} ${CONFIRM_COPY[confirmType].body}` : ''}
        confirmLabel={confirmType ? CONFIRM_COPY[confirmType].confirmLabel : ''}
        danger
        onConfirm={runConfirmedAction}
        onCancel={() => setConfirmType(null)}
      />
    </div>
  );
}
