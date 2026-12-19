// Filled from the backend at startup (see main.jsx)
export const categories = [];
export const findProduct = (id) => products.find((p) => p.id === id);
export const products = [];
export const productsByCategory = (categoryId) =>
  products.filter((p) => p.category === categoryId);
export const productsByTag = (tag) => products.filter((p) => p.tags.includes(tag));
export const searchProducts = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.spec.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
};

export function hydrate(d = {}) {
  categories.splice(0, categories.length, ...(d.categories ?? []));
  products.splice(0, products.length, ...(d.products ?? []));
}
