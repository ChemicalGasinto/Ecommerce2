import { useMemo, useState } from 'react';
import { Search, Check, EyeOff, Trash2, Star, MessageSquare } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import EmptyState from '../components/EmptyState/EmptyState';
import ConfirmModal from '../components/ConfirmModal/ConfirmModal';
import { useToast } from '../components/Toast/ToastContext';
import { adminReviews as initialReviews } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './ReviewsAdminPage.module.css';

export default function ReviewsAdminPage() {
  const { notify } = useToast();
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [respondingTo, setRespondingTo] = useState(null);
  const [responseText, setResponseText] = useState('');

  const filtered = useMemo(() => {
    return reviews.filter((r) => {
      const q = search.toLowerCase();
      const matchesSearch = r.customer.toLowerCase().includes(q) || r.product.toLowerCase().includes(q);
      const matchesStatus = !statusFilter || r.moderation === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [reviews, search, statusFilter]);

  const setModeration = (id, moderation) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, moderation } : r)));
    notify(`Review ${moderation.toLowerCase()}.`);
  };

  const handleDelete = () => {
    setReviews((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    notify('Review deleted.', 'error');
    setDeleteTarget(null);
  };

  const submitResponse = () => {
    notify(`Response posted for ${respondingTo.id}.`);
    setRespondingTo(null);
    setResponseText('');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Reviews</h1>
          <p className={styles.pageSubtitle}>{reviews.length} customer reviews to moderate</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} />
          <input
            type="search"
            placeholder="Search customer or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className={styles.selectFilter} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All moderation statuses</option>
          {['Pending', 'Approved', 'Hidden'].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.panel}>
          <EmptyState title="No reviews found" description="Try adjusting your search or filters." />
        </div>
      ) : (
        <div className={pageStyles.list}>
          {filtered.map((r) => (
            <div className={pageStyles.card} key={r.id}>
              <div className={pageStyles.cardHeader}>
                <div>
                  <p className={pageStyles.customer}>
                    {r.customer}
                    {r.verified && <span className={pageStyles.verified}>Verified purchase</span>}
                  </p>
                  <p className={pageStyles.product}>{r.product}</p>
                </div>
                <div className={pageStyles.headerRight}>
                  <span className={pageStyles.stars}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} fill={i < r.rating ? 'var(--color-amber)' : 'none'} stroke="var(--color-amber)" />
                    ))}
                  </span>
                  <StatusBadge status={r.moderation} />
                </div>
              </div>
              <p className={pageStyles.reviewText}>{r.review}</p>
              <div className={pageStyles.cardFooter}>
                <span className={styles.cellMuted}>{r.date}</span>
                <div className={styles.rowActions}>
                  <button type="button" className={styles.iconAction} onClick={() => setModeration(r.id, 'Approved')} aria-label="Approve review">
                    <Check size={14} />
                  </button>
                  <button type="button" className={styles.iconAction} onClick={() => setModeration(r.id, 'Hidden')} aria-label="Hide review">
                    <EyeOff size={14} />
                  </button>
                  <button type="button" className={styles.iconAction} onClick={() => setRespondingTo(r)} aria-label="Respond to review">
                    <MessageSquare size={14} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.iconAction} ${styles.iconActionDanger}`}
                    onClick={() => setDeleteTarget(r)}
                    aria-label="Delete review"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {respondingTo?.id === r.id && (
                <div className={pageStyles.responseBox}>
                  <textarea
                    rows={3}
                    placeholder="Write a public response to this review..."
                    value={responseText}
                    onChange={(e) => setResponseText(e.target.value)}
                  />
                  <div className={pageStyles.responseActions}>
                    <button type="button" className="btn btn-outline" onClick={() => setRespondingTo(null)}>
                      Cancel
                    </button>
                    <button type="button" className="btn btn-primary" onClick={submitResponse} disabled={!responseText.trim()}>
                      Post Response
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete this review?"
        description="This review will be permanently removed and cannot be recovered."
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
