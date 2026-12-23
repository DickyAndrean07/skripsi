# Manajemen supermatch dan pemeringkatan atlet panco

Ruang kerja skripsi Teknik Informatika Universitas Muhammadiyah Gresik. Penelitian berfokus pada komunitas ISPF Surabaya dan Sidoarjo. Repositori ini memuat perencanaan penelitian, rujukan, dan bahan bimbingan.

**Tahap penelitian — perencanaan dan pra-riset.** Rancangan papan peringkat menggunakan Elo standar untuk hasil akhir supermatch yang sah. Sparring tidak mengubah rating. Rekomendasi lawan dengan Fuzzy Sugeno dan usulan judul kedua masih berstatus **DRAF**.

## Mulai dari sini

1. Baca [status proyek](memory/status-proyek.md) untuk melihat pekerjaan yang masih terbuka.
2. Periksa [keputusan](00-konteks/keputusan.md) dan [batasan](00-konteks/batasan.md) sebelum mengubah judul, metode, atau cakupan data.
3. Siapkan [bimbingan kedua](05-bimbingan/02-bimbingan-kedua/lembar-konsep.md) dengan [daftar celah penelitian](03-penelitian/celah-penelitian.md). Catat pertanyaan dan jawaban pembimbing secara terpisah.

## Peta repositori

| Lokasi | Isi dan kegunaan |
| --- | --- |
| [00-konteks](00-konteks/gambaran-umum.md) | Identitas, masalah, tujuan, keputusan, dan istilah |
| [01-pedoman](01-pedoman/panduan-skripsi-2026.pdf) | Buku panduan 2026 dan surat edaran |
| [02-referensi](02-referensi/README.md) | Indeks 13 sumber PancoKuy dan pemeriksaan metadata Zotero |
| [03-penelitian](03-penelitian/panduan-kunjungan-basecamp.md) | Pertanyaan pra-riset, panduan kunjungan, dan bukti yang perlu dicari |
| `04-naskah/` | Draf bab skripsi |
| [05-bimbingan](05-bimbingan/01-bimbingan-pertama/lembar-konsep.md) | Bahan dan catatan per sesi |
| `06-data/` | Dokumentasi data dan contoh yang layak dibagikan |
| `07-pengujian/` | Skenario, perhitungan, dan hasil uji |
| `08-presentasi/` dan `09-luaran/` | Bahan seminar, sidang, dan luaran akhir |
| `99-arsip/` | Dokumen historis dan [telaah proposal lama](99-arsip/telaah-proposal-lama-pancokuy.md) |
| `inbox/` | Bahan masuk sebelum dipilah |
| [memory](memory/riwayat.md) | Status dan riwayat pengerjaan |
| [AGENTS.md](AGENTS.md) dan `.agents/` | Panduan dan skill agen |

## Catatan dan referensi

**Obsidian.** Buka folder utama repositori sebagai vault. Pilih tautan Markdown, jalur relatif terhadap berkas, dan pembaruan otomatis tautan internal. Konfigurasi `.obsidian/` bersifat lokal. Sesudah memindahkan catatan, periksa tautan dari berkas yang merujuknya.

**Zotero.** Simpan PDF dan metadata kerja di koleksi Skripsi UMG. Untuk memeriksa arsip lama, ekspor hanya koleksi `99 - Legacy PancoKuy` sebagai CSL JSON tanpa catatan atau lampiran ke `inbox/privat/PancoKuy-Zotero.json`. Periksa agar ekstensi tidak ganda. Dari root repositori jalankan perintah berikut dengan Node.js.

```sh
node 02-referensi/cek-zotero.cjs
```

Targetnya 13 pasangan unik dan 0 entri yang perlu diperiksa. Skrip hanya membandingkan bidang metadata tertentu. Tinjau isi PDF sebelum mengutip. Baca [petunjuk pemeriksaan](02-referensi/README.md) untuk memahami selisih dan kode keluar.

## Menggunakan 10 skill proyek di Antigravity

