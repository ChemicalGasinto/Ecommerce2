import { useMemo, useState } from 'react';
import { Search, Eye } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import EmptyState from '../components/EmptyState/EmptyState';
import SpecRequestDrawer from '../components/SpecRequestDrawer/SpecRequestDrawer';
import { useToast } from '../components/Toast/ToastContext';
import { specRequests as initialRequests } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';

const STATUS_OPTIONS = ['Pending', 'Under Review', 'Responded', 'Approved', 'Rejected', 'Completed'];

export default function SpecRequestsAdminPage() {
  const { notify } = useToast();
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    return requests.filter((r) => {
      const q = search.toLowerCase();
      const matchesSearch = r.customer.toLowerCase().includes(q) || r.product.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
      const matchesStatus = !statusFilter || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [requests, search, statusFilter]);

  const updateStatus = (id, status) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    setActive((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
    notify(`${id} marked as ${status}.`);
  };

  const respond = (id, message) => {
    updateStatus(id, 'Responded');
    notify(`Response sent for ${id}.`);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Specification Requests</h1>
          <p className={styles.pageSubtitle}>{requests.length} requests from customers</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} />
          <input
            type="search"
            placeholder="Search request, customer or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className={styles.selectFilter} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className={styles.panel}>
        {filtered.length === 0 ? (
          <EmptyState title="No specification requests found" description="Try adjusting your search or filters." />
        ) : (
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td className={`${styles.cellPrimary} ${styles.cellMono}`}>{r.id}</td>
                    <td>{r.customer}</td>
                    <td className={styles.cellMuted}>{r.product}</td>
                    <td className={styles.cellMuted}>{r.date}</td>
                    <td><StatusBadge status={r.priority} /></td>
                    <td><StatusBadge status={r.status} /></td>
                    <td>
                      <div className={styles.rowActions}>
                        <button type="button" className={styles.iconAction} onClick={() => setActive(r)} aria-label={`Review ${r.id}`}>
                          <Eye size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {active && (
        <SpecRequestDrawer
          request={active}
          onClose={() => setActive(null)}
          onUpdateStatus={updateStatus}
          onRespond={respond}
        />
      )}
    </div>
  );
}
