import { useState } from 'react';
import { Send, Bell, Mail, MessageSquare, Users } from 'lucide-react';
import { useCustomers } from '../context/CustomersContext';
import { useMessages } from '../context/MessagesContext';
import { useNotifications } from '../../account/context/NotificationsContext';
import { useToast } from '../components/Toast/ToastContext';
import EmptyState from '../components/EmptyState/EmptyState';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './SendMessageAdminPage.module.css';

const CHANNELS = [
  { key: 'website', label: 'Website Notification', icon: Bell, hint: 'Appears in the customer\'s account notifications' },
  { key: 'email', label: 'Email', icon: Mail, hint: 'Sent to the customer\'s email address' },
  { key: 'sms', label: 'SMS', icon: MessageSquare, hint: 'Sent as a text to the customer\'s phone' },
];

export default function SendMessageAdminPage() {
  const { customers } = useCustomers();
  const { messages, logMessage } = useMessages();
  const { pushNotification } = useNotifications();
  const { notify } = useToast();

  const [recipientId, setRecipientId] = useState('all');
  const [channels, setChannels] = useState({ website: true, email: true, sms: false });
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  const toggleChannel = (key) => setChannels((prev) => ({ ...prev, [key]: !prev[key] }));
  const selectedChannels = Object.entries(channels).filter(([, v]) => v).map(([k]) => k);

  const recipient = recipientId === 'all' ? null : customers.find((c) => c.id === recipientId);
  const recipientLabel = recipientId === 'all' ? 'All Customers' : recipient?.name || 'Unknown';
  const recipientCount = recipientId === 'all' ? customers.length : 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!subject.trim() || !body.trim()) {
      setError('Add a subject and a message before sending.');
      return;
    }
    if (selectedChannels.length === 0) {
      setError('Choose at least one delivery channel.');
      return;
    }

    // Website notifications: this demo has a single signed-in customer
    // session, so a website push actually lands in that account's
    // notification feed — a real backend would fan this out to every
    // matching customer's own feed.
    if (channels.website) {
      pushNotification({ type: 'admin_message', title: subject.trim(), message: body.trim() });
    }

    logMessage({ recipientLabel, channels: selectedChannels, subject: subject.trim(), body: body.trim() });

    const channelLabels = selectedChannels.map((k) => CHANNELS.find((c) => c.key === k).label).join(', ');
    notify(`Message sent to ${recipientLabel} (${recipientCount}) via ${channelLabels}.`);

    setSubject('');
    setBody('');
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Send Message</h1>
          <p className={styles.pageSubtitle}>Reach customers by website notification, email, or SMS.</p>
        </div>
      </div>

      <div className={styles.twoColGrid}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Compose Message</span>
          </div>
          <form className={pageStyles.form} onSubmit={handleSubmit}>
            <div className={pageStyles.formRow}>
              <label htmlFor="msg-recipient">Recipient</label>
              <select id="msg-recipient" value={recipientId} onChange={(e) => setRecipientId(e.target.value)}>
                <option value="all">All Customers ({customers.length})</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} — {c.email}</option>
                ))}
              </select>
            </div>

            <div className={pageStyles.formRow}>
              <label>Delivery Channels</label>
              <div className={pageStyles.channelGrid}>
                {CHANNELS.map((ch) => (
                  <label key={ch.key} className={`${pageStyles.channelCard} ${channels[ch.key] ? pageStyles.channelCardActive : ''}`}>
                    <input
                      type="checkbox"
                      checked={channels[ch.key]}
                      onChange={() => toggleChannel(ch.key)}
                    />
                    <ch.icon size={17} strokeWidth={1.8} />
                    <span className={pageStyles.channelLabel}>{ch.label}</span>
                    <span className={pageStyles.channelHint}>{ch.hint}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={pageStyles.formRow}>
              <label htmlFor="msg-subject">Subject</label>
              <input
                id="msg-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Your order has shipped"
              />
            </div>

            <div className={pageStyles.formRow}>
              <label htmlFor="msg-body">Message</label>
              <textarea
                id="msg-body"
                rows={5}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write the message customers will see..."
              />
            </div>

            {error && <p className={pageStyles.error}>{error}</p>}

            <button type="submit" className="btn btn-primary">
              <Send size={15} /> Send Message
            </button>
          </form>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>
              <Users size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
              Message History
            </span>
          </div>
          {messages.length === 0 ? (
            <EmptyState title="No messages yet" description="Messages you send, and messages customers send you, will show up here." />
          ) : (
            <ul className={pageStyles.historyList}>
              {messages.map((m) => (
                <li key={m.id} className={pageStyles.historyItem}>
                  <div className={pageStyles.historyTop}>
                    <span className={pageStyles.historySubject}>{m.subject}</span>
                    <span className={pageStyles.historyTime}>
                      {new Date(m.sentAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className={pageStyles.historyBody}>{m.body}</p>
                  <div className={pageStyles.historyMeta}>
                    <span className={`${pageStyles.directionTag} ${m.direction === 'inbound' ? pageStyles.directionInbound : pageStyles.directionOutbound}`}>
                      {m.direction === 'inbound' ? 'Received' : 'Sent'}
                    </span>
                    <span className={pageStyles.historyRecipient}>
                      {m.direction === 'inbound' ? `From ${m.fromName} — ${m.fromEmail}` : `To ${m.recipientLabel}`}
                    </span>
                    <div className={pageStyles.historyChannels}>
                      {m.channels.map((key) => {
                        const ch = CHANNELS.find((c) => c.key === key);
                        return (
                          <span key={key} className={pageStyles.channelChip}>
                            <ch.icon size={11} /> {ch.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
