# Lembar Konsep Bimbingan Kedua

**Program Studi:** S1 Teknik Informatika, Universitas Muhammadiyah Gresik  
**Nama / NIM:** M. Dicky Andrean / 230602070  
**Kelas:** B-PG 23  
**Pembimbing 1** — Farid Sukmana, S.Kom., M.MT.  
**Pembimbing 2** — Putri Aisyiyah Rakhma Devi, S.Pd., M.Kom.

[Penetapan pembimbing](../../00-konteks/identitas.md) tidak menunjukkan kehadiran atau persetujuan atas draf ini.
**Status:** Draf pembaruan konsep metode (pasca-masukan bimbingan pertama & temuan lapangan terbaru)

---

## 1. Judul Kerja (Draf Baru)

**Rancang Bangun Sistem Informasi Manajemen Supermatch dan Rekomendasi Lawan Tanding Atlet Panco Menggunakan Metode Fuzzy Sugeno Berbasis Web**  
*(Studi Kasus: Komunitas Panco ISPF Chapter Surabaya dan Sidoarjo)*

---

## 2. Latar Belakang Penyempurnaan Arah (Berbasis Masukan & Temuan Lapangan)

Menindaklanjuti masukan bimbingan pertama (bahwa Elo Rating standar hanya menggunakan 1 variabel dan disarankan mempertimbangkan metode berbasis *rules* seperti Fuzzy), peneliti sempat mengkaji kombinasi **Fuzzy Sugeno untuk $K$-Dinamis Elo**. Namun, hasil pengamatan ritme tanding lapangan menunjukkan:

1. **Ritme tanding terbatas:** Atlet ISPF rata-rata menjalani **1x supermatch per 1–2 bulan**, sehingga kedalaman riwayat laga per atlet selama masa uji coba skripsi tidak mencukupi untuk membuktikan keunggulan statistik *Fuzzy $K$-Dinamis* dibanding *Elo standar*.
2. **Temuan kebutuhan nyata di grup WA ISPF Surabaya–Sidoarjo:** Pola supermatch terjadi melalui atlet yang saling menantang/janjian maupun dipertemukan pengurus/admin. Saat daftar calon petarung komunitas Gresik dikirim ke grup WA Surabaya–Sidoarjo, anggota kesulitan memilih pasangan tanding karena **tidak mengetahui wajah, kekuatan, rekor, maupun pengalaman** calon lawan. Kendala serupa terjadi pada tantangan supermatch lintas chapter.

*Catatan pengumpulan bukti:* Kuesioner pra-riset singkat (6 pertanyaan) sedang disiapkan untuk disebar paralel ke grup WA ISPF Surabaya–Sidoarjo dan Lamongan guna memverifikasi secara kuantitatif bahwa kendala ini bersifat berulang, bukan insiden tunggal.

---

## 3. Rumusan Masalah & Pembagian Peran (Batasan Eksplisit)

1. **Masalah #1 (Rekayasa Data & Alur Kerja):** Pencatatan hasil supermatch dan pemeringkatan atlet belum terstruktur (profil atlet, rekor, dan *leaderboard* belum tersedia; video di grup WA sulit ditelusuri).
   * *Solusi sistem:* Perancangan aplikasi web manajemen supermatch berwasit, profil atlet (*fight card*), dan **leaderboard berbasis Elo Rating standar** sebagai penyedia nilai kekuatan atlet (diuji secara fungsional / *black-box* dan verifikasi hitung dasar).
2. **Masalah #2 (Pengambilan Keputusan Multi-Variabel — Fokus Metode Inti):** Belum ada dasar objektif untuk menentukan pasangan supermatch yang seimbang (baik saat atlet menantang maupun saat admin/event mempertemukan), terutama lintas chapter.
   * *Solusi metode inti:* **Fuzzy Sugeno Orde-Nol** untuk menghasilkan **Skor Kelayakan Match (`0–100`)** dan *Top-N* rekomendasi lawan tanding.

*Justifikasi pembagian peran:* Masalah #1 merupakan **masalah rekayasa data dan alur kerja** yang memiliki solusi deterministik sehingga tidak memerlukan penanganan ketidakpastian, sedangkan Masalah #2 merupakan **masalah pengambilan keputusan multi-variabel dengan batas kategori yang samar** sehingga memerlukan pendekatan berbasis aturan (*Fuzzy*). Perbedaan jenis masalah inilah yang menjustifikasi mengapa hanya Masalah #2 yang dievaluasi sebagai kontribusi algoritmik utama.

*Aturan lapangan tetap:* *Sparring* adalah latihan teknik dan tidak masuk rating; hanya hasil akhir supermatch yang diwasiti admin terdaftar sebagai wasit sistem yang sah mengubah Elo.

---

## 4. Rancangan Metode Inti: Fuzzy Sugeno (18 *Rules*)

*Filter wajib sebelum masuk Fuzzy:* Tangan yang sama (Kanan/Kiri), kelas berat (`-65`, `-75`, `+75 kg`, atau *Openweight*), serta filter wilayah/chapter opsional.

### A. Tiga Variabel Input Kontinu & Fungsi Keanggotaan
*Pemisahan definisi:* **Rating Elo** mengukur *kualitas hasil/kekuatan* (gelar Juara 1 awal + menang–kalah supermatch), sedangkan **Pengalaman** mengukur *jam terbang bertanding* (total partisipasi turnamen resmi + supermatch sah, terlepas dari menang/kalah).

