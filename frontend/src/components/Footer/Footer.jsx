import { Link } from 'react-router-dom';
import { InstagramIcon, XIcon, FacebookIcon, YoutubeIcon } from '../icons/SocialIcons';
import styles from './Footer.module.css';

const COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  {
    title: 'Shopping',
    links: [
      { label: 'Products', to: '/products' },
      { label: 'New Arrivals', to: '/products?filter=new' },
      { label: 'Best Sellers', to: '/products?filter=best-seller' },
      { label: 'Categories', to: '/categories' },
    ],
  },
  {
    title: 'Customer Support',
    links: [
      { label: 'Help Center', to: '/help' },
      { label: 'Shipping', to: '/shipping' },
      { label: 'Returns', to: '/returns' },
      { label: 'Track Order', to: '/track-order' },
      { label: 'FAQs', to: '/faqs' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'My Orders', to: '/orders' },
      { label: 'Wishlist', to: '/wishlist' },
    ],
  },
];

const SOCIALS = [
  { icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com' },
  { icon: XIcon, label: 'Twitter / X', href: 'https://twitter.com' },
  { icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com' },
  { icon: YoutubeIcon, label: 'YouTube', href: 'https://youtube.com' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoMark}>F</span>
              <span className={styles.logoText}>Fernwood</span>
            </Link>
            <p className={styles.tagline}>
              Thoughtfully made sofas, tables and storage for every room — built to last.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className={styles.socialLink}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className={styles.columns}>
            {COLUMNS.map((col) => (
              <div className={styles.column} key={col.title}>
                <h3 className={styles.columnTitle}>{col.title}</h3>
                <ul className={styles.columnList}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className={styles.columnLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Fernwood Furniture, Inc. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/admin/login">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
