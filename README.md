# MatriksLab

Aplikasi kalkulator matriks interaktif berbasis web (**HTML, CSS, dan JavaScript**) untuk pembelajaran **Determinan, Invers Matriks, Aturan Cramer, dan Kriptografi Hill Cipher** bagi pelajar SMA/SMK/MA dan mahasiswa.

**Live Demo:** https://matrikslab.vercel.app/

## Fitur Utama

- **Kalkulator Determinan & Invers Matriks (2x2 dan 3x3):**
  - Perhitungan determinan menggunakan **ekspansi kofaktor**.
  - Perhitungan invers matriks melalui **matriks minor, kofaktor, dan adjoin**.
  - Deteksi otomatis matriks *singular* (`det(A) = 0`) yang tidak memiliki invers.
- **Penyelesaian SPL via Aturan Cramer:**
  - Menyelesaikan sistem persamaan linear 2 dan 3 variabel lengkap dengan matriks pengganti kolom (`A1`, `A2`, `A3`) dan nilai determinan tiap variabel.
- **Studi Kasus Kriptografi (Hill Cipher):**
  - Enkripsi dan dekripsi teks huruf `A–Z` (modulo 26) menggunakan matriks kunci *invertible*.
  - Validasi syarat kunci (`det(K) != 0` dan `gcd(det(K), 26) = 1`) beserta langkah perhitungan matriks balikan.
- **Preset Skenario Uji:**
  - Kasus matriks 2x2 *invertible*, matriks 3x3 *invertible*, dan matriks *singular* untuk pengujian cepat dan demonstrasi.

## Struktur Folder

- `assets/svg/` — Aset ilustrasi vektor (`blocks.svg`, `cat.svg`, `lock.svg`, `robot.svg`, `rocket.svg`)
- `js/features/` — Modul fitur kalkulator matriks, Cramer, dan Hill Cipher
- `js/math/` — Fungsi perhitungan aljabar linier
- `js/utils/` — Fungsi pembantu antarmuka
- `js/main.js` — Skrip utama aplikasi
- `styles/` — File stylesheet CSS
- `index.html` — Halaman utama aplikasi

## Menjalankan Secara Lokal

1. Clone repository: `git clone https://github.com/loopkyy/MatriksLab.git`
2. Masuk ke folder proyek: `cd MatriksLab`
3. Buka `index.html` langsung di browser atau jalankan lewat Live Server di VS Code.

## Informasi Proyek

- **Mata Kuliah:** Aljabar Linier — Proyek 2 (Project Based Learning, Sub-CPMK 8–10)
- **Institusi:** Program Studi Teknik Informatika, Fakultas Ilmu Komputer, Universitas Kuningan (UNIKU)
- **Pengembang:** Rizky Riaadha Rismandana (TINFC-2025-01)
