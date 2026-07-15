import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Fungsi Konversi Kurs Global: $1 = Rp15.000
const formatRupiah = (usdPrice) => {
  const rupiahValue = Math.round(usdPrice * 15000);
  return 'Rp ' + rupiahValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

export default function ProductCard({ product, onPress, onToggleWishlist, isWishlisted }) {
  // Hitung tingkat kemulusan barang preloved dari data diskon API
  const itemCondition = product.discountPercentage ? Math.round(100 - product.discountPercentage) : 90;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.95}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
        
        {/* Tombol Simpan/Wishlist Melayang */}
        <TouchableOpacity style={styles.wishlistBadge} onPress={onToggleWishlist} activeOpacity={0.8}>
          <Ionicons 
            name={isWishlisted ? "heart" : "heart-outline"} 
            size={18} 
            color={isWishlisted ? "#EF4444" : "#64748B"} 
          />
        </TouchableOpacity>
        
        {/* Indikator Kondisi Fisik Fleksibel */}
        <View style={[styles.condBadge, { backgroundColor: itemCondition > 85 ? '#10B981' : '#F59E0B' }]}>
          <Text style={styles.condBadgeText}>{itemCondition}% Mulus</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.category} numberOfLines={1}>{product.category}</Text>
        <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        <Text style={styles.price}>{formatRupiah(product.price)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '48%',
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  imageContainer: { width: '100%', aspectRatio: 1, backgroundColor: '#F8FAFC', position: 'relative' },
  image: { width: '100%', height: '100%' },
  wishlistBadge: { 
    position: 'absolute', 
    top: 8, 
    right: 8, 
    backgroundColor: 'rgba(255,255,255,0.95)', 
    borderRadius: 99, 
    padding: 6, 
    shadowColor: '#000', 
    shadowOpacity: 0.08, 
    shadowRadius: 3, 
    elevation: 1 
  },
  condBadge: { position: 'absolute', bottom: 8, left: 8, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  condBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  info: { padding: 12 },
  category: { fontSize: 10, fontWeight: '700', color: '#6366F1', textTransform: 'uppercase', marginBottom: 2, letterSpacing: 0.4 },
  title: { fontSize: 14, fontWeight: '600', color: '#1E293B', marginBottom: 4 },
  price: { fontSize: 15, fontWeight: '800', color: '#4F46E5' },
});