# Rencana eksploratif pengembangan website skripsi

**Status:** **DRAF / EKSPLORATIF** · Pembaruan 24 Desember 2026

Dokumen ini menyimpan konteks jangka panjang untuk pengembangan website skripsi agar dapat dilanjutkan secara mandiri pada sesi mendatang. Seluruh isi di sini **bukan** keputusan metodologi, persetujuan pembimbing, spesifikasi kebutuhan final, maupun komitmen teknologi, serta **tidak menggeser** prioritas penelitian aktif di [status proyek](../memory/status-proyek.md) dan [tugas aktif](../memory/tugas.md).

Rujukan akademik yang berlaku tetap berada di [keputusan penelitian](../00-konteks/keputusan.md), [batasan](../00-konteks/batasan.md), dan [metodologi](../00-konteks/metodologi.md). Detail visual, halaman, animasi, dan aturan pengalaman pengguna dipisahkan ke [konsep UI/UX](konsep-ui-ux.md).

## 1. Visi produk

Website skripsi dirancang mengejar dua nilai secara seimbang:

- **Nilai akademik** — Menerapkan metode penelitian secara tepat (papan peringkat Elo standar **TERKONFIRMASI** dan rekomendasi lawan Fuzzy Sugeno apabila **DRAF** disetujui pembimbing), menjawab persoalan nyata komunitas ISPF Surabaya–Sidoarjo, serta dapat diuji dan diverifikasi.
- **Nilai profesional** — Menjadi karya portofolio pascakampus dengan standar desain visual, keterbacaan, dan interaksi antarmuka yang tinggi tanpa mengorbankan ketepatan sistem.

Konsep visual keseluruhan adalah *Cinematic Interactive Armwrestling Platform* sebagaimana dirinci pada [konsep UI/UX](konsep-ui-ux.md).

## 2. Prioritas implementasi bertahap

Pengembangan dijalankan secara bertahap dan tidak boleh mengorbankan penyelesaian penelitian demi efek visual:

1. **MVP (*Minimum Viable Product*)** — Seluruh fungsi inti penelitian berjalan benar, aman, dan dapat diuji sesuai metodologi.
2. **Visual refinement** — Tampilan profesional, responsif, konsisten, dan nyaman dipakai di desktop maupun ponsel.
3. **Cinematic experience** — Animasi kompleks, *parallax*, *scrollytelling*, dan efek visual tambahan setelah inti sistem stabil.

## 3. Kandidat teknologi

Daftar berikut adalah **kandidat** untuk dievaluasi pada Fase 2 (Bab III), bukan pilihan yang dikunci sekarang.

### Kandidat stack utama

| Lapisan | Kandidat | Peran yang diusulkan |
| --- | --- | --- |
| Backend & logika bisnis | Laravel | API/server, otorisasi wasit, perhitungan metode, integritas data |
| Frontend | React + Inertia.js | Antarmuka interaktif terintegrasi dengan backend |
| Keamanan tipe | TypeScript | *Type safety* pada komponen dan kontrak data |
| Styling | Tailwind CSS | Sistem tata letak dan konsistensi gaya visual |
| Komponen dashboard | shadcn/ui | Komponen antarmuka cepat dan aksesibel untuk panel internal |
| Animasi sinematik | GSAP + ScrollTrigger | *Scrollytelling* dan animasi halaman publik |
| *Micro-interaction* | Motion for React | Transisi antarkomponen dan interaksi halus |
| *Smooth scrolling* | Lenis | Opsional; hanya jika tidak mengganggu aksesibilitas/gulir alami |
| Visualisasi data | Recharts | Grafik perkembangan Elo dan statistik atlet |
| Visualisasi 3D | Three.js | Opsional; hanya bila mendukung tujuan halaman dan tetap ringan |
| Basis data | MySQL | Penyimpanan relasional atlet, laga, dan riwayat rating |
| Desain UI/UX | Figma | Perancangan antarmuka dan prototipe apabila dibutuhkan |

### Alternatif prototipe ringan

Untuk eksperimen desain atau demonstrasi awal tanpa beban framework penuh: HTML, CSS, JavaScript, *Intersection Observer*, animasi CSS, *native scrolling*, serta Canvas atau p5.js bila relevan.

### Kriteria evaluasi stack

Sebelum menetapkan teknologi final, evaluasi ulang kandidat berdasarkan: kebutuhan penelitian, kompatibilitas antar-alat, penguasaan mahasiswa, sisa waktu pengerjaan, lisensi, performa perangkat target, dan arahan pembimbing. Hindari memasang pustaka dengan fungsi tumpang tindih tanpa alasan teknis yang jelas.

## 4. Roadmap pengembangan

Roadmap berikut bersifat fleksibel dan menyesuaikan perkembangan penelitian serta arahan pembimbing. Pelacakan jangka panjangnya dicatat pada [backlog website](../memory/backlog-website.md).

