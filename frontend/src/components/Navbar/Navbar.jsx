import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, LayoutDashboard, ShieldCheck, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { useAdminAuth } from '../../admin/context/AdminAuthContext';
import { searchProducts } from '../../data/products';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'New Arrivals', to: '/products?filter=new' },
  { label: 'Best Sellers', to: '/products?filter=best-seller' },
  { label: 'Categories', to: '/categories' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isAuthenticated } = useCustomerAuth();
  const { isAuthenticated: isAdminAuthenticated } = useAdminAuth();

  // An admin browsing the storefront still counts as "signed in" — send
  // them back to /admin rather than the customer account area.
  const accountTo = isAdminAuthenticated ? '/admin' : isAuthenticated ? '/account' : '/login';
  const accountLabel = isAdminAuthenticated ? 'Admin Dashboard' : isAuthenticated ? 'Dashboard' : 'Account';
  const AccountIcon = isAdminAuthenticated ? ShieldCheck : isAuthenticated ? LayoutDashboard : User;

  const suggestions = query.trim().length > 0 ? searchProducts(query).slice(0, 5) : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const submitSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    setShowSuggestions(false);
    setMobileOpen(false);
  };

  const goToProduct = (id) => {
    navigate(`/product/${id}`);
    setQuery('');
    setShowSuggestions(false);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={`${styles.topBar} container`}>
          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className={styles.logo} onClick={() => setMobileOpen(false)}>
            <span className={styles.logoMark}>F</span>
            <span className={styles.logoText}>Fernwood</span>
          </Link>

          <nav className={styles.navLinks} aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.searchWrap} ref={searchRef}>
            <form className={styles.searchForm} onSubmit={submitSearch} role="search">
              <Search size={17} className={styles.searchIcon} />
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Search for products, brands..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                aria-label="Search products"
              />
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <ul className={styles.suggestions} role="listbox">
                {suggestions.map((p) => (
                  <li key={p.id}>
                    <button type="button" className={styles.suggestionItem} onClick={() => goToProduct(p.id)}>
                      <img src={p.image} alt="" className={styles.suggestionImg} />
                      <span className={styles.suggestionText}>
                        <span className={styles.suggestionName}>{p.name}</span>
                        <span className={styles.suggestionSpec}>{p.spec}</span>
                      </span>
                      <span className={styles.suggestionPrice}>${p.price.toFixed(2)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className={styles.actions}>
            <Link to="/wishlist" className={styles.iconBtn} aria-label={`Wishlist, ${wishlistItems.length} items`}>
              <Heart size={20} />
              {wishlistItems.length > 0 && <span className={styles.badge}>{wishlistItems.length}</span>}
            </Link>
            <Link to="/cart" className={styles.iconBtn} aria-label={`Cart, ${itemCount} items`}>
              <ShoppingBag size={20} />
              {itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
            </Link>
            <Link to={accountTo} className={styles.accountBtn}>
              <AccountIcon size={18} />
              <span className={styles.accountLabel}>{accountLabel}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Rendered via portal into document.body — the header uses
          backdrop-filter, which creates a new containing block for any
          position:fixed descendants, so a fixed drawer nested inside it
          would be sized relative to the header instead of the viewport. */}
      {createPortal(
        <>
          {mobileOpen && <div className={styles.scrim} onClick={() => setMobileOpen(false)} />}

          <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
            <div className={styles.mobileMenuHeader}>
              <Link to="/" className={styles.logo} onClick={() => setMobileOpen(false)}>
                <span className={styles.logoMark}>F</span>
                <span className={styles.logoText}>Fernwood</span>
              </Link>
              <button
                type="button"
                className={styles.mobileMenuClose}
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <form className={styles.mobileSearchForm} onSubmit={submitSearch} role="search">
              <Search size={17} className={styles.searchIcon} />
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Search for products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />
            </form>
            <nav className={styles.mobileNavLinks} aria-label="Mobile primary">
              {NAV_LINKS.map((link) => (
                <Link key={link.label} to={link.to} className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <Link to="/wishlist" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>
                Wishlist
              </Link>
              <Link to="/cart" className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>
                Cart
              </Link>
              <Link to={accountTo} className={styles.mobileNavLink} onClick={() => setMobileOpen(false)}>
                {isAdminAuthenticated ? 'Admin Dashboard' : isAuthenticated ? 'Dashboard' : 'Account / Login'}
              </Link>
            </nav>
          </div>
        </>,
        document.body
      )}
    </>
  );
}
