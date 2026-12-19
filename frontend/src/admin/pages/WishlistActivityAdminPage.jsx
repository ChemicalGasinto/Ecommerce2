import { useMemo, useState } from 'react';
import { Search, Heart } from 'lucide-react';
import EmptyState from '../components/EmptyState/EmptyState';
import { customerActivityFeed, adminProducts } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';

// Build a synthetic wishlist activity dataset from product popularity so the
// page has enough rows to filter/sort meaningfully.
const wishlistEvents = adminProducts
  .filter((p) => p.tags.includes('recommended') || p.tags.includes('popular') || p.reviews > 300)
  .map((p, i) => ({
    id: `WISH-${i + 1}`,
    customer: ['Priya Nandakumar', 'Yuki Tanaka', 'Freya Lindqvist', 'Diego Alvarado', 'Amara Osei', 'Samuel Okafor'][i % 6],
    product: p.name,
    productImage: p.image,
    time: new Date(2026, 7, 17 - i, 10 + i).toISOString(),
  }));

export default function WishlistActivityAdminPage() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return wishlistEvents.filter(
      (e) => e.customer.toLowerCase().includes(q) || e.product.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Wishlist Activity</h1>
          <p className={styles.pageSubtitle}>Track which products customers are saving for later</p>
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
      </div>

      <div className={styles.panel}>
        {filtered.length === 0 ? (
          <EmptyState icon={Heart} title="No wishlist activity found" />
        ) : (
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Added</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => (
                  <tr key={e.id}>
                    <td className={styles.cellPrimary}>{e.customer}</td>
                    <td>
                      <div className={styles.productCell}>
                        <img src={e.productImage} alt="" className={styles.productImg} />
                        <span>{e.product}</span>
                      </div>
                    </td>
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
