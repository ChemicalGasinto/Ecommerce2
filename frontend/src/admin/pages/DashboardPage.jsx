import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart, Users, Package, DollarSign, Clock, CheckCircle2,
  ClipboardList, TrendingUp, ArrowUpRight,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import StatCard from '../components/StatCard/StatCard';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import {
  orders, customers, adminProducts, orderStatusBreakdown,
  salesSeriesByRange, RANGE_OPTIONS, bestPerformingProducts,
  newestProducts, lowStockProducts, customerActivityFeed, specRequests,
} from '../data/adminData';
import styles from '../styles/AdminPage.module.css';
import dashStyles from './DashboardPage.module.css';

const METRICS = [
  { key: 'orders', label: 'Orders', color: '#2454ff' },
  { key: 'revenue', label: 'Revenue', color: '#167a4c' },
  { key: 'aov', label: 'Avg Order Value', color: '#f5a623' },
];

const STATUS_COLORS = {
  Pending: '#f5a623', Confirmed: '#2454ff', Processing: '#7c5cff',
  Packed: '#0ea5e9', Shipped: '#14b8a6', 'Out for Delivery': '#a3a30a',
  Delivered: '#167a4c', Cancelled: '#e23744',
};

const todayISO = new Date('2026-08-17').toISOString().slice(0, 10);
const weekAgo = new Date('2026-08-10').toISOString().slice(0, 10);
const monthAgo = new Date('2026-07-17').toISOString().slice(0, 10);

