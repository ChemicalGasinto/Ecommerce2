import { useEffect, useRef, useState } from 'react';
import { X, ImagePlus } from 'lucide-react';
import { adminCategories } from '../../data/adminData';
import styles from './ProductFormModal.module.css';

const emptyForm = {
  name: '',
  category: adminCategories[0]?.id || '',
  spec: '',
  price: '',
  stock: '',
  status: 'Active',
  isNew: false,
  bestSeller: false,
  featured: false,
  image: '',
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB

export default function ProductFormModal({ open, product, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [imageError, setImageError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        category: product.category,
        spec: product.spec,
        price: product.price,
        stock: product.stock,
        status: product.status,
        isNew: product.isNew,
        bestSeller: product.bestSeller,
        featured: product.featured,
        image: product.image || '',
      });
    } else {
      setForm(emptyForm);
    }
    setImageError('');
  }, [product, open]);

  if (!open) return null;

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleImagePick = () => fileInputRef.current?.click();

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow picking the same file again later
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImageError('Please choose an image file.');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setImageError('Image must be smaller than 5MB.');
      return;
    }

    setImageError('');
    const reader = new FileReader();
    reader.onload = () => update('image', reader.result);
    reader.onerror = () => setImageError('Could not read that file. Try another image.');
    reader.readAsDataURL(file);
  };

  const removeImage = () => update('image', '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...product,
      ...form,
      price: parseFloat(form.price) || 0,
      stock: parseInt(form.stock, 10) || 0,
    });
  };

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={product ? 'Edit product' : 'Add product'}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2>{product ? 'Edit Product' : 'Add Product'}</h2>
          <button type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.imageUpload}>
            <div className={styles.imagePreview}>
              {form.image ? <img src={form.image} alt="" /> : <ImagePlus size={20} strokeWidth={1.6} />}
            </div>
            <div className={styles.imageUploadActions}>
              <div className={styles.imageUploadBtnRow}>
                <button type="button" className="btn btn-outline" onClick={handleImagePick}>
                  {form.image ? 'Replace image' : 'Upload image'}
                </button>
                {form.image && (
                  <button type="button" className={styles.removeImageBtn} onClick={removeImage}>
                    Remove
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className={styles.hiddenFileInput}
                aria-label="Product image"
              />
              {imageError ? (
                <p className={styles.imageError}>{imageError}</p>
              ) : (
                <p className={styles.imageHint}>JPG or PNG, up to 5MB.</p>
              )}
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="pf-name">Product name</label>
            <input id="pf-name" required value={form.name} onChange={(e) => update('name', e.target.value)} />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="pf-category">Category</label>
              <select id="pf-category" value={form.category} onChange={(e) => update('category', e.target.value)}>
                {adminCategories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="pf-status">Status</label>
              <select id="pf-status" value={form.status} onChange={(e) => update('status', e.target.value)}>
                {['Active', 'Draft', 'Out of Stock', 'Archived'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="pf-spec">Specification / short description</label>
            <input id="pf-spec" value={form.spec} onChange={(e) => update('spec', e.target.value)} />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="pf-price">Price ($)</label>
              <input id="pf-price" type="number" min="0" step="0.01" required value={form.price} onChange={(e) => update('price', e.target.value)} />
            </div>
            <div className={styles.field}>
              <label htmlFor="pf-stock">Stock quantity</label>
              <input id="pf-stock" type="number" min="0" step="1" required value={form.stock} onChange={(e) => update('stock', e.target.value)} />
            </div>
          </div>

          <div className={styles.checks}>
            <label>
              <input type="checkbox" checked={form.isNew} onChange={(e) => update('isNew', e.target.checked)} />
              Mark as New
            </label>
            <label>
              <input type="checkbox" checked={form.bestSeller} onChange={(e) => update('bestSeller', e.target.checked)} />
              Mark as Best Seller
            </label>
            <label>
              <input type="checkbox" checked={form.featured} onChange={(e) => update('featured', e.target.checked)} />
              Mark as Featured
            </label>
          </div>

          <div className={styles.actions}>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {product ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
