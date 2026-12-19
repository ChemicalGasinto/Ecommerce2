import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Eye, Users, MousePointerClick, TrendingDown, TrendingUp, RefreshCw } from 'lucide-react';
import StatCard from '../components/StatCard/StatCard';
import { websitePerformance, mostVisitedProducts, searchAnalytics } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './AnalyticsAdminPage.module.css';

export default function AnalyticsAdminPage() {
  const wp = websitePerformance;

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Analytics</h1>
          <p className={styles.pageSubtitle}>Website performance and search behavior, last 30 days</p>
        </div>
      </div>

      <div className={styles.statGrid}>
        <StatCard icon={Eye} label="Visitors" value={wp.visitors.toLocaleString()} change={wp.visitorsChange} />
        <StatCard icon={Users} label="Unique Visitors" value={wp.uniqueVisitors.toLocaleString()} change={wp.uniqueVisitorsChange} />
        <StatCard icon={MousePointerClick} label="Product Views" value={wp.productViews.toLocaleString()} change={wp.productViewsChange} />
        <StatCard icon={TrendingUp} label="Conversion Rate" value={`${wp.conversionRate}%`} change={wp.conversionRateChange} />
        <StatCard icon={TrendingDown} label="Cart Abandonment" value={`${wp.cartAbandonment}%`} change={wp.cartAbandonmentChange} />
        <StatCard icon={TrendingUp} label="Checkout Completion" value={`${wp.checkoutCompletion}%`} change={wp.checkoutCompletionChange} />
        <StatCard icon={RefreshCw} label="Returning Customers" value={`${wp.returningCustomers}%`} change={wp.returningCustomersChange} />
      </div>

      <div className={styles.twoColGrid}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Most Visited Products</span>
          </div>
          <div className={pageStyles.chartWrap}>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={mostVisitedProducts} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid horizontal={false} stroke="var(--color-line)" />
                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--color-ink-soft)' }} axisLine={false} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={150}
                  tick={{ fontSize: 11, fill: 'var(--color-ink)' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--color-line)', fontSize: 12 }} />
                <Bar dataKey="views" fill="#2454ff" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Customers are searching for...</span>
          </div>
          <ul className={pageStyles.keywordList}>
            {searchAnalytics.topKeywords.map((k) => (
              <li key={k.keyword}>
                <span>{k.keyword}</span>
                <span className={pageStyles.keywordCount}>{k.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`${styles.twoColGrid} ${styles.sectionGap}`}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Searches With No Results</span>
          </div>
          <ul className={pageStyles.keywordList}>
            {searchAnalytics.noResultsKeywords.map((k) => (
              <li key={k.keyword}>
                <span>{k.keyword}</span>
                <span className={`${pageStyles.keywordCount} ${pageStyles.warn}`}>{k.count}</span>
              </li>
            ))}
          </ul>
          <p className={pageStyles.hint}>
            These are products customers want but can't find — consider adding them to the catalog.
          </p>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Clicked After Searching</span>
          </div>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Product Clicked</th>
                  <th>Clicks</th>
                </tr>
              </thead>
              <tbody>
                {searchAnalytics.clickedAfterSearch.map((row) => (
                  <tr key={row.keyword}>
                    <td className={styles.cellPrimary}>{row.keyword}</td>
                    <td className={styles.cellMuted}>{row.product}</td>
                    <td className={styles.cellMono}>{row.clicks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
