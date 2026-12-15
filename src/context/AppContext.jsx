import { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';
import { CREATORS as INITIAL_CREATORS } from '../data/creators';
import { CATEGORIES as INITIAL_CATEGORIES } from '../data/categories';
import { INITIAL_ARTICLES } from '../data/articles';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Unified Frontend Data Layer (persisted in LocalStorage)
  const [products, setProducts] = useLocalStorage('kn_products', INITIAL_PRODUCTS);
  const [creators, setCreators] = useLocalStorage('kn_creators', INITIAL_CREATORS);
  const [categories, setCategories] = useLocalStorage('kn_categories', INITIAL_CATEGORIES);
  const [articles, setArticles] = useLocalStorage('kn_articles', INITIAL_ARTICLES);
  const [activityLogs, setActivityLogs] = useLocalStorage('kn_activity_logs', [
    {
      id: 'log-1',
      action: 'Inisialisasi Data',
      detail: '24 produk, 12 pelaku usaha, 4 kategori, dan 3 artikel dimuat.',
      time: new Date().toISOString(),
    },
  ]);

  // User Interaction State
  const [favorites, setFavorites] = useLocalStorage('kn_favorites', []);
  const [categoryScores, setCategoryScores] = useLocalStorage('kn_category_scores', {
    Kuliner: 0,
    Fesyen: 0,
    Kriya: 0,
    Seni: 0,
  });
  const [locationScores, setLocationScores] = useLocalStorage('kn_location_scores', {});
  const [recentViews, setRecentViews] = useLocalStorage('kn_recent_views', []);
  const [cart, setCart] = useLocalStorage('kn_cart', []);
  const [orders, setOrders] = useLocalStorage('kn_orders', []);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3000);
  }, []);

  const logActivity = useCallback(
    (action, detail) => {
      setActivityLogs((prev) =>
        [
          {
            id: `log-${Date.now()}`,
            action,
            detail,
            time: new Date().toISOString(),
          },
          ...prev,
        ].slice(0, 15)
      );
    },
    [setActivityLogs]
  );

  // ================= FAVORITES & TRACKING =================
  const toggleFavorite = useCallback(
    (productId) => {
      const product = products.find((p) => p.id === productId);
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
    [products, setFavorites, setCategoryScores, setLocationScores, showToast]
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

  const isFavorite = useCallback((productId) => favorites.includes(productId), [favorites]);

  // ================= PRODUCT CRUD =================
  const addProduct = useCallback(
    (data) => {
      const newProduct = {
        ...data,
        id: `prod-${Date.now()}`,
        price: Number(data.price),
        gallery: data.gallery?.length ? data.gallery : [data.image],
        createdAt: new Date().toISOString().split('T')[0],
      };
      setProducts((prev) => [newProduct, ...prev]);
      logActivity('Tambah Produk', `Menambahkan "${newProduct.name}"`);
      showToast(`Produk "${newProduct.name}" berhasil ditambahkan`);
      return newProduct;
    },
    [setProducts, logActivity, showToast]
  );

  const updateProduct = useCallback(
    (id, data) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                ...data,
                price: Number(data.price),
                gallery: data.image ? [data.image, ...(p.gallery?.slice(1) || [])] : p.gallery,
              }
            : p
        )
      );
      logActivity('Edit Produk', `Memperbarui "${data.name}"`);
      showToast(`Produk "${data.name}" berhasil diperbarui`);
    },
    [setProducts, logActivity, showToast]
  );

  const deleteProduct = useCallback(
    (id) => {
      const target = products.find((p) => p.id === id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setFavorites((prev) => prev.filter((fid) => fid !== id));
      if (target) {
        logActivity('Hapus Produk', `Menghapus "${target.name}"`);
        showToast(`Produk "${target.name}" berhasil dihapus`, 'info');
      }
    },
    [products, setProducts, setFavorites, logActivity, showToast]
  );

  // ================= CREATOR CRUD =================
  const addCreator = useCallback(
    (data) => {
      const newCreator = {
        ...data,
        id: `creator-${Date.now()}`,
        established: Number(data.established) || new Date().getFullYear(),
        coordinates: data.coordinates || [-5.1477, 119.4327],
        social: {
          instagram: data.instagram || '@kreasinusantara',
          website: data.website || 'https://kreasinusantara.id',
        },
      };
      setCreators((prev) => [newCreator, ...prev]);
      logActivity('Tambah Pelaku Usaha', `Menambahkan "${newCreator.name}"`);
      showToast(`Pelaku usaha "${newCreator.name}" berhasil ditambahkan`);
      return newCreator;
    },
    [setCreators, logActivity, showToast]
  );

  const updateCreator = useCallback(
    (id, data) => {
      setCreators((prev) =>
        prev.map((c) =>
          c.id === id
            ? {
                ...c,
                ...data,
                established: Number(data.established) || c.established,
                social: {
                  instagram: data.instagram ?? c.social?.instagram ?? '',
                  website: data.website ?? c.social?.website ?? '',
                },
              }
            : c
        )
      );
      logActivity('Edit Pelaku Usaha', `Memperbarui "${data.name}"`);
      showToast(`Pelaku usaha "${data.name}" berhasil diperbarui`);
    },
    [setCreators, logActivity, showToast]
  );

  const deleteCreator = useCallback(
    (id) => {
      const target = creators.find((c) => c.id === id);
      setCreators((prev) => prev.filter((c) => c.id !== id));
      if (target) {
        logActivity('Hapus Pelaku Usaha', `Menghapus "${target.name}"`);
        showToast(`Pelaku usaha "${target.name}" berhasil dihapus`, 'info');
      }
    },
    [creators, setCreators, logActivity, showToast]
  );

  // ================= CATEGORY CRUD =================
  const addCategory = useCallback(
    (data) => {
      const newCat = {
        ...data,
        id: data.name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
        accent: data.accent || '#123B2A',
      };
      setCategories((prev) => [...prev, newCat]);
      logActivity('Tambah Kategori', `Menambahkan kategori "${newCat.name}"`);
      showToast(`Kategori "${newCat.name}" berhasil ditambahkan`);
      return newCat;
    },
    [setCategories, logActivity, showToast]
  );

  const updateCategory = useCallback(
    (id, data) => {
      const oldCat = categories.find((c) => c.id === id);
      setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
      if (oldCat && oldCat.name !== data.name) {
        setProducts((prev) =>
          prev.map((p) => (p.category === oldCat.name ? { ...p, category: data.name } : p))
        );
      }
      logActivity('Edit Kategori', `Memperbarui kategori "${data.name}"`);
      showToast(`Kategori "${data.name}" berhasil diperbarui`);
    },
    [categories, setCategories, setProducts, logActivity, showToast]
  );

  const deleteCategory = useCallback(
    (id) => {
      const target = categories.find((c) => c.id === id);
      if (!target) return { ok: false };
      const usedCount = products.filter((p) => p.category === target.name).length;
      if (usedCount > 0) {
        showToast(
          `Kategori "${target.name}" masih digunakan oleh ${usedCount} produk!`,
          'info'
        );
        return { ok: false, usedCount };
      }
      setCategories((prev) => prev.filter((c) => c.id !== id));
      logActivity('Hapus Kategori', `Menghapus kategori "${target.name}"`);
      showToast(`Kategori "${target.name}" berhasil dihapus`, 'info');
      return { ok: true };
    },
    [categories, products, setCategories, logActivity, showToast]
  );

  // ================= ARTICLE CRUD =================
  const addArticle = useCallback(
    (data) => {
      const newArticle = {
        ...data,
        id: `art-${Date.now()}`,
        publishedAt: data.publishedAt || new Date().toISOString().split('T')[0],
      };
      setArticles((prev) => [newArticle, ...prev]);
      logActivity('Tambah Artikel', `Menambahkan "${newArticle.title}" (${newArticle.status})`);
      showToast(`Artikel "${newArticle.title}" berhasil ditambahkan`);
      return newArticle;
    },
    [setArticles, logActivity, showToast]
  );

  const updateArticle = useCallback(
    (id, data) => {
      setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, ...data } : a)));
      logActivity('Edit Artikel', `Memperbarui "${data.title}"`);
      showToast(`Artikel "${data.title}" berhasil diperbarui`);
    },
    [setArticles, logActivity, showToast]
  );

  const deleteArticle = useCallback(
    (id) => {
      const target = articles.find((a) => a.id === id);
      setArticles((prev) => prev.filter((a) => a.id !== id));
      if (target) {
        logActivity('Hapus Artikel', `Menghapus "${target.title}"`);
        showToast(`Artikel "${target.title}" berhasil dihapus`, 'info');
      }
    },
    [articles, setArticles, logActivity, showToast]
  );

  // ================= CART & ORDERS =================
  const addToCart = useCallback(
    (product, qty = 1) => {
      if (!product) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + qty }
              : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            creatorName: product.creatorName,
            location: product.location,
            quantity: qty,
          },
        ];
      });
      showToast(`"${product.name}" ditambahkan ke keranjang`);
    },
    [setCart, showToast]
  );

  const updateCartQuantity = useCallback(
    (productId, quantity) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((item) => item.productId !== productId));
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        )
      );
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      showToast('Produk dihapus dari keranjang', 'info');
    },
    [setCart, showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const createOrder = useCallback(
    (orderPayload) => {
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const rand = Math.floor(1000 + Math.random() * 9000);
      const newOrder = {
        id: `KN-${dateStr}-${rand}`,
        ...orderPayload,
        status: 'Menunggu Konfirmasi',
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      logActivity(
        'Pesanan Baru',
        `Pesanan ${newOrder.id} oleh ${newOrder.customer.name}`
      );
      showToast(`Pesanan ${newOrder.id} berhasil dibuat!`);
      return newOrder;
    },
    [setOrders, setCart, logActivity, showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      logActivity('Update Status Pesanan', `${orderId} → ${status}`);
      showToast(`Status pesanan ${orderId} diubah menjadi "${status}"`);
    },
    [setOrders, logActivity, showToast]
  );

  const deleteOrder = useCallback(
    (orderId) => {
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
      logActivity('Hapus Pesanan', `Menghapus pesanan ${orderId}`);
      showToast(`Pesanan ${orderId} berhasil dihapus`, 'info');
    },
    [setOrders, logActivity, showToast]
  );

  return (
    <AppContext.Provider
      value={{
        // Data
        products,
        creators,
        categories,
        articles,
        activityLogs,
        // CRUD
        addProduct,
        updateProduct,
        deleteProduct,
        addCreator,
        updateCreator,
        deleteCreator,
        addCategory,
        updateCategory,
        deleteCategory,
        addArticle,
        updateArticle,
        deleteArticle,
        // User interactions
        favorites,
        toggleFavorite,
        isFavorite,
        categoryScores,
        locationScores,
        recentViews,
        trackProductView,
        // Cart & Orders
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        orders,
        createOrder,
        updateOrderStatus,
        deleteOrder,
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
