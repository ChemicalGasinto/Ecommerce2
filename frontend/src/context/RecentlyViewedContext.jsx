import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const RecentlyViewedContext = createContext(null);

const MAX_ITEMS = 8;

export function RecentlyViewedProvider({ children }) {
  const [ids, setIds] = useLocalStorage('fernwood:recently-viewed', []);

  const trackView = useCallback(
    (productId) => {
      setIds((prev) => {
        const next = [productId, ...prev.filter((id) => id !== productId)];
        return next.slice(0, MAX_ITEMS);
      });
    },
    [setIds]
  );

  return (
    <RecentlyViewedContext.Provider value={{ ids, trackView }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) throw new Error('useRecentlyViewed must be used within a RecentlyViewedProvider');
  return ctx;
}
