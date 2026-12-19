import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import StatusBadge from '../StatusBadge/StatusBadge';
import styles from './SpecRequestDrawer.module.css';

const STATUS_OPTIONS = ['Pending', 'Under Review', 'Responded', 'Approved', 'Rejected', 'Completed'];

export default function SpecRequestDrawer({ request, onClose, onUpdateStatus, onRespond }) {
  const [response, setResponse] = useState('');

  useEffect(() => {
    setResponse('');
  }, [request]);

  if (!request) return null;

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.drawer} onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`Request ${request.id}`}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>{request.id}</h2>
            <p className={styles.subtitle}>{request.product}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.metaRow}>
            <div>
              <p className={styles.metaLabel}>Customer</p>
              <p className={styles.metaValue}>{request.customer}</p>
            </div>
            <div>
              <p className={styles.metaLabel}>Date</p>
              <p className={styles.metaValue}>{request.date}</p>
            </div>
            <div>
              <p className={styles.metaLabel}>Priority</p>
              <StatusBadge status={request.priority} />
            </div>
          </div>

          <div className={styles.section}>
            <p className={styles.sectionLabel}>Requested specification</p>
            <p className={styles.requestText}>{request.requestedSpec}</p>
          </div>

          <div className={styles.section}>
            <p className={styles.sectionLabel}>Status</p>
            <select
              className={styles.statusSelect}
              value={request.status}
              onChange={(e) => onUpdateStatus(request.id, e.target.value)}
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className={styles.section}>
            <label className={styles.sectionLabel} htmlFor="spec-response">Respond to customer</label>
            <textarea
              id="spec-response"
              rows={4}
              placeholder="Write your reply to this specification request..."
              value={response}
              onChange={(e) => setResponse(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginTop: 10 }}
              onClick={() => {
                if (response.trim()) {
                  onRespond(request.id, response.trim());
                  setResponse('');
                }
              }}
            >
              Send Response
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
