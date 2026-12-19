import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import { specRequests, getSpecRequestWithProduct } from '../data/customerData';
import { products } from '../../data/products';
import { formatDate } from '../utils/format';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './SpecRequestsPage.module.css';

export default function SpecRequestsPage() {
  const [requests, setRequests] = useState(specRequests);
  const [showForm, setShowForm] = useState(false);
  const [productId, setProductId] = useState(products[0]?.id || '');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const newRequest = {
      id: `SPEC-${Math.floor(400 + Math.random() * 500)}`,
      productId,
      request: message.trim(),
      date: '2026-08-17',
      status: 'Pending',
    };
    setRequests((prev) => [newRequest, ...prev]);
    setMessage('');
    setShowForm(false);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Specification Requests</h1>
          <p className={styles.pageSubtitle}>Ask us for custom details on any product.</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className="btn btn-blue" onClick={() => setShowForm((v) => !v)}>
            {showForm ? <X size={16} /> : <Plus size={16} />}
            {showForm ? 'Cancel' : 'New Request'}
          </button>
        </div>
      </div>

      {showForm && (
        <form className={`${styles.panel} ${pageStyles.form}`} onSubmit={handleSubmit}>
          <div className={pageStyles.formRow}>
            <label htmlFor="spec-product">Product</label>
            <select id="spec-product" value={productId} onChange={(e) => setProductId(e.target.value)}>
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className={pageStyles.formRow}>
            <label htmlFor="spec-message">What do you need to know?</label>
            <textarea
              id="spec-message"
              rows={3}
              placeholder="e.g. Do you offer this in a walnut finish?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Submit Request</button>
        </form>
      )}

      <div className={`${styles.panel} ${showForm ? styles.sectionGap : ''}`}>
        {requests.length === 0 ? (
          <p className={styles.emptyState}>You haven't submitted any specification requests yet.</p>
        ) : (
          <>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Request</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req) => {
                    const withProduct = getSpecRequestWithProduct(req);
                    return (
                      <tr key={req.id}>
                        <td>
                          <div className={styles.productCell}>
                            <img src={withProduct.product?.image} alt="" className={styles.productImg} />
                            <span className={styles.cellPrimary}>{withProduct.product?.name}</span>
                          </div>
                        </td>
                        <td className={pageStyles.requestCell}>{req.request}</td>
                        <td><StatusBadge status={req.status} /></td>
                        <td className={styles.cellMuted}>{formatDate(req.date)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className={styles.cardList}>
              {requests.map((req) => {
                const withProduct = getSpecRequestWithProduct(req);
                return (
                  <div key={req.id} className={styles.mobileCard}>
                    <div className={styles.mobileCardTop}>
                      <span className={styles.cellPrimary}>{withProduct.product?.name}</span>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className={pageStyles.requestCell}>{req.request}</p>
                    <div className={styles.mobileCardRow}>
                      <span>{formatDate(req.date)}</span>
                    </div>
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