1. **Selisih Rating Elo ($x = |R_A - R_B|$):**
   * *Dekat* `[0, 0, 50, 150]` | *Sedang* `[50, 150, 300]` | *Jauh* `[150, 300, ∞]`
2. **Selisih Berat Badan ($y = |W_A - W_B|$ kg):**
   * *Ringan* `[0, 0, 2, 4]` | *Sedang* `[2, 4, 7]` | *Besar* `[4, 7, ∞]`
3. **Selisih Pengalaman / Jam Terbang ($z = |P_A - P_B|$ laga):**
   * *Setara* `[0, 0, 2, 6]` | *Jauh Berbeda* `[2, 6, ∞]`  
   *Justifikasi 2 kategori:* Input 3 sengaja menggunakan 2 kategori linguistik (bukan 3 seperti Input 1 dan 2) karena ritme supermatch ISPF yang rendah (~1x per 1–2 bulan) membuat sebaran data pengalaman atlet belum tentu cukup lebar untuk membenarkan kategori tengah tambahan, sehingga 2 kategori dipilih sebagai pendekatan yang lebih konservatif dan jujur terhadap keterbatasan data. *(Batas ambang $z \le 2$ dan $z \ge 6$ akan dicek ulang terhadap sebaran data riil kuesioner & profil atlet sebelum dikunci di Bab 3.)*

### B. Output Sugeno Orde-Nol (`0–100`)
*Sangat Layak* = `95` | *Layak* = `80` | *Cukup Layak* = `60` | *Kurang Layak* = `40` | *Tidak Disarankan* = `20`.

### C. Draf Awal 18 *Rule Base* *(Belum Final — Menunggu Validasi Pakar ISPF)*

| No | Selisih Elo | Selisih Berat | Selisih Pengalaman | Output ($z_i$) |
|---|---|---|---|---|
| R1 / R2 | Dekat | Ringan | Setara / Jauh Berbeda | **95** / **80** |
| R3 / R4 | Dekat | Sedang | Setara / Jauh Berbeda | **80** / **60** |
| R5 / R6 | Dekat | Besar | Setara / Jauh Berbeda | **60** / **40** |
| R7 / R8 | Sedang | Ringan | Setara / Jauh Berbeda | **80** / **60** |
| R9 / R10 | Sedang | Sedang | Setara / Jauh Berbeda | **60** / **40** |
| R11 / R12 | Sedang | Besar | Setara / Jauh Berbeda | **40** / **20** |
| R13 / R14 | Jauh | Ringan | Setara / Jauh Berbeda | **60** / **40** |
| R15 / R16 | Jauh | Sedang | Setara / Jauh Berbeda | **40** / **20** |
| R17 / R18 | Jauh | Besar | Setara / Jauh Berbeda | **20** / **20** |

### D. Contoh Simulasi Hitung Manual
**Kasus:** Selisih Elo = `100`, Selisih Berat = `3 kg`, Selisih Pengalaman = `3 laga`.
* **Fuzzifikasi:** Elo ($\mu_{\text{Dekat}} = 0{,}5$, $\mu_{\text{Sedang}} = 0{,}5$); Berat ($\mu_{\text{Ringan}} = 0{,}5$, $\mu_{\text{Sedang}} = 0{,}5$); Pengalaman ($\mu_{\text{Setara}} = 0{,}75$, $\mu_{\text{Jauh}} = 0{,}25$).
* **Inferensi MIN (8 *rule* aktif: R1, R2, R3, R4, R7, R8, R9, R10):** $\sum \alpha_i = 3{,}0$; $\sum (\alpha_i \cdot z_i) = 217{,}5$.
* **Defuzzifikasi (*Weighted Average*):** $Z^* = \frac{217{,}5}{3{,}0} = \mathbf{72{,}5}$ (**Layak**).

---

## 5. Rencana Pengujian (Bab 4)

1. **Pengujian Sistem & Fitur Elo (Masalah #1):** *Black-box testing* (hak akses, pengesahan supermatch atomik/idempoten, *audit trail*), verifikasi hitung manual vs sistem untuk Elo standar, serta UAT antarmuka *mobile-first*.
2. **Pengujian Metode Inti Fuzzy Sugeno (Masalah #2):**
   * **Verifikasi ketepatan implementasi:** Membandingkan hasil hitung manual vs sistem untuk seluruh skenario *rule* Fuzzy Sugeno.
   * ***Blind Expert Validation*:** Sistem menghitung skor dan kategori kelayakan untuk $N$ pasangan kandidat dari profil atlet nyata ISPF Surabaya–Sidoarjo (usulan $N = 15\text{–}20$ pasang), lalu 2–3 pakar ISPF (Ketua Chapter & Wasit Senior) menilai pasangan yang sama secara independen tanpa melihat skor sistem. Kesesuaian diukur secara kuantitatif menggunakan **Tingkat Kesesuaian (*Agreement Rate / Accuracy*)** dan **Korelasi Peringkat (*Spearman Rank Correlation*)**.

---

## 6. Pertanyaan untuk Dosen Pembimbing

1. Apakah perubahan fokus metode inti ke **Fuzzy Sugeno (*Matchmaking*)** dengan **Elo standar sebagai fitur *leaderboard* web** serta draf judul baru ini disetujui?
2. Untuk skema **Blind Expert Validation** di Bab 4, berapa jumlah minimum kasus uji pasangan atlet ($N$) dan ambang kesesuaian (*agreement rate*) yang diharapkan?