export default function DashboardPage() {
  const [range, setRange] = useState('30d');
  const [activeMetrics, setActiveMetrics] = useState(['orders', 'revenue']);

  const series = salesSeriesByRange[range];

  const toggleMetric = (key) => {
    setActiveMetrics((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const stats = useMemo(() => {
    const ordersToday = orders.filter((o) => o.date === todayISO).length;
    const ordersWeek = orders.filter((o) => o.date >= weekAgo).length;
    const ordersMonth = orders.filter((o) => o.date >= monthAgo).length;
    const totalRevenue = orders.reduce((s, o) => (o.status === 'Cancelled' ? s : s + o.value), 0);
    const pending = orders.filter((o) => o.status === 'Pending').length;
    const completed = orders.filter((o) => o.status === 'Delivered').length;
    const newCustomers = customers.filter((c) => c.dateJoined >= '2026-06-01').length;
    const lowStock = adminProducts.filter((p) => p.stock > 0 && p.stock <= 15).length;
    const pendingSpecs = specRequests.filter((s) => s.status === 'Pending').length;

    return { ordersToday, ordersWeek, ordersMonth, totalRevenue, pending, completed, newCustomers, lowStock, pendingSpecs };
  }, []);

  const pieData = orderStatusBreakdown.map((s) => ({ name: s.status, value: s.count }));

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>Here's what's happening across Fernwood today.</p>
        </div>
      </div>

      <div className={styles.statGrid}>
        <StatCard icon={ShoppingCart} label="Total Orders" value={orders.length.toLocaleString()} change={12.5} />
        <StatCard icon={Clock} label="Orders Today" value={stats.ordersToday} change={4.2} />
        <StatCard icon={TrendingUp} label="Orders This Week" value={stats.ordersWeek} change={9.1} />
        <StatCard icon={Package} label="Orders This Month" value={stats.ordersMonth} change={7.8} />
        <StatCard icon={Users} label="Total Customers" value={customers.length} change={5.4} />
        <StatCard icon={ArrowUpRight} label="New Customers" value={stats.newCustomers} change={14.0} />
        <StatCard icon={Package} label="Total Products" value={adminProducts.length} change={2.1} />
        <StatCard icon={Package} label="Products Low in Stock" value={stats.lowStock} change={-3.0} comparisonLabel="vs last week" />
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          change={16.7}
        />
        <StatCard icon={Clock} label="Pending Orders" value={stats.pending} change={-1.4} comparisonLabel="vs last week" />
        <StatCard icon={CheckCircle2} label="Completed Orders" value={stats.completed} change={10.3} />
        <StatCard icon={ClipboardList} label="Pending Spec Requests" value={stats.pendingSpecs} change={0} comparisonLabel="no change" />
      </div>

      <div className={styles.twoColGrid}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Sales Analytics</span>
            <div className={dashStyles.rangeSwitch}>
              {RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={range === opt.value ? dashStyles.rangeActive : ''}
                  onClick={() => setRange(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className={dashStyles.metricToggleRow}>
            {METRICS.map((m) => (
              <button
                key={m.key}
                type="button"
                className={`${dashStyles.metricToggle} ${activeMetrics.includes(m.key) ? dashStyles.metricToggleActive : ''}`}
                style={{ '--metric-color': m.color }}
                onClick={() => toggleMetric(m.key)}
              >
                <span className={dashStyles.metricDot} />
                {m.label}
              </button>
            ))}
          </div>

          <div className={dashStyles.chartWrap}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={series} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <defs>
                  {METRICS.map((m) => (
                    <linearGradient id={`fill-${m.key}`} key={m.key} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={m.color} stopOpacity={0.22} />
                      <stop offset="95%" stopColor={m.color} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid vertical={false} stroke="var(--color-line)" />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: 'var(--color-ink-soft)' }}
                  axisLine={{ stroke: 'var(--color-line)' }}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis tick={{ fontSize: 11, fill: 'var(--color-ink-soft)' }} axisLine={false} tickLine={false} width={40} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 10,
                    border: '1px solid var(--color-line)',
                    fontSize: 12,
                    fontFamily: 'var(--font-body)',
                  }}
                />
                {activeMetrics.includes('orders') && (
                  <Area type="monotone" dataKey="orders" stroke="#2454ff" fill="url(#fill-orders)" strokeWidth={2} name="Orders" />
                )}
                {activeMetrics.includes('revenue') && (
                  <Area type="monotone" dataKey="revenue" stroke="#167a4c" fill="url(#fill-revenue)" strokeWidth={2} name="Revenue" />
                )}
                {activeMetrics.includes('aov') && (
                  <Area type="monotone" dataKey="aov" stroke="#f5a623" fill="url(#fill-aov)" strokeWidth={2} name="Avg Order Value" />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Order Status</span>
          </div>
          <div className={dashStyles.pieWrap}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={82} paddingAngle={2}>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || '#999'} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--color-line)', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className={dashStyles.statusList}>
            {pieData.map((entry) => (
              <li key={entry.name}>
                <span className={dashStyles.statusDot} style={{ background: STATUS_COLORS[entry.name] || '#999' }} />
                <span className={dashStyles.statusName}>{entry.name}</span>
                <span className={dashStyles.statusCount}>{entry.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`${styles.twoColGrid} ${styles.sectionGap}`}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Best Performing Products</span>
            <Link to="/admin/products" className={styles.panelLink}>View all products</Link>
          </div>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Units Sold</th>
                  <th>Revenue</th>
                  <th>Stock</th>
                  <th>% of Sales</th>
                </tr>
              </thead>
              <tbody>
                {bestPerformingProducts.map((p, i) => (
                  <tr key={p.id}>
                    <td>
                      <div className={styles.productCell}>
                        <span className={dashStyles.rankBadge}>#{i + 1}</span>
                        <img src={p.image} alt="" className={styles.productImg} />
                        <span className={styles.cellPrimary}>{p.name}</span>
                      </div>
                    </td>
                    <td className={styles.cellMono}>{p.sold.toLocaleString()}</td>
                    <td className={styles.cellMono}>${p.revenueGenerated.toLocaleString()}</td>
                    <td className={styles.cellMono}>{p.stock}</td>
                    <td className={styles.cellMono}>{p.pctOfSales}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Customer Activity</span>
            <Link to="/admin/site-activity" className={styles.panelLink}>View all</Link>
          </div>
          <ul className={dashStyles.activityList}>
            {customerActivityFeed.slice(0, 7).map((a) => (
              <li key={a.id}>
                <span className={dashStyles.activityDot} />
                <div>
                  <p className={dashStyles.activityText}>{a.description}</p>
                  <p className={dashStyles.activityTime}>
                    {new Date(a.time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`${styles.twoColGrid} ${styles.sectionGap}`}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Newest Products</span>
            <Link to="/admin/products" className={styles.panelLink}>Manage products</Link>
          </div>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Date Added</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {newestProducts.slice(0, 6).map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className={styles.productCell}>
                        <img src={p.image} alt="" className={styles.productImg} />
                        <span className={styles.cellPrimary}>{p.name}</span>
                      </div>
                    </td>
                    <td className={styles.cellMuted}>{p.category.replace('-', ' ')}</td>
                    <td className={styles.cellMuted}>{p.dateAdded}</td>
                    <td className={styles.cellMono}>${p.price.toFixed(2)}</td>
                    <td><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Low Stock Alerts</span>
            <Link to="/admin/products" className={styles.panelLink}>View products</Link>
          </div>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Stock</th>
                  <th>Threshold</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {lowStockProducts.slice(0, 6).map((p) => (
                  <tr key={p.id}>
                    <td className={styles.cellPrimary}>{p.name}</td>
                    <td className={styles.cellMono}>{p.stock}</td>
                    <td className={styles.cellMono}>{p.threshold}</td>
                    <td><StatusBadge status={p.stockStatus} /></td>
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
