import { useEffect, useState, useRef } from 'react';
import { NavLink, Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, Truck, Heart, Eye, ClipboardList, Star,
  MapPin, CreditCard, Bell, User, Settings, LogOut, Menu, X, ChevronDown, Mail,
} from 'lucide-react';
import { useCustomerAuth } from '../../../context/CustomerAuthContext';
import { useNotifications } from '../../context/NotificationsContext';
import styles from './AccountLayout.module.css';

const NAV_ITEMS = [
  { to: '/account', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/account/orders', label: 'My Orders', icon: Package },
  { to: '/account/track-order', label: 'Track Order', icon: Truck },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/recently-viewed', label: 'Recently Viewed', icon: Eye },
  { to: '/account/specification-requests', label: 'Specification Requests', icon: ClipboardList },
  { to: '/account/messages', label: 'Send Message', icon: Mail },
  { to: '/account/reviews', label: 'Reviews', icon: Star },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/payment-methods', label: 'Payment Methods', icon: CreditCard },
  { to: '/account/notifications', label: 'Notifications', icon: Bell },
  { to: '/account/profile', label: 'Profile', icon: User },
  { to: '/account/settings', label: 'Settings', icon: Settings },
];

export default function AccountLayout() {
  const { customer, logout } = useCustomerAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const currentPage = NAV_ITEMS.find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={styles.shell}>
      {sidebarOpen && <div className={styles.scrim} onClick={() => setSidebarOpen(false)} />}

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brandMark}>F</span>
            <span className={styles.brandText}>Fernwood</span>
          </Link>
          <button
            type="button"
            className={styles.sidebarClose}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className={styles.profileCard}>
          <span className={styles.avatar}>{customer?.name?.[0] || 'A'}</span>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>{customer?.name}</span>
            <span className={styles.profileEmail}>{customer?.email}</span>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Account navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            >
              <item.icon size={17} strokeWidth={1.8} />
              <span>{item.label}</span>
              {item.to === '/account/notifications' && unreadCount > 0 && (
                <span className={styles.navBadge}>{unreadCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <button type="button" className={styles.logoutLink} onClick={handleLogout}>
          <LogOut size={17} strokeWidth={1.8} />
          <span>Logout</span>
        </button>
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

          <h1 className={styles.pageTitle}>{currentPage?.label || 'Account'}</h1>

          <div className={styles.topbarActions}>
            <NavLink to="/account/notifications" className={styles.iconBtn} aria-label={`Notifications, ${unreadCount} unread`}>
              <Bell size={19} />
              {unreadCount > 0 && <span className={styles.dot} />}
            </NavLink>

            <div className={styles.profileWrap} ref={profileRef}>
              <button
                type="button"
                className={styles.profileBtn}
                onClick={() => setProfileOpen((v) => !v)}
                aria-expanded={profileOpen}
              >
                <span className={styles.avatarSm}>{customer?.name?.[0] || 'A'}</span>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className={styles.profileDropdown}>
                  <NavLink to="/account/profile" onClick={() => setProfileOpen(false)}>
                    <User size={15} /> My Profile
                  </NavLink>
                  <NavLink to="/account/settings" onClick={() => setProfileOpen(false)}>
                    <Settings size={15} /> Settings
                  </NavLink>
                  <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
                    <LogOut size={15} /> Log out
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
