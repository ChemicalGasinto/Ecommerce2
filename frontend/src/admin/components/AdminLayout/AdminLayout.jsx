import { useEffect, useState, useRef } from 'react';
import { NavLink, Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, Tags, ShoppingCart, Users, ClipboardList,
  Star, Heart, Activity, BarChart3, Bell, Settings, Search, Menu, X,
  LogOut, ChevronDown, ExternalLink, Send,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { adminNotifications } from '../../data/adminData';
import styles from './AdminLayout.module.css';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: Tags },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/specification-requests', label: 'Specification Requests', icon: ClipboardList },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/wishlist-activity', label: 'Wishlist Activity', icon: Heart },
  { to: '/admin/site-activity', label: 'Site Activity', icon: Activity },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/messages', label: 'Send Message', icon: Send },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = adminNotifications.filter((n) => !n.read).length;
  const currentPage = NAV_ITEMS.find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className={styles.shell}>
      {sidebarOpen && <div className={styles.scrim} onClick={() => setSidebarOpen(false)} />}

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <NavLink to="/admin" className={styles.brand}>
            <span className={styles.brandMark}>F</span>
            <span className={styles.brandText}>Fernwood</span>
          </NavLink>
          <button
            type="button"
            className={styles.sidebarClose}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className={styles.nav} aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            >
              <item.icon size={17} strokeWidth={1.8} />
              <span>{item.label}</span>
              {item.to === '/admin/notifications' && unreadCount > 0 && (
                <span className={styles.navBadge}>{unreadCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className={styles.viewSiteLink}>
          <ExternalLink size={15} />
          View storefront
        </Link>
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          <div className={styles.pageTitleWrap}>
            <h1 className={styles.pageTitle}>{currentPage?.label || 'Admin'}</h1>
          </div>

          <div className={styles.topbarSearch}>
            <Search size={16} />
            <input type="search" placeholder="Search orders, customers, products..." aria-label="Search admin" />
          </div>

          <div className={styles.topbarActions}>
            <div className={styles.notifWrap} ref={notifRef}>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setNotifOpen((v) => !v)}
                aria-label={`Notifications, ${unreadCount} unread`}
                aria-expanded={notifOpen}
              >
                <Bell size={19} />
                {unreadCount > 0 && <span className={styles.dot} />}
              </button>

              {notifOpen && (
                <div className={styles.notifDropdown}>
                  <div className={styles.notifDropdownHeader}>
                    <span>Notifications</span>
                    <NavLink to="/admin/notifications" onClick={() => setNotifOpen(false)}>
                      View all
                    </NavLink>
                  </div>
                  <ul className={styles.notifList}>
                    {adminNotifications.slice(0, 5).map((n) => (
                      <li key={n.id} className={n.read ? '' : styles.notifUnread}>
                        <p className={styles.notifTitle}>{n.title}</p>
                        <p className={styles.notifMessage}>{n.message}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className={styles.profileWrap} ref={profileRef}>
              <button
                type="button"
                className={styles.profileBtn}
                onClick={() => setProfileOpen((v) => !v)}
                aria-expanded={profileOpen}
              >
                <span className={styles.avatar}>{admin?.name?.[0] || 'A'}</span>
                <span className={styles.profileText}>
                  <span className={styles.profileName}>{admin?.name}</span>
                  <span className={styles.profileRole}>{admin?.role}</span>
                </span>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className={styles.profileDropdown}>
                  <div className={styles.profileDropdownHeader}>
                    <span className={styles.profileEmail}>{admin?.email}</span>
                  </div>
                  <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
                    <LogOut size={15} />
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
