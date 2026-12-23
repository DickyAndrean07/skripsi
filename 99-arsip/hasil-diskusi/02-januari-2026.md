# Ringkasan Diskusi Terbaru: Arah Metode Fuzzy Matchmaking + Elo (Fitur Web)

*Pembaruan terakhir: 21 Desember 2026 — status: draf konsep untuk diskusi lanjutan & persiapan bimbingan ke Pak Farid.*

---

## 1. Identitas & Cakupan Penelitian

- **Program:** S1 Teknik Informatika, Universitas Muhammadiyah Gresik (Bidang: Rekayasa Perangkat Lunak / RPL).
- **Objek & Lokasi Uji Coba:** Komunitas Panco **ISPF Chapter Surabaya dan Sidoarjo** (arsitektur data disiapkan *multi-chapter* agar chapter lain dapat bergabung kelak).
- **Draf Judul Kerja (Opsi Baru):**
  > *"Rancang Bangun Sistem Informasi Manajemen Supermatch dan Rekomendasi Lawan Tanding Atlet Panco Menggunakan Metode Fuzzy Sugeno Berbasis Web"*  
  > *(Studi Kasus: Komunitas Panco ISPF Chapter Surabaya dan Sidoarjo)*

---

## 2. Temuan Lapangan & Masalah Utama (Bab 1)

### Bukti Pengamatan Lapangan Terbaru (Peneliti — Anggota Aktif ISPF)
1. **Ritme Supermatch:** Atlet rata-rata menjalani **1x supermatch per 1–2 bulan**.
2. **Pola Terjadinya Supermatch:** Atlet saling janjian/menantang, dan kadang dipertemukan oleh pengurus/admin pada sesi rutin maupun event khusus.
3. **Kasus Nyata Grup WA (Ajakan Supermatch Komunitas Gresik):** Saat daftar calon petarung dari komunitas Gresik dikirim ke grup WA ISPF Surabaya & Sidoarjo, anggota kesulitan memilih lawan karena **tidak mengetahui wajah, kekuatan, rekor, maupun pengalaman** petarung dalam daftar tersebut. Kendala serupa muncul ketika atlet ingin mengajukan supermatch **lintas chapter** namun tidak tahu rekor dan pengalaman calon lawan.

### Dua Masalah Utama yang Diangkat
1. **Pencatatan & pemeringkatan supermatch belum terstruktur** — belum ada profil atlet terpusat (foto wajah, kelas berat, pengalaman, rekor) maupun *leaderboard* objektif per tangan dan kelas berat; video pertandingan di grup WA sulit ditelusuri.
2. **Belum ada dasar objektif untuk menentukan pasangan supermatch yang seimbang** — baik saat atlet menantang maupun saat admin/event mempertemukan (terutama untuk laga lintas chapter di mana atlet belum saling mengenal).

---

## 3. Pembagian Peran Metode & Fitur Sistem

**Alasan Perubahan Arah:**
- Pada bimbingan awal, Dosen Pembimbing (Pak Farid) menilai Elo biasa terlalu simpel (hanya 1 variabel), menanyakan soal *rules*, dan mencontohkan **Fuzzy**.
- Gagasan lama **Fuzzy Sugeno ($K$-Dinamis)** ditinggalkan karena: (a) peneliti tidak berminat pada *Fuzzy K-Dinamis*, dan (b) dengan ritme **1x supermatch per 1–2 bulan per atlet**, kedalaman riwayat laga per atlet selama masa skripsi terlalu dangkal untuk menguji keunggulan statistik *Fuzzy–Elo* vs *Elo dasar*.

### Struktur Sistem yang Diusulkan
```text
Profil Atlet + Pencatatan Supermatch Berwasit
                    ↓
Elo Rating Standar (Fitur Web — bukan fokus pengujian metode)
  └── Menghasilkan Leaderboard & Skor Kekuatan Atlet (per tangan & kelas berat)
                    ↓
Fuzzy Sugeno (METODE INTI SKRIPSI — Matchmaking / Rekomendasi Lawan)
  └── Menghitung Skor Kelayakan Match (0–100) untuk:
        1. Atlet yang ingin menantang / mencari lawan seimbang
        2. Admin / Promotor yang mempertemukan atlet saat sesi / event
```

