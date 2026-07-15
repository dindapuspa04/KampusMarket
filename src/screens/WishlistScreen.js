import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import ProductCard from '../components/ProductCard';
import StatusView from '../components/StatusView';
import { useCart } from '../context/CartContext';

export default function WishlistScreen({ navigation }) {
  const { items, toggleItem, isInCart } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        
        {/* HEADER WISHLIST */}
        <View style={styles.header}>
          <Text style={styles.title}>Wishlist Saya ❤️</Text>
          <Text style={styles.subtitle}>{items.length} barang bekas disimpan</Text>
        </View>

        {/* LOGIKA STRUKTUR KOSONG / ADA DATA */}
        {items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <StatusView type="empty" message="Belum ada produk di wishlist kamu." />
            <TouchableOpacity 
              style={styles.exploreBtn}
              onPress={() => navigation.navigate('Home')}
              activeOpacity={0.8}
            >
              <Text style={styles.exploreBtnText}>Cari Barang Di Katolog</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
                onToggleWishlist={() => toggleItem(item)}
                isWishlisted={isInCart(item.id)}
              />
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F5', 
  },
  mainContent: {
    flex: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#18181B',
  },
  subtitle: {
    fontSize: 13,
    color: '#71717A',
    fontWeight: '500',
    marginTop: 2,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 32,
  },
  emptyContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: -40,
  },
  exploreBtn: { 
    marginTop: 20, 
    backgroundColor: '#4F46E5', 
    paddingHorizontal: 24, 
    paddingVertical: 12, 
    borderRadius: 10,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  exploreBtnText: { 
    color: '#FFFFFF', 
    fontWeight: '700',
    fontSize: 14,
  },
});