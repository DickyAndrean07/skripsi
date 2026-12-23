# Referensi skripsi

Zotero menyimpan metadata kerja dan PDF. [Daftar acuan PancoKuy](metadata/pancokuy.json) berisi 13 rekaman CSL JSON yang disusun dari bahan impor proposal lama. Pada Tahap 9.2a di `c0e53da`, agen lokal melaporkan 13 dari 13 pasangan cocok dengan ekspor Zotero dan kode keluar 0. Hasil ini berlaku untuk ekspor yang diperiksa saat itu. Ulangi pemeriksaan setelah ekspor atau indeks berubah. Status sebagai anggota koleksi tidak berarti sebuah artikel sudah ditelaah atau dipilih untuk dikutip.

## Indeks koleksi 99 - Legacy PancoKuy

Kode PK menghubungkan daftar acuan dengan PDF lokal. Nomor koleksi mengikuti klasifikasi yang dilaporkan pada 23 Desember 2026. Totalnya 19 keanggotaan tematik untuk 13 item unik.

| ID | Sumber | Koleksi |
| --- | --- | --- |
| PK01 | [Rules of Armwrestling: Sit-down and Standing](https://www.waf-armwrestling.com/wp-content/uploads/2025/05/2025-WAF-Rules.pdf) | 01 |
| PK02 | [Humeral Shaft Fracture Sustained during Arm Wrestling in Young Males](https://doi.org/10.5763/kjsm.2017.35.3.149) | 01 |
| PK03 | [Arm Wrestling Related Injuries: A Literature Review](https://doi.org/10.23937/2643-4016/1710022) | 01 |
| PK04 | [Radiological and biomechanical analysis of humeral fractures occurring during arm wrestling](https://doi.org/10.12659/MSM.882736) | 01 |
| PK05 | [Analisis Metode Pengembangan Sistem Informasi Berbasis Website: Systematic Literature Review](https://doi.org/10.33395/remik.v7i1.12177) | 02, 03 |
| PK06 | [Analisis Komparatif Metode Weighted Product (WP) dan Metode Simple Additive Weighting (SAW)](https://doi.org/10.47709/jpsk.v3i02.3347) | 09 |
| PK07 | [Rekomendasi Hasil Metode Weighted Product terhadap Pemilihan Tempat Kuliner di Sekitar Universitas Bhayangkara Bekasi](https://doi.org/10.33633/tc.v20i3.4921) | 08 |
| PK08 | [Sistem Pendukung Keputusan Pemilihan Pemain Terbaik Pada Tim Basket Menggunakan Metode Weighted Product (WP)](https://jti.respati.ac.id/index.php/jurnaljti/article/view/316) | 08, 11 |
| PK09 | [Sistem Rekomendasi Lowongan Pekerjaan Untuk Fresh Graduate Menggunakan Metode Weighted Product Berbasis Android](https://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/534) | 08 |
| PK10 | [Sistem Pendukung Keputusan Pembelian Sepeda Motor dengan Metode Weighted Product](https://doi.org/10.30872/jim.v10i2.186) | 08 |
| PK11 | [Analisa dan Perancangan Aplikasi Pembentukan Komunitas Olahraga Berdasarkan Hobby Berbasis Web](https://doi.org/10.54650/jusibi.v2i3.101) | 02, 11 |
| PK12 | [Sistem Informasi Manajemen Komunitas Berbasis Web (Studi Kasus: ITB STIKOM Bali Kampus Jimbaran)](https://doi.org/10.58878/sutasoma.v2i2.288) | 02, 03, 11 |
| PK13 | [Pengujian Fungsional Perangkat Lunak Sistem Informasi Perpustakaan dengan Metode Black Box Testing bagi Pemula](https://doi.org/10.55123/storage.v1i2.270) | 03, 10 |

01 — Arm Wrestling · 02 — Information Systems · 03 — Software Engineering · 08 — Recommendation Systems · 09 — Research Methodology · 10 — Testing and Evaluation · 11 — Related Studies

## Mencocokkan ekspor lokal

1. Ekspor hanya koleksi **99 - Legacy PancoKuy** dari Zotero sebagai CSL JSON tanpa catatan atau berkas lampiran. Simpan di `inbox/privat/PancoKuy-Zotero.json` dari root proyek. Biarkan berkas impor awal tetap terpisah.
2. Dari root proyek, jalankan `node 02-referensi/cek-zotero.cjs`. [Skrip](cek-zotero.cjs) membaca data lokal tanpa koneksi jaringan dan tanpa menulis ulang berkas.
3. Periksa keluaran per ID. Kode keluar 0 berarti 13 pasangan unik memenuhi pemeriksaan, 1 berarti ada selisih, dan 2 berarti masukan tidak dapat dibaca. Cocokkan selisih dengan dokumen dan penerbit sebelum mengoreksi data.

Pencocokan memakai DOI atau judul yang dinormalisasi. Pemeriksaan membandingkan judul, nama keluarga atau nama tunggal penulis beserta urutannya, tahun, DOI, dan tipe. ID internal Zotero dapat berbeda. Pemeriksaan ini tidak menguji PDF, keanggotaan koleksi, nama depan, atau kebenaran klaim dalam naskah.

- PK10 menggunakan DOI `10.30872/jim.v10i2.186` dari BibTeX. CSL JSON awal belum memuatnya.
- PK11 mengikuti tahun 2021 pada [petunjuk sitasi penerbit](https://jurnal.ikhafi.or.id/index.php/jusibi/article/view/101). PDF mencantumkan edisi tahun 2020.

## Menambah pustaka

Simpan sumber baru di Zotero. Untuk catatan analisis di Obsidian, gunakan tautan Markdown relatif ke indeks ini dan sebutkan ID sumber, halaman bukti, serta batas penerapannya pada [metodologi](../00-konteks/metodologi.md). Pisahkan pustaka baru dari koleksi arsip agar pemeriksaan 13 item tetap dapat diulang.

Repositori ini publik. Jangan menyalin ekspor mentah, catatan privat, lokasi file lokal, atau PDF ke folder ini. Tinjau hanya metadata bibliografi yang perlu dipublikasikan.