| Fase | Tahap penelitian terkait | Ruang lingkup eksploratif |
| --- | --- | --- |
| **Fase 0** | Pra-riset (saat ini) | Opsional: eksplorasi desain, *moodboard*, studi inspirasi website, kandidat identitas visual & nama aplikasi, serta eksperimen animasi dengan data *dummy* hanya jika diminta mahasiswa. |
| **Fase 1** | Bimbingan kedua & Bab I–II | Konfirmasi ruang lingkup, analisis kebutuhan pengguna, identifikasi peran pengguna, serta kebutuhan fungsional dan nonfungsional. |
| **Fase 2** | Bab III | *Wireframe*, *user flow*, *use case*, ERD, arsitektur aplikasi, *design system*, prototipe UI/UX, dan penetapan stack berdasarkan evaluasi teknis. |
| **Fase 3** | Menjelang seminar proposal | Prototipe interaktif apabila diperlukan untuk mendemonstrasikan alur utama memakai data *dummy*. |
| **Fase 4** | Setelah seminar proposal | Penyiapan repositori aplikasi, basis data, backend & frontend, autentikasi & otorisasi, implementasi Elo, implementasi Fuzzy Sugeno bila disetujui, serta integrasi sistem. |
| **Fase 5** | Pengujian | Pengujian fungsional, verifikasi hitungan metode, keamanan, performa, *usability* (bila masuk rancangan penelitian), aksesibilitas, dan desain responsif. |
| **Fase 6** | Penyempurnaan | Animasi sinematik, *scrollytelling*, *micro-interaction*, optimasi aset, penyempurnaan visual, persiapan demo sidang, dan pengemasan portofolio. |

## 5. Roadmap development skills

Pencarian dan evaluasi *development skills* (dari GitHub, `skills.sh`, dokumentasi Hermes Agent, atau sumber resmi pengembang) **tidak dilakukan sekarang**, melainkan mengikuti fase penelitian:

- **Gelombang 1 — Perancangan sistem dan Bab III:** `frontend-design`, `ui-ux-pro-max`, `system-architecture`, `database-design`, `mermaid-diagrams`.
- **Gelombang 2 — Implementasi aplikasi:** `laravel-development`, `react-best-practices`, `typescript`, `tailwind-css`, `api-design`, `webapp-testing`, `browser-testing`, `security-review`.
- **Gelombang 3 — Penyempurnaan pengalaman pengguna:** `gsap-animation`, `scroll-experience`, `threejs`, `web-performance`, `accessibility`.

Seluruh nama di atas adalah kandidat kebutuhan, bukan daftar yang diasumsikan tersedia atau wajib dipasang. Prinsip aksesibilitas, keamanan, dan performa tetap diterapkan sejak awal meskipun skill khusus belum dipasang.

### Daftar periksa audit sebelum merekomendasikan instalasi skill

1. Verifikasi sumber dan pemelihara resmi.
2. Periksa isi lengkap `SKILL.md`.
3. Audit seluruh skrip dan *dependency* yang disertakan.
4. Periksa lisensi penggunaan.
5. Evaluasi kompatibilitas dengan Antigravity.
6. Periksa potensi konflik dengan skill yang sudah terpasang.
7. Hindari skill dengan fungsi redundan.
8. Pertimbangkan membuat skill lokal apabila lebih sesuai dengan konteks proyek.

## 6. Strategi repositori

Pertimbangkan pemisahan menjadi dua repositori saat memasuki implementasi (tidak dibuat sekarang):

- **Repositori skripsi (saat ini):** literatur, metodologi, naskah, dokumentasi penelitian, catatan Obsidian, dan *academic skills*.
- **Repositori aplikasi (kandidat terpisah):** kode sumber, skema basis data, frontend, backend, pengujian otomatis, *development skills*, dan dokumentasi teknis aplikasi.

Apabila strategi dua repositori dipilih, tautkan keduanya melalui dokumentasi kebutuhan dan catatan keputusan teknis agar perubahan metode tetap sinkron dengan implementasi.

## 7. Pemanggilan ulang dan pengingat agen

Pada sesi mendatang, permintaan eksplisit terkait website seperti *"Lanjut desain website"*, *"Mulai eksplorasi UI/UX"*, *"Buat prototype landing page"*, *"Cari skill development"*, *"Mulai pengembangan aplikasi"*, *"Lanjut progress website"*, atau *"Buat animasi seperti konsep sebelumnya"* langsung memuat dokumen ini, [konsep UI/UX](konsep-ui-ux.md), dan [backlog website](../memory/backlog-website.md) sambil memeriksa posisi penelitian terbaru di [status proyek](../memory/status-proyek.md).

- Perintah umum *"Lanjut skripsi"* tetap mengikuti prioritas penelitian aktif di [tugas aktif](../memory/tugas.md) dan tidak otomatis memulai pengembangan website.
- Pengingat lintas fase (memasuki Bab III untuk perancangan UI/UX & evaluasi skill; pasca-seminar proposal yang terbukti selesai untuk persiapan implementasi aplikasi) dilacak statusnya pada [backlog website](../memory/backlog-website.md) agar tidak diulang setelah ditindaklanjuti.
