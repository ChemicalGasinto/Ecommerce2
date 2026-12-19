import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, UserCheck, Ban, UserX } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import EmptyState from '../components/EmptyState/EmptyState';
import Pagination from '../components/Pagination/Pagination';
import ConfirmModal from '../components/ConfirmModal/ConfirmModal';
import { useCustomers } from '../context/CustomersContext';
import { useToast } from '../components/Toast/ToastContext';
import styles from '../styles/AdminPage.module.css';

const PAGE_SIZE = 8;

export default function CustomersAdminPage() {
  const { customers, approveCustomer, suspendCustomer, deactivateCustomer, reactivateCustomer } = useCustomers();
  const { notify } = useToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [confirmAction, setConfirmAction] = useState(null); // { type, customer }

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const q = search.toLowerCase();
      const matchesSearch = c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
      const matchesStatus = !statusFilter || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const askConfirm = (type, customer) => setConfirmAction({ type, customer });

  const runConfirmedAction = () => {
    if (!confirmAction) return;
    const { type, customer } = confirmAction;
    if (type === 'suspend') {
      suspendCustomer(customer.id);
      notify(`${customer.name} has been suspended.`, 'error');
    } else if (type === 'deactivate') {
      deactivateCustomer(customer.id);
      notify(`${customer.name}'s account has been deactivated.`, 'error');
    }
    setConfirmAction(null);
  };

  const handleApprove = (customer) => {
    approveCustomer(customer.id);
    notify(`${customer.name}'s account has been approved.`);
  };

  const handleReactivate = (customer) => {
    reactivateCustomer(customer.id);
    notify(`${customer.name}'s account has been reactivated.`);
  };

  const CONFIRM_COPY = {
    suspend: {
      title: 'Suspend this account?',
      description: confirmAction ? `${confirmAction.customer.name} will be temporarily blocked from signing in until reactivated.` : '',
      confirmLabel: 'Suspend',
    },
    deactivate: {
      title: 'Deactivate this account?',
      description: confirmAction ? `${confirmAction.customer.name} will lose access to their account until it's reactivated.` : '',
      confirmLabel: 'Deactivate',
    },
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Customers</h1>
          <p className={styles.pageSubtitle}>{customers.length} registered customers</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} />
          <input
            type="search"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <select className={styles.selectFilter} value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {['Active', 'Pending Approval', 'Suspended', 'Inactive'].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className={styles.panel}>
        {pageItems.length === 0 ? (
          <EmptyState title="No customers found" description="Try adjusting your search or filters." />
        ) : (
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Joined</th>
                  <th>Orders</th>
                  <th>Total Spent</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((c) => (
                  <tr key={c.id}>
                    <td className={styles.cellPrimary}>{c.name}</td>
                    <td className={styles.cellMuted}>{c.email}</td>
                    <td className={styles.cellMuted}>{c.phone}</td>
                    <td className={styles.cellMuted}>{c.dateJoined}</td>
                    <td className={styles.cellMono}>{c.totalOrders}</td>
                    <td className={styles.cellMono}>${c.totalSpending.toFixed(2)}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      <div className={styles.rowActions}>
                        {c.status === 'Pending Approval' && (
                          <button
                            type="button"
                            className={styles.iconAction}
                            style={{ color: 'var(--color-green)', borderColor: 'var(--color-green-tint)' }}
                            onClick={() => handleApprove(c)}
                            title="Approve account"
                            aria-label={`Approve ${c.name}`}
                          >
                            <UserCheck size={14} />
                          </button>
                        )}
                        {c.status === 'Active' && (
                          <button
                            type="button"
                            className={styles.iconAction}
                            onClick={() => askConfirm('suspend', c)}
                            title="Suspend account"
                            aria-label={`Suspend ${c.name}`}
                          >
                            <Ban size={14} />
                          </button>
                        )}
                        {(c.status === 'Suspended' || c.status === 'Inactive') && (
                          <button
                            type="button"
                            className={styles.iconAction}
                            style={{ color: 'var(--color-green)', borderColor: 'var(--color-green-tint)' }}
                            onClick={() => handleReactivate(c)}
                            title="Reactivate account"
                            aria-label={`Reactivate ${c.name}`}
                          >
                            <UserCheck size={14} />
                          </button>
                        )}
                        {c.status !== 'Inactive' && (
                          <button
                            type="button"
                            className={`${styles.iconAction} ${styles.iconActionDanger}`}
                            onClick={() => askConfirm('deactivate', c)}
                            title="Deactivate account"
                            aria-label={`Deactivate ${c.name}`}
                          >
                            <UserX size={14} />
                          </button>
                        )}
                        <Link to={`/admin/customers/${c.id}`} className={styles.iconAction} aria-label={`View ${c.name}`}>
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

      <ConfirmModal
        open={Boolean(confirmAction)}
        title={confirmAction ? CONFIRM_COPY[confirmAction.type].title : ''}
        description={confirmAction ? CONFIRM_COPY[confirmAction.type].description : ''}
        confirmLabel={confirmAction ? CONFIRM_COPY[confirmAction.type].confirmLabel : ''}
        danger
        onConfirm={runConfirmedAction}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
}