Buka root proyek dan tulis permintaan sesuai hasil yang dibutuhkan. Buka [dasbor Obsidian](DASHBOARD.md) untuk melanjutkan pekerjaan. Agen mencatat kemajuan penting di Markdown dan melaporkan hasilnya secara singkat. Gunakan “jangan simpan” untuk melewati pencatatan. Minta secara eksplisit jika ingin menyimpan naskah atau hasil lengkap. [Aturan sesi](.agents/session.md) berlaku saat agen bekerja di vault lokal. Tidak ada proses latar belakang atau unggahan otomatis.

| Skill | Contoh permintaan |
| --- | --- |
| [supervisor-meeting](.agents/skills/supervisor-meeting/SKILL.md) | Siapkan agenda bimbingan kedua. Pisahkan usulan saya dari keputusan pembimbing. |
| [methodology-eval](.agents/skills/methodology-eval/SKILL.md) | Hitung ulang skor 72,5 dari lembar konsep kedua. Apa dasar pemberian label Layak? |
| [paper-analysis](.agents/skills/paper-analysis/SKILL.md) | Telaah PK13 dari PDF lokal. Tunjukkan bukti halaman dan batas penerapannya pada penelitian panco. |
| [literature-review](.agents/skills/literature-review/SKILL.md) | Bandingkan beberapa studi pemeringkatan atlet dan jelaskan batas penerapannya pada panco. |
| [citation-validation](.agents/skills/citation-validation/SKILL.md) | Periksa apakah PK13 mendukung klaim bahwa sistem mampu memprediksi pemenang. |
| [academic-writing](.agents/skills/academic-writing/SKILL.md) | Susun draf latar belakang dari bukti yang tersedia dan tandai klaim yang belum terverifikasi. |
| [academic-editor-id](.agents/skills/academic-editor-id/SKILL.md) | Sunting paragraf ini tanpa mengubah angka, status DRAF, atau posisi sitasi. |
| [thesis-review](.agents/skills/thesis-review/SKILL.md) | Telaah keselarasan rumusan masalah dan tujuan pada Bab I yang saya lampirkan. |
| [data-analysis](.agents/skills/data-analysis/SKILL.md) | Hitung korelasi peringkat dan kesesuaian kategori per pakar dari data anonim terlampir. |
| [defense-prep](.agents/skills/defense-prep/SKILL.md) | Simulasikan sempro. Ajukan satu pertanyaan dan tunggu jawaban saya. |

Gunakan [skenario uji lokal](.agents/TESTS.md) untuk memeriksa pemilihan skill di sesi baru. Pengolahan pasangan skor memakai [skrip Node.js](.agents/skills/data-analysis/scripts/paired.cjs) tanpa paket tambahan. Skrip hanya membaca JSON lokal dan menampilkan ringkasan. Jangan masukkan data responden ke Git.

Untuk tugas gabungan, periksa bukti artikel lebih dahulu, evaluasi metode, lalu susun pertanyaan bimbingan. Lihat [panduan penelitian](.agents/research.md), [alur penyuntingan](.agents/workflow.md), dan [atribusi sumber](.agents/THIRD-PARTY-NOTICES.md).

## Sebelum membagikan perubahan

Repositori ini **publik**. Simpan bahan pribadi di luar repositori atau di folder lokal yang diabaikan Git seperti `inbox/privat/`, `06-data/mentah/`, dan `06-data/privat/`. Hindari mengunggah identitas responden, percakapan pribadi, ekspor Zotero mentah, atau PDF tanpa izin distribusi.

Periksa [aturan pengabaian](.gitignore), jalankan `git status --short` dan tinjau `git diff --cached` sebelum commit. Aturan pengabaian tidak menghapus berkas yang sudah terlacak. Pertahankan [format LF](.gitattributes) untuk Markdown.

Catatan lapangan PancoKuy dapat digunakan sesuai asal bukti dan status verifikasinya. Jangan gunakan paragraf proposal lama sebagai contoh gaya tulisan pribadi mahasiswa.
