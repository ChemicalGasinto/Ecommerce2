import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <div className={`${styles.page} container`}>
      <span className={styles.code}>404</span>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.description}>
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link to="/" className="btn btn-primary">
        <ArrowLeft size={15} />
        Back to home
      </Link>
    </div>
  );
}
