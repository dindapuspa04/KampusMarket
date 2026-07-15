import React, { createContext, useContext, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginRequest, registerRequest } from '../services/api';

const AuthContext = createContext(null);

const STORAGE_KEY = '@kampusmarket_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // PERBAIKAN: Memaksa hapus sesi lama saat aplikasi pertama dibuka agar halaman login muncul
  React.useEffect(() => {
    (async () => {
      try {
        // Hapus baris komentar di bawah ini jika nanti ingin fitur auto-login aktif kembali
        await AsyncStorage.removeItem(STORAGE_KEY); 
        
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setUser(JSON.parse(stored));
      } catch (e) {
        // abaikan, anggap belum login
      } finally {
        setInitializing(false);
      }
    })();
  }, []);

  const login = useCallback(async (username, password) => {
    const data = await loginRequest({ username, password });
    const loggedInUser = {
      id: data.id,
      name: `${data.firstName} ${data.lastName || ''}`.trim(),
      email: data.email,
      username: data.username,
      image: data.image,
    };
    setUser(loggedInUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
    return loggedInUser;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const data = await registerRequest({ name, email, password });
    const newUser = {
      id: data.id,
      name,
      email,
      username: email.split('@')[0],
      image: data.image || null,
    };
    setUser(newUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    return newUser;
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = { user, initializing, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider');
  return ctx;
}