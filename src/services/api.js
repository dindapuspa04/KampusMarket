const BASE_URL = 'https://dummyjson.com';

/**
 * Ambil daftar produk dari DummyJSON.
 * Digunakan untuk halaman Katalog Produk.
 */
export async function fetchProducts({ limit = 30 } = {}) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`);
  if (!res.ok) {
    throw new Error('Gagal mengambil data produk');
  }
  const json = await res.json();
  return json.products;
}

/**
 * Ambil detail satu produk berdasarkan id.
 */
export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) {
    throw new Error('Gagal mengambil detail produk');
  }
  return res.json();
}

/**
 * Ambil semua kategori produk (dipakai untuk filter kategori).
 */
export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) {
    throw new Error('Gagal mengambil kategori');
  }
  const json = await res.json();
  // DummyJSON mengembalikan array of object {slug, name, url}
  return json.map((c) => (typeof c === 'string' ? c : c.slug));
}

/**
 * Simulasi login memakai endpoint auth DummyJSON.
 * Akun uji DummyJSON, contoh: username "emilys", password "emilyspass".
 * Lihat https://dummyjson.com/docs/auth untuk daftar akun uji lainnya.
 */
export async function loginRequest({ username, password }) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || 'Username atau password salah');
  }
  return res.json();
}

/**
 * Simulasi pendaftaran akun baru memakai endpoint DummyJSON /users/add.
 * DummyJSON tidak benar-benar menyimpan data secara permanen, tapi tetap
 * melakukan roundtrip jaringan yang nyata sehingga cocok untuk simulasi.
 */
export async function registerRequest({ name, email, password }) {
  const res = await fetch(`${BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: name,
      email,
      password,
    }),
  });

  if (!res.ok) {
    throw new Error('Pendaftaran gagal, silakan coba lagi');
  }
  return res.json();
}
