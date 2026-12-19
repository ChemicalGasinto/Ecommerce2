import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal/ConfirmModal';
import CategoryFormModal from '../components/CategoryFormModal/CategoryFormModal';
import { useToast } from '../components/Toast/ToastContext';
import { adminCategories as initialCategories } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';
import pageStyles from './CategoriesAdminPage.module.css';

export default function CategoriesAdminPage() {
  const { notify } = useToast();
  const [categories, setCategories] = useState(initialCategories);
  const [editing, setEditing] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setFormOpen(true);
  };

  const handleSave = (data) => {
    if (editing) {
      setCategories((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...data } : c)));
      notify(`${data.name} updated.`);
    } else {
      const newCat = {
        ...data,
        id: `cat-new-${Date.now()}`,
        image: 'https://picsum.photos/seed/fernwood-new-category/480/480',
      };
      setCategories((prev) => [...prev, newCat]);
      notify(`${data.name} category created.`);
    }
    setFormOpen(false);
    setEditing(null);
  };

  const handleDelete = () => {
    setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    notify(`${deleteTarget.name} deleted.`, 'error');
    setDeleteTarget(null);
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Categories</h1>
          <p className={styles.pageSubtitle}>{categories.length} categories in your storefront</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} />
            Add Category
          </button>
        </div>
      </div>

      <div className={pageStyles.grid}>
        {categories.map((cat) => (
          <div className={pageStyles.card} key={cat.id}>
            <img src={cat.image} alt="" className={pageStyles.img} />
            <div className={pageStyles.body}>
              <h3 className={pageStyles.name}>{cat.name}</h3>
              <p className={pageStyles.count}>{cat.count} products</p>
              <div className={pageStyles.actions}>
                <button type="button" className={styles.iconAction} onClick={() => openEdit(cat)} aria-label={`Edit ${cat.name}`}>
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  className={`${styles.iconAction} ${styles.iconActionDanger}`}
                  onClick={() => setDeleteTarget(cat)}
                  aria-label={`Delete ${cat.name}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CategoryFormModal
        open={formOpen}
        category={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete this category?"
        description={deleteTarget ? `"${deleteTarget.name}" will be removed. Products in this category will remain uncategorized.` : ''}
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
