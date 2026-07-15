import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';
import Button from './Button';

/**
 * Komponen reusable untuk menampilkan status: loading, error, atau kosong.
 * Dipakai di halaman Katalog Produk saat memuat data dari API.
 */
export default function StatusView({ type = 'loading', message, onRetry }) {
  if (type === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.message}>{message || 'Sedang memuat data...'}</Text>
      </View>
    );
  }

  if (type === 'error') {
    return (
      <View style={styles.container}>
        <Ionicons name="cloud-offline-outline" size={40} color={colors.danger} />
        <Text style={styles.message}>{message || 'Gagal memuat data.'}</Text>
        {onRetry && (
          <Button title="Coba Lagi" variant="outline" onPress={onRetry} style={styles.retryBtn} />
        )}
      </View>
    );
  }

  // empty
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={40} color={colors.textMuted} />
      <Text style={styles.message}>{message || 'Tidak ada data ditemukan.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
  retryBtn: {
    marginTop: 16,
    paddingHorizontal: 32,
  },
});
