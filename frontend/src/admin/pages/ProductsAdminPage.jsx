import { useMemo, useState } from 'react';
import { Search, Plus, Pencil, Trash2, Star, Sparkles, Award } from 'lucide-react';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import ConfirmModal from '../components/ConfirmModal/ConfirmModal';
import EmptyState from '../components/EmptyState/EmptyState';
import Pagination from '../components/Pagination/Pagination';
import ProductFormModal from '../components/ProductFormModal/ProductFormModal';
import { useToast } from '../components/Toast/ToastContext';
import { adminProducts as initialProducts, adminCategories } from '../data/adminData';
import styles from '../styles/AdminPage.module.css';

const PAGE_SIZE = 8;

export default function ProductsAdminPage() {
  const { notify } = useToast();
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !categoryFilter || p.category === categoryFilter;
      const matchesStatus = !statusFilter || p.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, search, categoryFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setFormOpen(true);
  };

  const handleSave = (data) => {
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...data } : p)));
      notify(`${data.name} updated successfully.`);
    } else {
      const newProduct = {
        ...data,
        id: `p-new-${Date.now()}`,
        image: data.image || 'https://picsum.photos/seed/fernwood-new-product/480/480',
        rating: 0,
        reviews: 0,
        sold: 0,
        dateAdded: new Date().toISOString().slice(0, 10),
        tags: [],
        previousPrice: null,
      };
      setProducts((prev) => [newProduct, ...prev]);
      notify(`${data.name} added to catalog.`);
    }
    setFormOpen(false);
    setEditing(null);
  };

  const handleDelete = () => {
    setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    notify(`${deleteTarget.name} deleted.`, 'error');
    setDeleteTarget(null);
  };

  const toggleFlag = (product, key) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, [key]: !p[key] } : p))
    );
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Products</h1>
          <p className={styles.pageSubtitle}>{products.length} products in your catalog</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} />
            Add Product
          </button>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} />
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <select
          className={styles.selectFilter}
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All categories</option>
          {adminCategories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select
          className={styles.selectFilter}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All statuses</option>
          {['Active', 'Draft', 'Out of Stock', 'Archived'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className={styles.panel}>
        {pageItems.length === 0 ? (
          <EmptyState title="No products found" description="Try adjusting your search or filters." />
        ) : (
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Flags</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className={styles.productCell}>
                        <img src={p.image} alt="" className={styles.productImg} />
                        <span className={styles.cellPrimary}>{p.name}</span>
                      </div>
                    </td>
                    <td className={styles.cellMuted}>
                      {adminCategories.find((c) => c.id === p.category)?.name || p.category}
                    </td>
                    <td className={styles.cellMono}>${p.price.toFixed(2)}</td>
                    <td className={styles.cellMono}>{p.stock}</td>
                    <td><StatusBadge status={p.status} /></td>
                    <td>
                      <div className={styles.rowActions} style={{ justifyContent: 'flex-start' }}>
                        <button
                          type="button"
                          className={styles.iconAction}
                          style={p.isNew ? { background: 'var(--color-blue-tint)', color: 'var(--color-blue-dark)', borderColor: 'var(--color-blue-tint)' } : undefined}
                          onClick={() => toggleFlag(p, 'isNew')}
                          title="Toggle New"
                          aria-label={`Toggle new flag for ${p.name}`}
                        >
                          <Sparkles size={14} />
                        </button>
                        <button
                          type="button"
                          className={styles.iconAction}
                          style={p.bestSeller ? { background: '#fef3e2', color: '#a05a00', borderColor: '#fef3e2' } : undefined}
                          onClick={() => toggleFlag(p, 'bestSeller')}
                          title="Toggle Best Seller"
                          aria-label={`Toggle best seller flag for ${p.name}`}
                        >
                          <Award size={14} />
                        </button>
                        <button
                          type="button"
                          className={styles.iconAction}
                          style={p.featured ? { background: 'var(--color-green-tint)', color: 'var(--color-green)', borderColor: 'var(--color-green-tint)' } : undefined}
                          onClick={() => toggleFlag(p, 'featured')}
                          title="Toggle Featured"
                          aria-label={`Toggle featured flag for ${p.name}`}
                        >
                          <Star size={14} />
                        </button>
                      </div>
                    </td>
                    <td>
                      <div className={styles.rowActions}>
                        <button type="button" className={styles.iconAction} onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`}>
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          className={`${styles.iconAction} ${styles.iconActionDanger}`}
                          onClick={() => setDeleteTarget(p)}
                          aria-label={`Delete ${p.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination page={page} totalPages={totalPages} onChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      <ProductFormModal
        open={formOpen}
        product={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete this product?"
        description={deleteTarget ? `"${deleteTarget.name}" will be permanently removed from your catalog.` : ''}
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
