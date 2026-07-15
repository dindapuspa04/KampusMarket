import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, Linking, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StatusView from '../components/StatusView';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';

// Fungsi Konversi Kurs Global: $1 = Rp15.000
const formatRupiah = (usdPrice) => {
  const rupiahValue = Math.round(usdPrice * 15000);
  return 'Rp ' + rupiahValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const { toggleItem, isInCart } = useCart();

  async function loadDetail() {
    setStatus('loading');
    try {
      const data = await fetchProductById(productId);
      setProduct(data);
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  }

  useEffect(() => { loadDetail(); }, [productId]);

  if (status === 'loading') return <StatusView type="loading" message="Sedang memuat detail produk..." />;
  if (status === 'error') return <StatusView type="error" message="Gagal memuat detail produk." onRetry={loadDetail} />;

  const wishlisted = isInCart(product.id);
  const hargaRupiah = formatRupiah(product.price);
  
  // Ambil nama reviewer dummy untuk representasi mahasiswa penjual lapak
  const sellerName = product.reviews && product.reviews.length > 0 ? product.reviews[0].reviewerName : "Kakanda UIR";
  const itemCondition = product.discountPercentage ? Math.round(100 - product.discountPercentage) : 90;

  // Intent Aksi Kirim Draf Pesan Pembelian Otomatis ke WhatsApp
  const handleWhatsAppChat = () => {
    const message = `Halo ${sellerName}, saya berminat membeli produk preloved "${product.title}" seharga ${hargaRupiah} yang dipasang di KampusMarket. Apakah bisa janjian COD di area kampus?`;
    const phoneNumber = "6281234567890";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    Linking.openURL(url).catch(() => {
      alert("Gagal membuka WhatsApp. Pastikan aplikasi resmi WhatsApp telah terinstall pada perangkat Anda.");
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        <View style={styles.cardContainer}>
          
          {/* FOTO UTAMA PRODUK */}
          <View style={styles.imageWrap}>
            <Image source={{ uri: product.thumbnail }} style={styles.image} />
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={22} color="#1E293B" />
            </TouchableOpacity>
          </View>

          {/* AREA DATA SPESIFIKASI */}
          <View style={styles.body}>
            <Text style={styles.title}>{product.title}</Text>

            <View style={styles.metaRow}>
              <Text style={styles.catBadge}>{product.category}</Text>
              <View style={styles.ratBadge}>
                <Ionicons name="star" size={13} color="#F59E0B" />
                <Text style={styles.ratText}>{product.rating} Rating</Text>
              </View>
              <Text style={[styles.condText, { color: itemCondition > 85 ? '#10B981' : '#F59E0B' }]}>
                Kondisi Fisik {itemCondition}%
              </Text>
            </View>

            <Text style={styles.price}>{hargaRupiah}</Text>
            <Text style={styles.stock}>Ketersediaan: Sisa {product.stock} barang di lapak</Text>

            <View style={styles.line} />

            <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
            <Text style={styles.descText}>{product.description}</Text>

            {product.brand ? (
              <>
                <Text style={styles.sectionTitle}>Merek / Brand Asli</Text>
                <Text style={styles.descText}>{product.brand}</Text>
              </>
            ) : null}

            <View style={styles.line} />

            {/* KARTU IDENTITAS INTERNAL PENJUAL MAHASISWA */}
            <View style={styles.sellerCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarTxt}>{sellerName.charAt(0).toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sellLabel}>Penjual Barang</Text>
                <Text style={styles.sellName}>{sellerName}</Text>
              </View>
              <View style={styles.ktmBadge}>
                <Ionicons name="shield-checkmark" size={12} color="#10B981" />
                <Text style={styles.ktmText}>KTM Aktif</Text>
              </View>
            </View>

            {/* MAP TITIK KUMPUL COD UIR */}
            <View style={styles.locCard}>
              <Ionicons name="location" size={22} color="#4F46E5" />
              <View style={{ flex: 1 }}>
                <Text style={styles.locTitle}>Rekomendasi Titik Ketemu COD</Text>
                <Text style={styles.locDesc}>Teras Perpustakaan Pusat UIR atau Selasar Gedung Rektorat</Text>
              </View>
            </View>

          </View>
        </View>
      </ScrollView>

      {/* FOOTER BAR DENGAN TOMBOL BELI COD UTANPA HAPUS LOGIKA */}
      <View style={styles.footerWrapper}>
        <View style={styles.footer}>
          
          {/* Tombol Simpan Favorit */}
          <TouchableOpacity 
            style={[styles.wishBtn, wishlisted && styles.wishBtnAct]} 
            onPress={() => toggleItem(product)}
            activeOpacity={0.8}
          >
            <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={22} color={wishlisted ? "#EF4444" : "#64748B"} />
          </TouchableOpacity>

          {/* TOMBOL BELI NYATA HUBUNG KE WA */}
          <TouchableOpacity style={styles.chatBtn} onPress={handleWhatsAppChat} activeOpacity={0.8}>
            <Ionicons name="cart" size={20} color="#FFFFFF" />
            <Text style={styles.chatBtnTxt}>Beli Sekarang (COD via WA)</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { alignItems: 'center', paddingBottom: 110 },
  cardContainer: { width: '100%', maxWidth: 560, backgroundColor: '#FFFFFF' },
  imageWrap: { width: '100%', aspectRatio: 1.2, backgroundColor: '#F1F5F9', position: 'relative' },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  backBtn: { position: 'absolute', top: Platform.OS === 'web' ? 20 : 44, left: 16, backgroundColor: '#FFFFFF', borderRadius: 99, padding: 8, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 5, elevation: 2 },
  body: { padding: 20, marginTop: -20, backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  catBadge: { fontSize: 11, fontWeight: '700', color: '#4F46E5', backgroundColor: '#EEF2FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, textTransform: 'capitalize' },
  ratBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  ratText: { fontSize: 11, fontWeight: '700', color: '#D97706' },
  condText: { fontSize: 12, fontWeight: '700' },
  price: { fontSize: 26, fontWeight: '800', color: '#4F46E5', marginTop: 14 },
  stock: { fontSize: 13, color: '#64748B', marginTop: 4 },
  line: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 18 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginTop: 2, marginBottom: 8 },
  descText: { fontSize: 14, color: '#475569', lineHeight: 22, marginBottom: 4 },
  sellerCard: { flexDirection: 'row', alignItems: 'center', padding: 14, backgroundColor: '#F8FAFC', borderRadius: 14, gap: 12, borderWidth: 1, borderColor: '#F1F5F9' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E0E7FF', alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: '#4F46E5', fontWeight: '700', fontSize: 16 },
  sellLabel: { fontSize: 11, color: '#64748B', fontWeight: '500' },
  sellName: { fontSize: 14, fontWeight: '700', color: '#0F172A', marginTop: 1 },
  ktmBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: '#E6F4EA', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  ktmText: { fontSize: 11, color: '#137333', fontWeight: '700' },
  locCard: { flexDirection: 'row', alignItems: 'center', padding: 14, backgroundColor: '#EEF2FF', borderRadius: 14, gap: 12, marginTop: 14 },
  locTitle: { fontSize: 13, fontWeight: '700', color: '#1E1B4B' },
  locDesc: { fontSize: 12, color: '#4338CA', marginTop: 2 },
  footerWrapper: { position: 'absolute', bottom: 0, left: 0, right: 0, alignItems: 'center' },
  footer: { width: '100%', maxWidth: 560, flexDirection: 'row', padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#F1F5F9', gap: 12, paddingBottom: Platform.OS === 'ios' ? 28 : 16 },
  wishBtn: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8FAFC' },
  wishBtnAct: { backgroundColor: '#FFF5F5', borderColor: '#FEE2E2' },
  chatBtn: { flex: 1, flexDirection: 'row', backgroundColor: '#10B981', borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14 },
  chatBtnTxt: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' }
});