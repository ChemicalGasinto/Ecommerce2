import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import EmptyState from '../components/EmptyState/EmptyState';
import { siteActivityEvents, ACTIVITY_TYPE_META, customers } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';

export default function SiteActivityAdminPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [customerFilter, setCustomerFilter] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return siteActivityEvents.filter((e) => {
      const matchesSearch = e.description.toLowerCase().includes(q);
      const matchesType = !typeFilter || e.type === typeFilter;
      const matchesCustomer = !customerFilter || e.customer === customerFilter;
      return matchesSearch && matchesType && matchesCustomer;
    });
  }, [search, typeFilter, customerFilter]);

  const sorted = [...filtered].sort((a, b) => new Date(b.time) - new Date(a.time));

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Site Activity</h1>
          <p className={styles.pageSubtitle}>Real-time view of everything happening on the storefront</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} />
          <input
            type="search"
            placeholder="Search activity..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className={styles.selectFilter} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">All activity types</option>
          {Object.entries(ACTIVITY_TYPE_META).map(([key, meta]) => (
            <option key={key} value={key}>{meta.label}</option>
          ))}
        </select>
        <select className={styles.selectFilter} value={customerFilter} onChange={(e) => setCustomerFilter(e.target.value)}>
          <option value="">All customers</option>
          {customers.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
          <option value="Guest">Guest</option>
        </select>
      </div>

      <div className={styles.panel}>
        {sorted.length === 0 ? (
          <EmptyState title="No matching activity" description="Try adjusting your filters." />
        ) : (
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Type</th>
                  <th>Customer</th>
                  <th>Related</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((e) => (
                  <tr key={e.id}>
                    <td>{e.description}</td>
                    <td className={styles.cellMuted}>{ACTIVITY_TYPE_META[e.type]?.label || e.type}</td>
                    <td className={styles.cellMuted}>{e.customer}</td>
                    <td className={styles.cellMuted}>{e.related || '—'}</td>
                    <td className={styles.cellMuted}>
                      {new Date(e.time).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
