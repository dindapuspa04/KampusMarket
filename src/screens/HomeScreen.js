import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import InputField from '../components/InputField';
import ProductCard from '../components/ProductCard';
import StatusView from '../components/StatusView';
import { fetchProducts, fetchCategories } from '../services/api';
import { useCart } from '../context/CartContext';
import colors, { shadow } from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('loading');
  const [showDropdown, setShowDropdown] = useState(false); // Mengatur buka-tutup filter
  const { toggleItem, isInCart } = useCart();

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const [productList, categoryList] = await Promise.all([
        fetchProducts({ limit: 80 }), // Diperbanyak menjadi 80 produk yang ditarik
        fetchCategories(),
      ]);
      setProducts(productList);
      setCategories(['all', ...categoryList]);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = p.title.toLowerCase().includes(search.trim().toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, activeCategory, search]);

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <LinearGradient
          colors={[colors.primary || '#4F46E5', colors.gradientEnd || '#6C5CE7']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, shadow.medium]}
        >
          <View style={styles.headerContent}>
            <Text style={styles.greeting}>Halo, selamat datang 👋</Text>
            <Text style={styles.title}>Cari barang bekas mahasiswa</Text>

            <View style={styles.searchWrap}>
              <InputField
                value={search}
                onChangeText={setSearch}
                placeholder="Cari produk di kampus..."
                icon={<Ionicons name="search" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />}
              />
            </View>
          </View>
        </LinearGradient>
      </View>

      <View style={styles.mainContent}>
        {/* FITUR BARU: PANEL DROPDOWN KATEGORI YANG RINGKAS */}
        {status === 'success' && (
          <View style={styles.filterSection}>
            <TouchableOpacity 
              style={styles.dropdownTrigger} 
              onPress={() => setShowDropdown(!showDropdown)}
            >
              <View style={styles.dropdownLeft}>
                <Ionicons name="options-outline" size={18} color="#4F46E5" />
                <Text style={styles.dropdownTitle}>
                  Kategori: <Text style={styles.activeCategoryText}>{activeCategory === 'all' ? 'Semua Produk' : activeCategory}</Text>
                </Text>
              </View>
              <Ionicons name={showDropdown ? "chevron-up" : "chevron-down"} size={18} color="#71717A" />
            </TouchableOpacity>

            {showDropdown && (
              <View style={[styles.dropdownMenu, shadow.medium]}>
                <ScrollView style={{ maxHeight: 200 }} nestedScrollEnabled={true}>
                  {categories.map((cat) => (
                    <TouchableOpacity 
                      key={cat} 
                      style={[styles.dropdownItem, activeCategory === cat && styles.dropdownItemActive]}
                      onPress={() => {
                        setActiveCategory(cat);
                        setShowDropdown(false);
                      }}
                    >
                      <Text style={[styles.dropdownItemText, activeCategory === cat && styles.dropdownItemTextActive]}>
                        {cat === 'all' ? '✨ Semua Kategori' : cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>
        )}

        {status === 'loading' && <StatusView type="loading" message="Sedang memuat produk..." />}
        {status === 'error' && <StatusView type="error" message="Gagal memuat produk." onRetry={loadData} />}
        {status === 'success' && filteredProducts.length === 0 && <StatusView type="empty" message="Produk tidak ditemukan." />}

        {status === 'success' && filteredProducts.length > 0 && (
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            initialNumToRender={8}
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

// Tambahkan komponen ScrollView palsu/ringkas untuk simulasi di web
import { ScrollView } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F5',
  },
  headerWrapper: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#F4F4F5',
  },
  header: {
    width: '100%',
    maxWidth: 600,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 28,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 10,
  },
  headerContent: {
    width: '100%',
  },
  greeting: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '500',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
    marginTop: 4,
    marginBottom: 16,
  },
  searchWrap: {
    marginBottom: -16,
  },
  mainContent: {
    flex: 1,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    position: 'relative',
  },
  filterSection: {
    paddingHorizontal: 16,
    marginBottom: 14,
    zIndex: 999, // Menjamin dropdown melayang di atas list produk
  },
  dropdownTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E4E7',
  },
  dropdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dropdownTitle: {
    fontSize: 14,
    color: '#71717A',
    fontWeight: '500',
  },
  activeCategoryText: {
    color: '#18181B',
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    zIndex: 1000,
    elevation: 5,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F4F5',
  },
  dropdownItemActive: {
    backgroundColor: '#EEF2FF',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#3F3F46',
    textTransform: 'capitalize',
  },
  dropdownItemTextActive: {
    color: '#4F46E5',
    fontWeight: '700',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 32,
  },
});