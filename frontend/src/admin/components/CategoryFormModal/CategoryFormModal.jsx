import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import modalStyles from '../ProductFormModal/ProductFormModal.module.css';

const emptyForm = { name: '', count: 0 };

export default function CategoryFormModal({ open, category, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(category ? { name: category.name, count: category.count } : emptyForm);
  }, [category, open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...category, ...form, count: parseInt(form.count, 10) || 0 });
  };

  return (
    <div className={modalStyles.overlay} onMouseDown={onClose}>
      <div
        className={modalStyles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={category ? 'Edit category' : 'Add category'}
        onMouseDown={(e) => e.stopPropagation()}
        style={{ maxWidth: 400 }}
      >
        <div className={modalStyles.header}>
          <h2>{category ? 'Edit Category' : 'Add Category'}</h2>
          <button type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <form className={modalStyles.form} onSubmit={handleSubmit}>
          <div className={modalStyles.imageUpload}>
            <div className={modalStyles.imagePreview}>
              {category?.image ? <img src={category.image} alt="" /> : <span>No image</span>}
            </div>
            <button type="button" className="btn btn-outline">
              Upload image
            </button>
          </div>
          <div className={modalStyles.field}>
            <label htmlFor="cat-name">Category name</label>
            <input
              id="cat-name"
              required
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className={modalStyles.field}>
            <label htmlFor="cat-count">Product count</label>
            <input
              id="cat-count"
              type="number"
              min="0"
              value={form.count}
              onChange={(e) => setForm((prev) => ({ ...prev, count: e.target.value }))}
            />
          </div>
          <div className={modalStyles.actions}>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {category ? 'Save Changes' : 'Add Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
