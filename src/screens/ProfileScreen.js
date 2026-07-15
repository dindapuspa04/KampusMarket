import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  Modal, 
  Alert,
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors, { shadow } from '../theme/colors';

export default function ProfileScreen({ navigation }) {
  // 1. STATE UNTUK DATA PROFIL (Dinamis & Bisa Diedit)
  const [profile, setProfile] = useState({
    name: 'Emily Johnson',
    email: 'emily.johnson@x.dummyjson.com',
    username: 'emilys',
    phone: '+62 812-3456-7890',
    address: 'Jl. Kampus Merdeka No. 45, Pekanbaru',
    status: 'Mahasiswa Aktif',
    transaksi: 12,
    wishlist: 5,
    rating: 4.9
  });

  // 2. STATE UNTUK MODAL EDIT & FORM INPUT SEMENTARA
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editForm, setEditForm] = useState({ ...profile });

  // Fungsi membuka modal dan menyalin data saat ini ke form edit
  const handleOpenEdit = () => {
    setEditForm({ ...profile });
    setIsEditModalVisible(true);
  };

  // Fungsi menyimpan perubahan dari form edit ke data utama
  const handleSaveProfile = () => {
    if (!editForm.name.trim() || !editForm.username.trim()) {
      alert('Nama dan Username tidak boleh kosong!');
      return;
    }
    setProfile({ ...editForm });
    setIsEditModalVisible(false);
    
    const successMsg = 'Profil berhasil diperbarui!';
    if (Platform.OS === 'web') alert(successMsg);
  };

  // Fungsi untuk tombol logout & menu aktivitas lainnya
  const handleAction = (menuName) => {
    alert(`Membuka menu: ${menuName}`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      
      {/* ================= HEADER KARTU PROFIL UTAMA ================= */}
      <View style={[styles.profileCard, shadow.soft]}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{profile.status}</Text>
        </View>
        
        {/* Placeholder Avatar Lingkaran */}
        <View style={styles.avatarContainer}>
          <Ionicons name="person" size={40} color="#9CA3AF" />
        </View>

        <Text style={styles.profileName}>{profile.name}</Text>
        <Text style={styles.profileEmail}>{profile.email}</Text>

        {/* TOMBOL EDIT PROFIL */}
        <TouchableOpacity style={styles.editBtn} onPress={handleOpenEdit} activeOpacity={0.7}>
          <Ionicons name="create-outline" size={14} color="#4F46E5" style={{ marginRight: 4 }} />
          <Text style={styles.editBtnText}>Edit Profil</Text>
        </TouchableOpacity>
      </View>

      {/* ================= STATISTIK PROFIL ================= */}
      <View style={[styles.statsRow, shadow.soft]}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{profile.transaksi}</Text>
          <Text style={styles.statLabel}>Transaksi</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{profile.wishlist}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{profile.rating}</Text>
          <Text style={styles.statLabel}>Rating Penjual</Text>
        </View>
      </View>

      {/* ================= INFORMASI PRIBADI ================= */}
      <View style={[styles.infoSection, shadow.soft]}>
        <Text style={styles.sectionTitle}>INFORMASI PRIBADI</Text>

        <View style={styles.infoRow}>
          <View style={styles.iconWrap}>
            <Ionicons name="person-outline" size={18} color="#4F46E5" />
          </View>
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoLabel}>Username</Text>
            <Text style={styles.infoValue}>{profile.username}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.iconWrap}>
            <Ionicons name="call-outline" size={18} color="#4F46E5" />
          </View>
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoLabel}>Nomor Telepon</Text>
            <Text style={styles.infoValue}>{profile.phone}</Text>
          </View>
        </View>

        <View style={styles.infoRow} style={{ ...styles.infoRow, borderBottomWidth: 0 }}>
          <View style={styles.iconWrap}>
            <Ionicons name="location-outline" size={18} color="#4F46E5" />
          </View>
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoLabel}>Alamat Lengkap</Text>
            <Text style={styles.infoValue}>{profile.address}</Text>
          </View>
        </View>
      </View>

      {/* ================= AKTIVITAS SAYA ================= */}
      <View style={[styles.infoSection, shadow.soft]}>
        <Text style={styles.sectionTitle}>AKTIVITAS SAYA</Text>

        <TouchableOpacity style={styles.actionRow} onPress={() => handleAction('Barang Favorit Saya')}>
          <View style={styles.actionLeft}>
            <Ionicons name="heart" size={18} color="#4F46E5" />
            <Text style={styles.actionText}>Barang Favorit Saya</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionRow} onPress={() => handleAction('Riwayat Transaksi')}>
          <View style={styles.actionLeft}>
            <Ionicons name="receipt" size={18} color="#4F46E5" />
            <Text style={styles.actionText}>Riwayat Transaksi</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionRow} style={{ ...styles.actionRow, borderBottomWidth: 0 }} onPress={() => handleAction('Keamanan & Sandi')}>
          <View style={styles.actionLeft}>
            <Ionicons name="shield-checkmark" size={18} color="#10B981" />
            <Text style={styles.actionText}>Keamanan & Sandi</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      {/* TOMBOL KELUAR AKUN */}
      <TouchableOpacity 
        style={[styles.logoutBtn, shadow.soft]} 
        onPress={() => alert('Keluar dari akun...')}
      >
        <Ionicons name="log-out-outline" size={18} color="#EF4444" style={{ marginRight: 6 }} />
        <Text style={styles.logoutText}>Keluar Akun</Text>
      </TouchableOpacity>


      {/* ================= FITUR BARU: MODAL EDIT PROFIL POPUP ================= */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={isEditModalVisible}
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, shadow.medium]}>
            <Text style={styles.modalTitle}>Ubah Profil Anda</Text>

            {/* Input Nama Lengkap */}
            <Text style={styles.inputLabel}>Nama Lengkap</Text>
            <TextInput
              style={styles.input}
              value={editForm.name}
              onChangeText={(text) => setEditForm({ ...editForm, name: text })}
              placeholder="Masukkan nama lengkap"
            />

            {/* Input Username */}
            <Text style={styles.inputLabel}>Username</Text>
            <TextInput
              style={styles.input}
              value={editForm.username}
              onChangeText={(text) => setEditForm({ ...editForm, username: text })}
              placeholder="Masukkan username"
            />

            {/* Input Nomor Telepon */}
            <Text style={styles.inputLabel}>Nomor Telepon</Text>
            <TextInput
              style={styles.input}
              value={editForm.phone}
              onChangeText={(text) => setEditForm({ ...editForm, phone: text })}
              placeholder="Masukkan nomor telepon"
              keyboardType="phone-pad"
            />

            {/* Input Alamat */}
            <Text style={styles.inputLabel}>Alamat Lengkap</Text>
            <TextInput
              style={[styles.input, { height: 60, paddingTop: 8 }]}
              value={editForm.address}
              onChangeText={(text) => setEditForm({ ...editForm, address: text })}
              placeholder="Masukkan alamat lengkap"
              multiline={true}
            />

            {/* Baris Tombol Aksi */}
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelModalBtn} 
                onPress={() => setIsEditModalVisible(false)}
              >
                <Text style={styles.cancelModalBtnText}>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.saveModalBtn} 
                onPress={handleSaveProfile}
              >
                <Text style={styles.saveModalBtnText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F5',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
    width: '100%',
    maxWidth: 500, // Menjaga layout tetap elegan di tengah layar (Web view responsive)
    alignSelf: 'center',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    position: 'relative',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4E4E7',
  },
  statusBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 9.5,
    color: '#3B82F6',
    fontWeight: '700',
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 99,
    backgroundColor: '#F4F4F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E4E4E7',
  },
  profileName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18181B',
  },
  profileEmail: {
    fontSize: 12,
    color: '#71717A',
    marginTop: 2,
    marginBottom: 14,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E4E7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
  },
  editBtnText: {
    fontSize: 11,
    color: '#4F46E5',
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E4E4E7',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#18181B',
  },
  statLabel: {
    fontSize: 11,
    color: '#71717A',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E4E4E7',
    height: '80%',
    alignSelf: 'center',
  },
  infoSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4E4E7',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F4F5',
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoTextWrap: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    color: '#71717A',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 13,
    color: '#18181B',
    fontWeight: '600',
    marginTop: 1,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F4F5',
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionText: {
    fontSize: 13,
    color: '#18181B',
    fontWeight: '600',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5F5',
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '700',
  },
  
  // MODERN INTERACTIVE MODAL STYLES
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(24, 24, 27, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18181B',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#F4F4F5',
    borderWidth: 1,
    borderColor: '#E4E4E7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: '#18181B',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  cancelModalBtn: {
    flex: 1,
    backgroundColor: '#F4F4F5',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E4E7',
  },
  cancelModalBtnText: {
    color: '#71717A',
    fontWeight: '600',
    fontSize: 13,
  },
  saveModalBtn: {
    flex: 1,
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveModalBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
});