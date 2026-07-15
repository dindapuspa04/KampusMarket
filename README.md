# KampusMarket

Aplikasi marketplace jual-beli barang bekas mahasiswa (MVP) — Tugas UAS Praktikum Pemrograman Mobile.

Dibuat dengan **React Native + Expo**, data produk diambil dari API publik **DummyJSON**.

## Cara Menjalankan

```bash
npm install
npx expo start
```

Lalu scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a` untuk emulator Android / `i` untuk simulator iOS.

## Akun untuk Login (simulasi via DummyJSON)

Gunakan salah satu akun uji resmi DummyJSON, contoh:
- Username: `emilys`
- Password: `emilyspass`

Field login sudah diisi otomatis dengan akun contoh di atas. Daftar akun uji lain bisa dilihat di https://dummyjson.com/docs/auth.

Atau gunakan tab **"Daftar Akun"** untuk mencoba alur registrasi (nama, email, password divalidasi sebelum dikirim ke server).

## Struktur Folder

```
KampusMarket/
├── App.js                     # Entry point, membungkus semua Provider
├── src/
│   ├── components/            # Komponen reusable
│   │   ├── Button.js
│   │   ├── InputField.js
│   │   ├── ProductCard.js
│   │   └── StatusView.js      # loading / error / empty state
│   ├── context/
│   │   ├── AuthContext.js     # State login, register, logout, cek sesi tersimpan
│   │   └── CartContext.js     # State wishlist
│   ├── navigation/
│   │   ├── RootNavigator.js   # Login -> MainTabs, wajib login dulu
│   │   └── MainTabs.js        # Tab: Home, Wishlist, Profil
│   ├── screens/
│   │   ├── LoginScreen.js     # Form Login/Daftar + validasi
│   │   ├── HomeScreen.js      # Katalog produk: FlatList, search, filter kategori
│   │   ├── ProductDetailScreen.js
│   │   ├── WishlistScreen.js
│   │   └── ProfileScreen.js
│   ├── services/
│   │   └── api.js             # Semua pemanggilan ke DummyJSON
│   └── theme/
│       └── colors.js
```

## Pemetaan Ketentuan Wajib → Implementasi

| # | Ketentuan | Implementasi |
|---|-----------|---------------|
| 1 | Layout (Flexbox), 3 halaman utama, responsif | `LoginScreen`, `HomeScreen`, `ProductDetailScreen` — semua pakai Flexbox & `Dimensions` agar menyesuaikan lebar layar |
| 2 | Minimal 3 komponen reusable | `Button`, `InputField`, `ProductCard`, `StatusView` (4 komponen) |
| 3 | Lists dengan FlatList | `HomeScreen` (grid 2 kolom) & `WishlistScreen` |
| 4 | State & Hooks: search + filter | `HomeScreen` — `useState` + `useMemo` supaya filter tidak menghitung ulang berlebihan |
| 5 | Form dengan validasi | `LoginScreen` — validasi nama, format email (regex), panjang password (≥6 karakter) sebelum submit |
| 6 | Navigasi: bottom tab + wajib login dulu | `RootNavigator` (Stack) + `MainTabs` (Bottom Tabs: Home, Wishlist, Profil) |
| 7 | Networking API + status jelas | `services/api.js` + `StatusView` (loading / berhasil / gagal, dengan tombol "Coba Lagi") |

## Catatan

- Tidak ada backend sendiri — seluruh data produk & simulasi login/register memakai API publik DummyJSON (`https://dummyjson.com`).
- Wishlist disimpan di memori (Context) selama aplikasi berjalan; sesi login disimpan persisten dengan AsyncStorage.
