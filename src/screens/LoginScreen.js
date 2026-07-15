import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import InputField from '../components/InputField';
import colors, { shadow } from '../theme/colors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  // Field login (Default DummyJSON)
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');

  // Field daftar
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState({});

  function validateLogin() {
    const e = {};
    if (!username.trim()) e.username = 'Username wajib diisi';
    if (!password) e.password = 'Password wajib diisi';
    else if (password.length < 6) e.password = 'Password minimal 6 karakter';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateRegister() {
    const e = {};
    if (!name.trim()) e.name = 'Nama lengkap wajib diisi';
    if (!email.trim()) e.email = 'Email wajib diisi';
    else if (!EMAIL_REGEX.test(email.trim())) e.email = 'Format email tidak valid';
    if (!regPassword) e.password = 'Password wajib diisi';
    else if (regPassword.length < 6) e.password = 'Password minimal 6 karakter';
    if (confirmPassword !== regPassword) e.confirmPassword = 'Konfirmasi password tidak cocok';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    setServerError('');
    const isValid = mode === 'login' ? validateLogin() : validateRegister();
    if (!isValid) return;

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(username.trim(), password);
      } else {
        await register(name.trim(), email.trim(), regPassword);
      }
    } catch (err) {
      setServerError(err.message || 'Gagal terhubung ke server, silakan coba lagi');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Kontainer Utama untuk Menjaga Skalabilitas Screen */}
        <View style={styles.authCard}>
          
          {/* HERO BANNER GRADIENT PREMIUM */}
          <LinearGradient
            colors={[colors.gradientStart || '#4F46E5', colors.gradientEnd || '#7C3AED']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.hero, shadow.medium]}
          >
            <View style={styles.logoCircle}>
              <Ionicons name="storefront" size={28} color="#FFFFFF" />
            </View>
            <Text style={styles.appName}>KampusMarket</Text>
            <Text style={styles.tagline}>Marketplace Barang Bekas Mahasiswa</Text>
          </LinearGradient>

          {/* TAB ALUR LOGIN / REGISTER */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tabItem, mode === 'login' && styles.tabItemActive]}
              onPress={() => {
                setMode('login');
                setErrors({});
                setServerError('');
              }}
            >
              <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>Masuk Akun</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.tabItem, mode === 'register' && styles.tabItemActive]}
              onPress={() => {
                setMode('register');
                setErrors({});
                setServerError('');
              }}
            >
              <Text style={[styles.tabText, mode === 'register' && styles.tabTextActive]}>Daftar Baru</Text>
            </TouchableOpacity>
          </View>

          {/* AREA DYNAMIC FORM */}
          <View style={styles.formContainer}>
            {mode === 'login' ? (
              <>
                <InputField
                  label="Username Akun Dummy"
                  value={username}
                  onChangeText={setUsername}
                  placeholder="Masukkan username (cth: emilys)"
                  error={errors.username}
                />
                <InputField
                  label="Kata Sandi / Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Masukkan password akun"
                  secureTextEntry
                  error={errors.password}
                />
                <View style={styles.hintContainer}>
                  <Ionicons name="information-circle-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.hint}>
                    Gunakan kredensial pengujian: <Text style={styles.boldHint}>emilys / emilyspass</Text>
                  </Text>
                </View>
              </>
            ) : (
              <>
                <InputField
                  label="Nama Lengkap"
                  value={name}
                  onChangeText={setName}
                  placeholder="Nama sesuai KTM"
                  autoCapitalize="words"
                  error={errors.name}
                />
                <InputField
                  label="Email Mahasiswa"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="nim@student.uir.ac.id"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={errors.email}
                />
                <InputField
                  label="Password Baru"
                  value={regPassword}
                  onChangeText={setRegPassword}
                  placeholder="Minimal 6 karakter unik"
                  secureTextEntry
                  error={errors.password}
                />
                <InputField
                  label="Konfirmasi Password Baru"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Ketik ulang password baru Anda"
                  secureTextEntry
                  error={errors.confirmPassword}
                />
              </>
            )}

            {serverError ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={16} color={colors.danger || '#EF4444'} />
                <Text style={styles.serverError}>{serverError}</Text>
              </View>
            ) : null}

            {/* ACTION BUTTON UTAMA */}
            <Button
              title={mode === 'login' ? 'Masuk ke Marketplace' : 'Selesaikan Pendaftaran'}
              onPress={handleSubmit}
              loading={loading}
              style={{ marginTop: 16, paddingVertical: 14, borderRadius: 12 }}
            />
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  authCard: {
    width: '100%',
    maxWidth: 460, // Menghindari tampilan melebar di layar tab/web desktop
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    ...shadow.medium,
  },
  hero: {
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: 28,
    marginBottom: 24,
  },
  logoCircle: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  tagline: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
    fontWeight: '500',
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#F4F4F5',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabItemActive: {
    backgroundColor: '#FFFFFF',
    ...shadow.soft,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#71717A',
  },
  tabTextActive: {
    color: '#4F46E5',
    fontWeight: '700',
  },
  formContainer: {
    width: '100%',
  },
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 8,
    marginTop: -4,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  hint: {
    fontSize: 12,
    color: '#64748B',
    flex: 1,
  },
  boldHint: {
    fontWeight: '700',
    color: '#4F46E5',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FEF2F2',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  serverError: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
});