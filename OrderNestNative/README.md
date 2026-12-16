# OrderNest Native (React Native + Expo)

Versi awal aplikasi OrderNest untuk Android, iOS, dan Web dalam satu basis kode.

## Fitur yang sudah dibuat
- Splash screen, onboarding, login/register demo.
- Beranda, kategori, pencarian dan daftar menu.
- Detail makanan dan keranjang dengan tambah/kurang jumlah.
- Checkout dan status pesanan simulasi.
- QR scanner menggunakan kamera (izin kamera) dan input kode meja manual.
- Profil dan navigasi tab.

## Menjalankan proyek
Pastikan Node.js LTS dan npm terpasang. Dari folder proyek:

```bash
npm install
npx expo start
```

Pilih `a` untuk Android, `w` untuk Web, atau scan QR Expo Go untuk perangkat Android/iOS.

## Catatan penting
Ini adalah prototype frontend. Login, menu, checkout, status pesanan, dan profil masih memakai data lokal/simulasi; belum ada database, API backend, pembayaran, atau dashboard admin restoran. QR scanner membaca isi QR, tetapi validasi kode meja dan pengaitan meja ke pesanan perlu endpoint backend. Jangan gunakan data pelanggan sungguhan sebelum autentikasi dan backend ditambahkan.

## Struktur
- `App.js`: navigasi dan layar aplikasi.
- `src/data/menu.js`: data menu contoh.
- `src/context/CartContext.js`: state keranjang bersama.
- `src/theme.js`: palet warna dari konsep HTML yang diberikan.
