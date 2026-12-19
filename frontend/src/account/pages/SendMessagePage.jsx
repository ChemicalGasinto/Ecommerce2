import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { useMessages } from '../../admin/context/MessagesContext';
import styles from '../styles/AccountPage.module.css';
import pageStyles from './SendMessagePage.module.css';

export default function SendMessagePage() {
  const { customer } = useCustomerAuth();
  const { messages, sendCustomerMessage } = useMessages();

  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  // Only this customer's own sent messages, most recent first.
  const myMessages = messages.filter(
    (m) => m.direction === 'inbound' && m.fromEmail === customer?.email
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setConfirmation('');

    if (!subject.trim() || !body.trim()) {
      setError('Add a subject and a message before sending.');
      return;
    }

    sendCustomerMessage({
      fromName: customer?.name || 'Guest',
      fromEmail: customer?.email || '',
      subject: subject.trim(),
      body: body.trim(),
    });

    setConfirmation(`Your message was sent to Fernwood Support by email. We'll reply to ${customer?.email}.`);
    setSubject('');
    setBody('');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Send Message</h1>
          <p className={styles.pageSubtitle}>Get in touch with Fernwood Support — sent by email.</p>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>New Message</span>
          <span className={pageStyles.channelTag}>
            <Mail size={13} /> Email only
          </span>
        </div>
        <form className={pageStyles.form} onSubmit={handleSubmit}>
          <div className={pageStyles.formRow}>
            <label htmlFor="msg-from">From</label>
            <input id="msg-from" value={customer?.email || ''} disabled />
          </div>
          <div className={pageStyles.formRow}>
            <label htmlFor="msg-subject">Subject</label>
            <input
              id="msg-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Question about my recent order"
            />
          </div>
          <div className={pageStyles.formRow}>
            <label htmlFor="msg-body">Message</label>
            <textarea
              id="msg-body"
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your message to our support team..."
            />
          </div>

          {error && <p className={pageStyles.error}>{error}</p>}
          {confirmation && <p className={pageStyles.confirmation}>{confirmation}</p>}

          <button type="submit" className="btn btn-primary">
            <Send size={15} /> Send Email
          </button>
        </form>
      </div>

      <div className={`${styles.panel} ${styles.sectionGap}`}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Message History</span>
        </div>
        {myMessages.length === 0 ? (
          <p className={styles.emptyState}>You haven't sent any messages yet.</p>
        ) : (
          <ul className={pageStyles.historyList}>
            {myMessages.map((m) => (
              <li key={m.id} className={pageStyles.historyItem}>
                <div className={pageStyles.historyTop}>
                  <span className={pageStyles.historySubject}>{m.subject}</span>
                  <span className={pageStyles.historyTime}>
                    {new Date(m.sentAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                  </span>
                </div>
                <p className={pageStyles.historyBody}>{m.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
