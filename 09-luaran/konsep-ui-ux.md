# Konsep eksploratif UI/UX dan animasi website

**Status:** **DRAF / EKSPLORATIF** · Pembaruan 24 Desember 2026

Dokumen ini mendampingi [rencana pengembangan website](rencana-website.md) dengan merinci arah visual, konsep halaman, skala intensitas animasi, serta standar kualitas pengalaman pengguna. Seluruh fitur dan antarmuka di bawah ini berstatus kandidat yang harus disesuaikan dengan analisis kebutuhan penelitian serta arahan pembimbing.

## 1. Arah visual dan referensi inspirasi

**Konsep visual:** *Cinematic Interactive Armwrestling Platform*.

### Referensi inspirasi

Pelajari situs berikut ketika memasuki tahap desain sebagai rujukan ritme visual, navigasi, dan interaksi sambil membangun identitas visual orisinal:

- [BYON Combat](https://byoncombat.com/en)
- [ONE Championship](https://www.onefc.com/)
- [UFC](https://www.ufc.com/)
- [Awwwards](https://www.awwwards.com/)

**Batas hak cipta dan orisinalitas:** Jangan menyalin secara langsung desain, kode sumber, logo, foto, atau aset berhak cipta dari situs inspirasi mana pun.

### Karakter desain

- Nuansa *premium combat sports*, sinematik, modern, dan profesional.
- Dominasi warna gelap dengan kandidat aksen merah, putih, dan emas.
- Tipografi tebal dan ekspresif dengan sentuhan tekstur industrial.
- Fotografi atlet asli hanya digunakan apabila memperoleh izin tertulis/jelas dari atlet terkait.
- Responsif di desktop dan perangkat mobile.
- Menggunakan *scroll animation*, *scrollytelling*, *micro-interaction*, transisi antarkomponen yang halus, serta visualisasi data interaktif.
- Hindari tampilan generik ala *dashboard CRUD* standar pada halaman publik.

## 2. Konsep halaman dan animasi kandidat

Seluruh halaman berikut merupakan kandidat eksploratif dan tidak mendahului hasil analisis kebutuhan.

### A. Cinematic Hero

- Latar gelap bertekstur industrial dengan dua atlet saling berhadapan.
- Efek partikel magnesium, *text reveal*, dan *parallax* foto atlet.
- Tombol magnetik (*magnetic button*) menuju *Explore Rankings*.

### B. Scrollytelling

Eksplorasi urutan gulir (*scroll*) yang sekaligus berfungsi sebagai media edukasi cara kerja sistem Elo:

- **0–25%:** Kedua atlet muncul dari sisi kiri dan kanan.
- **25–50%:** Statistik kedua atlet ditampilkan.
- **50–75%:** Hasil pertandingan ditampilkan.
- **75–100%:** Perubahan rating Elo dan pergeseran posisi *leaderboard* ditampilkan.

### C. Interactive Leaderboard

- Animasi perpindahan posisi peringkat dan *count-up animation* pada angka rating.
- Filter kelas berat, pergantian kategori tangan kanan dan kiri, serta filter *chapter* sesuai aturan pada [batasan penelitian](../00-konteks/batasan.md).
- Ringkasan profil atlet dan visualisasi perubahan rating.

### D. Find Your Rival (kandidat kondisional)

Halaman ini hanya dibangun apabila metode rekomendasi lawan dengan Fuzzy Sugeno (**DRAF**) disetujui pembimbing pada [keputusan penelitian](../00-konteks/keputusan.md):

- Kartu atlet dan kandidat lawan dengan animasi kedua kartu saling berhadapan.
- Statistik perbandingan, indikator skor kecocokan, dan penjelasan dasar rekomendasi.
- **Batasan ketat:** Jangan menetapkan parameter, kategori, rumus, atau keluaran rekomendasi final di antarmuka sebelum metodologi dikonfirmasi.

### E. Athlete Profile

- Foto atlet berukuran besar dengan efek *parallax*.
- Statistik interaktif, grafik perkembangan rating Elo, linimasa (*timeline*) riwayat pertandingan, dan perbandingan antar-atlet.

### F. Dashboard internal

- Manajemen data atlet, pencatatan hasil *supermatch*, verifikasi hasil oleh wasit terdaftar, riwayat perubahan rating, dan pengelolaan akun sesuai kebutuhan.
- **Prioritas UX internal:** Utamakan kecepatan input, keterbacaan tinggi, dan kemudahan pemakaian oleh wasit di lapangan dibandingkan efek visual.

## 3. Skala intensitas animasi eksploratif

Menggunakan skala 1 (minimal/fungsional) sampai 5 (sinematik penuh):

| Halaman / area | Skala (1–5) | Fokus utama |
| --- | --- | --- |
| Landing page | 5 | Kesan sinematik dan *scrollytelling* edukasi Elo |
| Halaman VS | 5 | Presentasi perbandingan dua atlet secara dramatis |
| Athlete profile | 4 | Visualisasi statistik, grafik Elo, dan *parallax* terkendali |
| Rekomendasi lawan (*Find Your Rival*) | 4 | Transisi kartu lawan dan penjelasan kecocokan (jika disetujui) |
| Leaderboard | 3 | Transisi peringkat, *count-up*, dan respons filter |
| Riwayat pertandingan | 2 | Keterbacaan arsip laga dengan transisi ringan |
| Login | 2 | Akses cepat dengan umpan balik interaksi halus |
| Dashboard admin | 1 | Efisiensi pengelolaan data tanpa gangguan animasi |
| Input pertandingan wasit | 1 | Kecepatan dan akurasi pencatatan di lapangan |

## 4. Aturan UX dan kualitas implementasi

Standar berikut berlaku sejak awal tahap perancangan dan implementasi website:

1. Bangun struktur halaman statis terlebih dahulu sebelum menambahkan animasi.
2. Tetapkan tujuan fungsional atau naratif yang jelas untuk setiap animasi.
3. Bedakan dengan tegas interaksi berbasis *scroll-driven*, *hover-driven*, dan *click-driven*.
4. Pastikan seluruh fungsi utama tetap dapat digunakan sepenuhnya tanpa animasi.
5. Hormati preferensi sistem `prefers-reduced-motion`.
6. Pastikan dukungan penuh *keyboard navigation*.
7. Jaga rasio kontras warna dan keterbacaan teks di semua ukuran layar.
8. Hindari *scroll hijacking* yang mengambil alih kendali gulir pengguna.
9. Hindari animasi yang memperlambat input pengguna, khususnya pada formulir wasit dan admin.
10. Optimalkan ukuran serta pemuatan gambar, video, dan aset 3D.
11. Uji antarmuka pada perangkat desktop dan mobile.
12. Verifikasi perilaku dan tampilan secara langsung melalui browser.
13. Gunakan data *dummy* berlabel jelas untuk seluruh prototipe.
14. Jangan mempublikasikan data pribadi atau foto atlet tanpa izin.
