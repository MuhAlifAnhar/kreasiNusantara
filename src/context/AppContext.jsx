import { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PRODUCTS } from '../data/products';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('kn_favorites', []);
  const [categoryScores, setCategoryScores] = useLocalStorage('kn_category_scores', {
    Kuliner: 0,
    Fesyen: 0,
    Kriya: 0,
    Seni: 0,
  });
  const [locationScores, setLocationScores] = useLocalStorage('kn_location_scores', {});
  const [recentViews, setRecentViews] = useLocalStorage('kn_recent_views', []);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3000);
  }, []);

  const toggleFavorite = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        if (!exists && product) {
          setCategoryScores((scores) => ({
            ...scores,
            [product.category]: (scores[product.category] || 0) + 3,
          }));
          setLocationScores((locs) => ({
            ...locs,
            [product.location]: (locs[product.location] || 0) + 2,
          }));
          showToast(`"${product.name}" ditambahkan ke favorit`);
        } else if (product) {
          showToast(`"${product.name}" dihapus dari favorit`, 'info');
        }
        return next;
      });
    },
    [setFavorites, setCategoryScores, setLocationScores, showToast]
  );

  const trackProductView = useCallback(
    (product) => {
      if (!product) return;
      setCategoryScores((scores) => ({
        ...scores,
        [product.category]: (scores[product.category] || 0) + 1,
      }));
      setLocationScores((locs) => ({
        ...locs,
        [product.location]: (locs[product.location] || 0) + 1,
      }));
      setRecentViews((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 8));
    },
    [setCategoryScores, setLocationScores, setRecentViews]
  );

  const isFavorite = useCallback(
    (productId) => favorites.includes(productId),
    [favorites]
  );

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        categoryScores,
        locationScores,
        recentViews,
        trackProductView,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
