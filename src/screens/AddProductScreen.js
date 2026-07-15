import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function AddProductScreen({ navigation }) {
  const { addProduct } = useApp();
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('electronics');
  const [description, setDescription] = useState('');

  const handleUpload = () => {
    if (!title || !price) {
      alert('Nama produk dan Harga wajib diisi!');
      return;
    }

    const newProduct = {
      id: Date.now(), // Generate ID unik sementara
      title,
      price: parseFloat(price),
      category,
      description,
      rating: 5.0,
      thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80' // Placeholder gambar estetik
    };

    addProduct(newProduct);
    alert('Produk kamu berhasil diiklankan di kampus!');
    navigation.navigate('Beranda'); // Kembali ke halaman Home
    
    // Reset Form
    setTitle(''); setPrice(''); setDescription('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.centerContainer}>
      <View style={styles.formCard}>
        <Text style={styles.headerTitle}>Jual Barang Bekasmu 🚀</Text>
        <Text style={styles.headerSubtitle}>Bantu mahasiswa lain mendapatkan barang murah berkualitas.</Text>

        <Text style={styles.label}>Nama Barang / Produk</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Contoh: Kalkulator Ilmiah Casio / Kipas Angin Kos" />

        <Text style={styles.label}>Harga Jual ($)</Text>
        <TextInput style={styles.input} value={price} onChangeText={setPrice} placeholder="Contoh: 15" keyboardType="numeric" />

        <Text style={styles.label}>Kategori Barang</Text>
        <View style={styles.categoryRow}>
          {['electronics', 'furniture', 'books'].map((cat) => (
            <TouchableOpacity 
              key={cat} 
              style={[styles.catChip, category === cat && styles.catChipActive]} 
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.catChipText, category === cat && styles.catChipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Deskripsi Kondisi Barang</Text>
        <TextInput 
          style={[styles.input, { height: 80, paddingTop: 10 }]} 
          value={description} 
          onChangeText={setDescription} 
          placeholder="Jelaskan minus pemakaian atau kelengkapan barang..."
          multiline={true} 
        />

        <TouchableOpacity style={styles.submitBtn} onPress={handleUpload} activeOpacity={0.8}>
          <Ionicons name="cloud-upload-outline" size={20} color="#FFFFFF" />
          <Text style={styles.submitBtnText}>Pasang Iklan Sekarang</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F5' },
  centerContainer: { padding: 20, alignItems: 'center' },
  formCard: { width: '100%', maxWidth: 500, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#E4E4E7' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#18181B', marginBottom: 4 },
  headerSubtitle: { fontSize: 12, color: '#71717A', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '700', color: '#4F46E5', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#F4F4F5', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#E4E4E7', fontSize: 14, color: '#18181B' },
  categoryRow: { flexDirection: 'row', gap: 8, marginVertical: 4 },
  catChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, backgroundColor: '#F4F4F5', borderWidth: 1, borderColor: '#E4E4E7' },
  catChipActive: { backgroundColor: '#4F46E5', borderColor: '#4F46E5' },
  catChipText: { fontSize: 12, fontWeight: '600', color: '#71717A', textTransform: 'capitalize' },
  catChipTextActive: { color: '#FFFFFF' },
  submitBtn: { flexDirection: 'row', backgroundColor: '#4F46E5', borderRadius: 12, paddingVertical: 14, alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 24 },
  submitBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' }
});