### Batasan Metode (Agar Konsisten di Sidang)
- **Fokus Metode Utama (diuji mendalam di Bab 3 & Bab 4):** **Fuzzy Sugeno** untuk rekomendasi lawan tanding (*matchmaking*), mencakup fungsi keanggotaan, *rule base*, defuzzifikasi, uji hitung manual vs sistem, dan **validasi kesesuaian rekomendasi terhadap penilaian pakar (pengurus/wasit senior ISPF)**.
- **Fitur Pendukung Web:** **Elo Rating standar** (per tangan: kanan/kiri; per kelas: *Lightweight* ≤65 kg, *Middleweight* 65–75 kg, *Heavyweight* >75 kg, *Openweight* lintas kelas; *cold start* diskrit `1000/1200/1400`, *Openweight* `1000`) diimplementasikan sebagai komponen sistem penyedia nilai rating/*leaderboard*, diuji secara fungsional (*black-box* + ketepatan hitung dasar) tanpa klaim evaluasi prediksi statistik ratusan laga.
- **Aturan Dasar Lapangan Tetap Berlaku:** *Sparring* tidak masuk rating; hanya hasil akhir supermatch yang diwasiti admin terdaftar sebagai wasit sistem yang sah masuk catatan rating.

---

## 4. Rancangan Awal Variabel Fuzzy Sugeno (*Matchmaking*)

*Filter wajib sebelum masuk perhitungan Fuzzy:* Tangan yang sama (Kanan/Kiri), Kelas Berat (atau mode Openweight), serta filter wilayah/chapter opsional.

**Kandidat 3 Variabel Input (18 *Rules* — masih terbuka untuk diskusi):**
1. **Selisih Rating Elo** (`|R_A - R_B|`): *Dekat*, *Sedang*, *Jauh* (dari fitur *leaderboard* Elo web).
2. **Selisih Berat Badan** (`|W_A - W_B|`): *Ringan* (`0–2 kg`), *Sedang* (`2–5 kg`), *Besar* (`> 5 kg`).
3. **Jeda / Riwayat Pertemuan** *(atau Kesiapan / Jeda Laga Terakhir)*: *Belum Pernah / Lama*, *Baru Saja Bertemu* (agar rekomendasi tidak terus mengulang lawan yang sama atau lawan yang baru saja bertanding).

**Output (Sugeno Orde-Nol):**
- **Skor Kelayakan Match (`0–100`)** yang langsung dapat diurutkan menjadi **Top-N rekomendasi lawan**, sekaligus ditampilkan sebagai indikator transparan jika atlet tetap memilih lawan sendiri di luar rekomendasi teratas.

---

## 5. Arsitektur Peran & Leaderboard Multi-Chapter

- **Peran:** *Super Admin* (onboarding chapter, override sengketa) → *Admin Chapter* (kelola profil atlet, verifikasi prestasi awal, input hasil, opsional merangkap wasit) → *Wasit Terdaftar* (input/validasi supermatch sah) → *Atlet* (lihat profil, leaderboard, cari rekomendasi lawan & kirim *request supermatch*).
- **Leaderboard Multi-Level:** Satu *pool* rating per tangan & kelas berat, dapat difilter per Chapter, per Wilayah (misal Jawa Timur), atau Nasional.

---

## 6. Poin Terbuka untuk Didiskusikan / Diminta Sarannya

1. Apakah pembagian **Fuzzy Sugeno sebagai metode inti (Matchmaking)** + **Elo standar sebagai fitur sistem (*leaderboard*)** sudah cukup solid dan bebas celah saat sidang S1?
2. Apakah 3 variabel input Fuzzy (*Selisih Rating*, *Selisih Berat*, *Jeda/Riwayat Pertemuan*) sudah paling tepat, atau perlu mempertimbangkan faktor lain (misal pengalaman/jumlah supermatch)?
3. Bagaimana skenario terbaik untuk **pengujian validasi pakar Bab 4** pada Fuzzy Matchmaking bersama pengurus/wasit ISPF?
4. Bagaimana cara terbaik menyampaikan perubahan fokus ini ke Dosen Pembimbing (Pak Farid) agar selaras dengan masukan beliau sebelumnya?
