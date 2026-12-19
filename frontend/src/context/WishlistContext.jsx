import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage('fernwood:wishlist', []);

  const isWishlisted = useCallback((id) => items.some((i) => i.id === id), [items]);

  const toggleWishlist = useCallback(
    (product) => {
      setItems((prev) => {
        const exists = prev.some((i) => i.id === product.id);
        if (exists) return prev.filter((i) => i.id !== product.id);
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            spec: product.spec,
          },
        ];
      });
    },
    [setItems]
  );

  const removeFromWishlist = useCallback(
    (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
    [setItems]
  );

  const value = { items, isWishlisted, toggleWishlist, removeFromWishlist };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within a WishlistProvider');
  return ctx;
}
