import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './PlaceholderPage.module.css';

export default function PlaceholderPage({ title, description }) {
  return (
    <div className={`${styles.page} container`}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>
        {description || "This page is on its way. We're still building it out."}
      </p>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={15} />
        Back to home
      </Link>
    </div>
  );
}
