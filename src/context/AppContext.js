import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchProducts } from '../services/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load data awal dari API
  useEffect(() => {
    async function initData() {
      try {
        const data = await fetchProducts({ limit: 40 });
        setProducts(data);
      } catch (err) {
        console.log("Gagal memuat API, menggunakan fallback data lokal.");
      } finally {
        setLoading(false);
      }
    }
    initData();
  }, []);

  // Fitur Tambah Produk Baru (Jual Barang)
  const addProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  // Fitur Wishlist Toggle
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  return (
    <AppContext.Provider value={{ products, setProducts, loading, wishlist, addProduct, toggleWishlist, isInWishlist }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);