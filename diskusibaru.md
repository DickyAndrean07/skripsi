# LAPORAN LENGKAP HASIL DISKUSI EKSPLORATIF SKRIPSI
## Evaluasi Permasalahan, Kelayakan Metodologi, dan Penentuan Arah Sistem Pemeringkatan Atlet Panco ISPF

**Periode diskusi:** 24–25 Desember 2026  
**Program studi:** S1 Teknik Informatika, Universitas Muhammadiyah Gresik  
**Objek penelitian:** Komunitas Panco ISPF Surabaya–Sidoarjo  
**Tahap penelitian:** Eksplorasi metodologi sebelum bimbingan kedua dan pelaksanaan JB-01  
**Status dokumen:** DRAF HASIL DISKUSI — belum merupakan keputusan akademik final.

> **Catatan penting:** Laporan ini merangkum seluruh diskusi sejak Sesi 1 hingga pembahasan terakhir mengenai Margin of Victory, Fuzzy K-Dinamis, rating awal, dan mekanisme pencatatan supermatch. Informasi lapangan berasal dari pengalaman pribadi mahasiswa sebagai anggota aktif komunitas ISPF, bukan hasil survei formal. Seluruh simulasi matematis menggunakan data hipotetis dan tidak boleh dianggap sebagai hasil pengujian empiris. Tidak ada perubahan pada repositori selama diskusi ini.

---

# BAGIAN I — LATAR BELAKANG DAN TUJUAN DISKUSI

## 1.1 Kondisi awal penelitian

Sebelum diskusi eksploratif dilakukan, penelitian telah mengalami beberapa perkembangan arah metode.

| Tahap | Pendekatan | Status |
|---|---|---|
| Proposal lama PancoKuy | Konsep penelitian terdahulu | Arsip |
| Bimbingan pertama | Elo Rating System | Konsep awal |
| Eksplorasi setelah bimbingan pertama | Fuzzy Sugeno untuk K-Dinamis Elo | Alternatif terdahulu |
| Draf bimbingan kedua | Elo standar + Fuzzy Sugeno Matchmaking | Draf sebelum diskusi |
| Hasil diskusi terbaru | Fokus sistem pemeringkatan dengan eksplorasi Elo, MOV, Adaptive K, dan Glicko | Draf arah terbaru |

Judul kerja sebelum diskusi adalah:

> **Rancang Bangun Sistem Informasi Manajemen Supermatch dan Rekomendasi Lawan Tanding Atlet Panco Menggunakan Metode Fuzzy Sugeno Berbasis Web**
>
> *(Studi Kasus: Komunitas Panco ISPF Chapter Surabaya dan Sidoarjo)*

Pada rancangan tersebut, metode dibedakan menjadi:

- Elo Rating System untuk menghasilkan leaderboard.
- Fuzzy Sugeno untuk memberikan rekomendasi lawan.
- Website sebagai media implementasi dan pengelolaan pertandingan.

Namun, setelah dilakukan audit dan diskusi mendalam, muncul pertanyaan apakah fitur rekomendasi merupakan kebutuhan utama komunitas atau merupakan perluasan ruang lingkup yang muncul akibat kekhawatiran terhadap kesederhanaan Elo.

## 1.2 Tujuan diskusi eksploratif

Diskusi dilakukan untuk:

1. Mengidentifikasi permasalahan nyata komunitas panco.
2. Memahami budaya dan mekanisme supermatch.
3. Menilai urgensi sistem rekomendasi lawan.
4. Mengidentifikasi ketersediaan data penelitian.
5. Mengevaluasi kelayakan Elo Rating System.
6. Mengevaluasi Fuzzy Sugeno Matchmaking.
7. Mencari alternatif metode yang relevan dengan leaderboard.
8. Menyesuaikan penelitian dengan panduan skripsi UMG 2026.
9. Menyiapkan bahan pertimbangan untuk bimbingan kedua.
10. Menghindari penambahan kompleksitas penelitian yang tidak diperlukan.

---

# BAGIAN II — HASIL DISKUSI SESI 1
## Memahami Budaya Supermatch ISPF

## 2.1 Motivasi atlet melakukan supermatch

Berdasarkan pengalaman mahasiswa sebagai anggota aktif komunitas ISPF, motivasi yang paling sering ditemui adalah:

1. Menguji perkembangan hasil latihan.
2. Rivalitas antar-atlet.
3. Membangun nama dan reputasi.
4. Mencari lawan yang relatif seimbang.

Motivasi lainnya yang juga pernah ditemukan:

- Membuat konten media sosial.
- Persiapan mengikuti turnamen.
- Meramaikan acara komunitas.
- Membuktikan kemampuan terhadap atlet tertentu.

Menghadapi atlet yang jauh lebih kuat cenderung dilakukan saat sparring untuk mempelajari teknik, meskipun dalam kondisi tertentu atlet tetap bersedia melakukan supermatch melawan lawan yang lebih kuat.

Mahasiswa menduga bahwa belum adanya leaderboard turut memengaruhi keberanian atlet mengambil tantangan karena belum terdapat konsekuensi penurunan peringkat. Dugaan tersebut belum diverifikasi dan tidak boleh digunakan sebagai kesimpulan empiris.

## 2.2 Perbedaan sparring, supermatch, dan turnamen

| Aspek | Sparring | Supermatch | Turnamen |
|---|---|---|---|
| Tujuan utama | Latihan | Pembuktian kompetitif individual | Kompetisi terstruktur |
| Lawan | Fleksibel | Disepakati sebelumnya atau melalui tantangan | Berdasarkan sistem turnamen |
| Persiapan | Relatif fleksibel | Dapat dilakukan secara spesifik | Persiapan kompetisi |
| Wasit | Tidak selalu ada | Ada pada supermatch yang diamati | Ada |
| Dampak reputasi | Relatif terbatas | Cukup besar | Cukup besar |
| Penggunaan untuk rating | Tidak | Ya, jika memenuhi persyaratan | Belum menjadi ruang lingkup utama |

Menurut mahasiswa, supermatch memiliki nilai tersendiri untuk pembuktian kemampuan satu lawan satu karena kedua atlet dapat mempersiapkan diri secara khusus dan bertanding tanpa harus melewati beberapa lawan sebelumnya seperti dalam turnamen.

Pernyataan tersebut merupakan perspektif mahasiswa mengenai praktik kompetisi, bukan klaim bahwa hasil supermatch selalu lebih valid daripada hasil turnamen.

## 2.3 Kondisi pencatatan pertandingan

Berdasarkan pengamatan awal:

- Hasil supermatch belum dicatat secara sistematis.
- Dokumentasi terkadang dibagikan melalui grup WhatsApp.
- Dokumentasi video sulit ditelusuri kembali.
- Sebagian hasil pertandingan bergantung pada ingatan anggota.
- Belum terdapat leaderboard terpusat yang diketahui mahasiswa.

Situasi tersebut memberikan indikasi awal mengenai kebutuhan sistem pencatatan dan pemeringkatan.

## 2.4 Cara memilih lawan

Kriteria yang dipertimbangkan mahasiswa ketika memilih lawan meliputi:

- Berat badan.
- Tangan yang dipertandingkan.
- Pengalaman.
- Tingkat kekuatan relatif.
- Reputasi.
- Karakter dan pembawaan calon lawan.
- Rivalitas.

Dalam kondisi normal, mahasiswa lebih memilih lawan yang relatif setara.

Namun, preferensi dapat berubah ketika terdapat rivalitas, keinginan mengejar posisi tertentu, atau tantangan di luar kelas berat normal.

## 2.5 Implikasi penelitian Sesi 1

Ditemukan perbedaan antara:

- Motivasi melakukan pertandingan.
- Kriteria pemilihan lawan.
- Kesetaraan kompetitif.
- Ketertarikan pribadi terhadap calon lawan.

Sistem rekomendasi tidak dapat secara otomatis dianggap mampu mewakili seluruh preferensi atlet.

Sebaliknya, kebutuhan pencatatan riwayat pertandingan, statistik, dan leaderboard mulai terlihat lebih konsisten.

---

# BAGIAN III — HASIL DISKUSI SESI 2
## Proses Aktual Pencarian dan Penentuan Lawan

## 3.1 Mekanisme pembentukan supermatch

Seluruh mekanisme berikut pernah ditemukan dalam praktik komunitas:

- Tantangan langsung antar-atlet.
- Tantangan terbuka melalui grup WhatsApp.
- Rekomendasi senior atau pengurus.
- Pertandingan gabungan antarkomunitas.
- Tantangan spontan ketika berkumpul.
- Rivalitas melalui TikTok atau kolom komentar.

Mekanisme yang paling sering ditemukan menurut mahasiswa adalah rekomendasi senior dan tantangan langsung.

Sebuah acara supermatch umumnya terdiri atas beberapa partai. Pengurus dapat membuka daftar pertandingan melalui WhatsApp.

Contoh:

```text
DAFTAR SUPERMATCH

1. ........ vs ........
2. ........ vs ........
3. Atlet A vs ........
4. Atlet B vs Atlet C
5. ........ vs ........
```

Anggota kemudian mengisi daftar sesuai kesediaan dan kesepakatan masing-masing.

## 3.2 Studi kasus Surabaya–Sidoarjo melawan Gresik

Mahasiswa mengamati pengurus meneruskan daftar calon atlet dari Gresik ke grup WhatsApp Surabaya–Sidoarjo.

Informasi yang tersedia hanya:

- Nama atlet.
- Berat badan.

Informasi berikut tidak disertakan pada daftar yang diamati:

- Foto.
- Riwayat pertandingan.
- Prestasi.
- Pengalaman.
- Video pertandingan.
- Akun media sosial.
- Kategori tangan.

Sebagian anggota menanyakan identitas visual calon lawan. Anggota yang tidak mengenal calon lawannya dapat memilih berdasarkan berat badan atau mengikuti rekomendasi senior.

Mahasiswa juga melihat beberapa anggota belum mengisi pasangan karena kebingungan.

Namun, proses penentuan pasangan belum final saat informasi tersebut disampaikan. Oleh karena itu, belum dapat disimpulkan bahwa terdapat pertandingan yang batal akibat keterbatasan informasi.

## 3.3 Kewenangan pengambilan keputusan

| Pihak | Peran berdasarkan pengamatan awal |
|---|---|
| Atlet | Menentukan kesediaan menerima atau mengajukan tantangan |
| Senior | Memberikan pertimbangan dan rekomendasi |
| Pengurus | Memfasilitasi daftar dan penyelenggaraan |
| Wasit | Memimpin pertandingan dan menentukan hasil sesuai aturan |

Kedua atlet harus menyetujui pertandingan sebelum pasangan diumumkan.

Peran wasit dalam penentuan pasangan di luar pertandingan belum diketahui secara pasti.

## 3.4 Kesulitan mengambil keputusan

Mahasiswa menyampaikan bahwa meskipun informasi dasar tersedia, terkadang masih terdapat kesulitan dalam mempertimbangkan kombinasi:

- Berat badan.
- Kekuatan.
- Pengalaman.

Namun, apabila telah terdapat rivalitas tertentu, proses pemilihan lawan menjadi lebih langsung.

Hal ini memberikan indikasi awal adanya persoalan pengambilan keputusan multikriteria, tetapi belum dapat digeneralisasi kepada seluruh anggota.

## 3.5 Dampak pertandingan yang timpang

Pertandingan yang terlalu timpang dapat terasa kurang menarik dan dalam kondisi tertentu menimbulkan penyesalan.

Namun, terdapat beberapa alasan mengapa pertandingan tersebut tetap dilaksanakan:

- Tidak tersedia alternatif lawan.
- Atlet yang lebih lemah ingin mencoba.
- Terdapat rivalitas.
- Ketimpangan kemampuan baru diketahui setelah pertandingan berlangsung.

Tidak terdapat evaluasi khusus oleh pengurus setelah pertandingan timpang berdasarkan pengamatan mahasiswa.

## 3.6 Implikasi penelitian Sesi 2

Terdapat tiga jenis permasalahan yang perlu dipisahkan.

| Jenis masalah | Kandidat solusi |
|---|---|
| Pengelolaan data pertandingan | Sistem informasi |
| Ketersediaan informasi atlet | Profil, riwayat, dan leaderboard |
| Pengambilan keputusan pemilihan lawan | Rekomendasi multikriteria |

Rekomendasi otomatis belum dapat dianggap sebagai satu-satunya solusi terhadap kesulitan memilih lawan.

---

# BAGIAN IV — HASIL DISKUSI SESI 3
## Struktur Komunitas, Ketersediaan Kandidat, dan Konteks Lintas Chapter

## 4.1 Struktur komunitas

Klarifikasi penting yang diperoleh:

- ISPF Surabaya dan Sidoarjo merupakan satu komunitas gabungan menurut pengetahuan mahasiswa.
- Menggunakan satu grup WhatsApp bersama.
- Masing-masing wilayah memiliki tempat sparring.
- Anggota rutin saling berkunjung dan berlatih bersama.
- Anggota umumnya saling mengenal.
- Tidak terdapat pemisahan formal antara anggota biasa, anggota aktif, dan atlet kompetisi.

Mahasiswa juga aktif dalam komunitas Lamongan dan memiliki visi agar website nantinya mendukung banyak chapter.

Konsekuensinya, Surabaya dan Sidoarjo tidak tepat diperlakukan sebagai dua chapter berbeda dalam pembuktian masalah lintas chapter.

## 4.2 Perkiraan populasi komunitas

| Kategori | Jumlah | Status informasi |
|---|---:|---|
| Anggota grup WhatsApp | 217 orang | Dilaporkan berdasarkan grup |
| Rutin melakukan sparring | ±30 orang | Estimasi |
| Pernah mengikuti turnamen | >30 orang | Estimasi |
| Pernah mengikuti supermatch | >30 orang | Estimasi |
| Relatif aktif mengikuti supermatch | ±20 orang | Estimasi |
| Senior yang memahami kemampuan banyak atlet | ±5 orang | Estimasi |
| Orang yang biasa menjadi wasit | >5 orang | Estimasi |

Jumlah anggota WhatsApp tidak otomatis menjadi populasi penelitian atau jumlah atlet yang memenuhi persyaratan pengujian.

## 4.3 Distribusi kelas berat

Berdasarkan pengamatan mahasiswa:

- Rentang berat badan 65–75 kg merupakan kelompok paling ramai.
- Kelas -75 kg relatif memiliki banyak calon lawan.
- Kelas +75 kg lebih sulit memperoleh calon lawan.
- Tangan kiri relatif lebih sulit memperoleh lawan dibandingkan tangan kanan.

Mahasiswa memperkirakan dirinya mempunyai lebih dari 15 calon lawan realistis di komunitas dan sekitar lima orang dengan kemampuan relatif setara.

Angka tersebut merupakan kondisi personal, bukan distribusi seluruh kelas.

## 4.4 Frekuensi lintas chapter

Pertandingan antarkomunitas diperkirakan terjadi sekitar satu sampai dua kali dalam setahun.

Beberapa komunitas yang pernah terlibat atau diketahui menyelenggarakan pertandingan lintas komunitas meliputi:

- Surabaya–Sidoarjo.
- Gresik.
- Lamongan.
- Tuban.
- Malang.
- Jombang.
- Blitar.

Belum terdapat data terstruktur yang dapat memastikan frekuensi keseluruhan.

## 4.5 Model rekomendasi yang sempat dipertimbangkan

| Model | Fungsi |
|---|---|
| Model A | Rekomendasi umum terhadap seluruh atlet yang memenuhi persyaratan |
| Model B | Rekomendasi berdasarkan peserta acara |
| Pairwise scoring | Membandingkan kesetaraan dua atlet tertentu |

Ketiganya dapat menggunakan satu mesin perhitungan yang sama.

Namun, optimasi otomatis keseluruhan pasangan dalam suatu acara berada di luar ruang lingkup penelitian yang dipertimbangkan.

## 4.6 Implikasi penelitian Sesi 3

- Surabaya–Sidoarjo tetap menjadi kandidat objek utama.
- Pengembangan multi-chapter merupakan visi produk jangka panjang.
- Kasus Gresik dapat digunakan sebagai indikasi awal permasalahan informasi.
- Ketersediaan kandidat berbeda berdasarkan kelas dan tangan.
- Pemeringkatan lintas komunitas berisiko menghadapi keterbatasan keterhubungan pertandingan.

---

# BAGIAN V — HASIL DISKUSI SESI 4
## Evaluasi Urgensi Fuzzy Sugeno Matchmaking

## 5.1 Apakah leaderboard dan profil saja sudah mencukupi?

Mahasiswa menyampaikan bahwa ketika membuka website, tindakan pertama yang kemungkinan dilakukan adalah melihat leaderboard.

Rekomendasi otomatis sempat dinilai membantu agar pengguna tidak perlu membuka profil atlet satu per satu, terutama ketika mencari lawan dari luar komunitas.

Namun, diskusi berikutnya menghasilkan kritik bahwa persoalan tersebut juga dapat diselesaikan melalui fitur:

- Tabel perbandingan.
- Filter kelas berat.
- Filter tangan.
- Filter komunitas.
- Pengurutan rating.
- Head-to-head.
- Ringkasan profil atlet.

Artinya, manfaat antarmuka harus dibedakan dari manfaat algoritma fuzzy.

## 5.2 Simulasi pemilihan lawan

Profil atlet acuan hipotetis:

| Karakteristik | Nilai |
|---|---:|
| Berat badan | 72 kg |
| Rating Elo | 1200 |
| Pengalaman | 10 laga |
| Tangan | Kanan |
| Kelas | -75 kg |

Daftar kandidat:

| Kandidat | Berat badan | Rating Elo | Pengalaman |
|---|---:|---:|---:|
| A | 73 kg | 1370 | 11 |
| B | 75 kg | 1220 | 21 |
| C | 67 kg | 1250 | 9 |
| D | 71 kg | 1290 | 15 |
| E | 74 kg | 1100 | 10 |
| F | 69 kg | 1180 | 4 |

Pilihan awal mahasiswa:

1. A.
2. D.
3. E.

Kandidat yang paling tidak dipilih adalah B, sedangkan C dan F dianggap sama-sama cocok.

Mahasiswa awalnya tidak merasa kesulitan dengan tingkat keyakinan 8/10. Setelah membaca ulang, mahasiswa menyadari bahwa perhatian awal lebih banyak tertuju pada berat badan dan pengalaman daripada rating Elo.

Hal tersebut dapat dipengaruhi oleh prioritas pribadi maupun belum familiernya mahasiswa terhadap interpretasi angka Elo.

## 5.3 Hasil simulasi 18 aturan Fuzzy Sugeno

Rancangan awal pada lembar konsep bimbingan kedua menggunakan:

- Selisih Elo: tiga himpunan.
- Selisih berat badan: tiga himpunan.
- Selisih pengalaman: dua himpunan.
- Total 18 aturan.
- Inferensi MIN.
- Sugeno orde nol dengan weighted average.

Hasil perhitungan menggunakan aturan asli:

| Peringkat | Kandidat | Skor Sugeno |
|---:|---|---:|
| 1 | E | 87,50 |
| 2 | A | 77,33 |
| 3 | D | 77,17 |
| 4 | C | 73,33 |
| 5 bersama | B | 70,00 |
| 5 bersama | F | 70,00 |

Perbandingan hasil:

| Pendekatan | Kandidat teratas |
|---|---|
| Pilihan awal mahasiswa | A, D, E |
| Fuzzy Sugeno | E, A, D |
| Selisih berat badan terkecil | A/D, E |
| Selisih Elo terkecil | B/F, C |

Fuzzy Sugeno menghasilkan tiga kandidat yang sama dengan pilihan mahasiswa, tetapi pendekatan sederhana berdasarkan selisih berat badan juga menghasilkan himpunan kandidat yang sama.

**Kesimpulan:** simulasi tersebut belum membuktikan manfaat tambahan mekanisme fuzzy dibandingkan pendekatan sederhana.

## 5.4 Preferensi terhadap variabel

Urutan prioritas menurut mahasiswa:

1. Berat badan.
2. Kekuatan kompetitif.
3. Pengalaman.

Perbedaan berat badan yang terlalu besar dianggap sebagai faktor yang dapat membuat mahasiswa tidak tertarik menerima tantangan, meskipun kemampuan dan pengalaman relatif setara.

Hal tersebut memunculkan kritik terhadap rancangan 18 aturan yang cenderung memberikan pola kompensasi simetris antarvariabel.

## 5.5 Persoalan teknis rancangan fuzzy awal

Beberapa persoalan yang ditemukan:

- Rentang keluaran aktual berada pada 20–95, bukan keseluruhan 0–100.
- Contoh perhitungan skor 72,5 benar secara matematis, tetapi label Layak belum mempunyai interval kategorisasi yang terverifikasi.
- Selisih absolut tidak membedakan arah perbedaan kemampuan.
- Selisih pengalaman enam laga dan sebelas laga dapat menghasilkan keanggotaan yang sama.
- Berat badan merupakan informasi dinamis yang berisiko tidak mutakhir.
- Kandidat dengan skor tertinggi belum tentu benar-benar setara.
- Validasi pasangan individual berbeda dari validasi rekomendasi Top-N.
- Kebutuhan terhadap rekomendasi belum terbukti mewakili komunitas.

---

# BAGIAN VI — HASIL DISKUSI SESI 5
## Audit Ketersediaan Data dan Kelayakan Elo

## 6.1 Ketersediaan data historis

Menurut mahasiswa:

- Jumlah supermatch selama satu tahun terakhir tidak diketahui.
- Jumlah acara tidak diketahui.
- Jumlah atlet unik dan frekuensi pertandingan per atlet tidak diketahui.
- Riwayat pertandingan lama tidak tersedia dalam bentuk yang memungkinkan rekonstruksi lengkap berdasarkan akses saat ini.

Arah pengumpulan data yang dinilai realistis adalah **prospektif**, yaitu mencatat pertandingan sejak prosedur pencatatan mulai diberlakukan.

Kondisi ini masih perlu dikonfirmasi kepada pengurus dan wasit.

## 6.2 Ketersediaan data profil

| Data | Kesiapan awal |
|---|---|
| Nama atlet | Tersedia |
| Usia | Dapat diisi |
| Domisili | Dapat diisi |
| Berat badan | Dapat diisi, tetapi dinamis |
| Kelas berat | Dapat diisi |
| Tangan yang dipertandingkan | Dapat diisi |
| Jumlah turnamen | Relatif dapat diingat |
| Gelar juara | Berpotensi diverifikasi |
| Prestasi terbaik | Berpotensi diverifikasi |
| Foto atlet | Dapat disediakan dengan persetujuan |
| Lama latihan | Perkiraan |
| Jumlah supermatch historis | Perkiraan terbatas |
| Riwayat kemenangan dan kekalahan | Sulit tersedia |
| Video pertandingan | Tidak selalu tersedia |

Verifikasi prestasi dapat diusulkan melalui senior, ketua chapter, sertifikat, medali, atau dokumentasi yang relevan.

## 6.3 Proyeksi pertandingan prospektif

Mahasiswa memperkirakan terdapat peluang lebih dari 10 acara dalam beberapa bulan mendatang, dengan minimal lima partai setiap acara.

Namun, angka tersebut belum dikonfirmasi oleh pengurus.

Simulasi ketersediaan observasi dengan asumsi 20 atlet unik:

| Skenario | Jumlah laga | Rata-rata partisipasi per atlet |
|---|---:|---:|
| Pesimistis | 10 | 1 |
| Moderat | 25 | 2,5 |
| Optimistis | 50 | 5 |

Jumlah tersebut masih dapat terfragmentasi berdasarkan:

- Kelas berat.
- Tangan kanan dan kiri.
- Openweight atau Catchweight.
- Atlet yang hanya sekali bertanding.
- Perbedaan tingkat keaktifan.
- Pertandingan yang tidak memenuhi persyaratan rating.

Kesimpulan pentingnya adalah bahwa jumlah pertandingan total tidak sama dengan kedalaman riwayat rating masing-masing atlet.

## 6.4 Kondisi komunitas Lamongan

- Akses mahasiswa terhadap komunitas Lamongan relatif lebih baik.
- Jumlah atlet lebih sedikit.
- Frekuensi supermatch tidak lebih tinggi.
- Dokumentasi historis tidak lebih lengkap.
- Belum diketahui adanya atlet yang aktif di kedua komunitas sekaligus.

Lamongan belum direkomendasikan menjadi perluasan objek utama, tetapi tetap dapat dipertimbangkan sebagai lokasi pendukung pra-riset atau pengembangan produk.

## 6.5 Implikasi terhadap kelayakan metode

Keterbatasan data meningkatkan risiko terhadap:

- Optimasi parameter menggunakan Genetic Algorithm.
- Pembuktian keunggulan prediktif Fuzzy K-Dinamis.
- Perbandingan performa Elo dan Glicko secara prediktif.
- Pemakaian Elo yang belum matang sebagai masukan utama matchmaking.

Penelitian sebaiknya tidak bergantung sepenuhnya pada terlaksananya proyeksi puluhan pertandingan.

---

# BAGIAN VII — PERUBAHAN ARAH PENELITIAN SETELAH SESI 5

## 7.1 Klarifikasi tujuan utama mahasiswa

Setelah lima sesi diskusi, mahasiswa menyampaikan bahwa Fuzzy Matchmaking dirasakan kurang berguna dibandingkan tujuan awal pengembangan produk.

Tujuan utama mahasiswa sebenarnya adalah:

- Membuat leaderboard bagi komunitas panco.
- Menyediakan pencatatan resmi hasil supermatch.
- Menyediakan profil kompetitif atlet.
- Menampilkan rekor kemenangan dan kekalahan.
- Menunjukkan perkembangan rating.
- Mengurangi ketergantungan pada klaim kemampuan tanpa rekam jejak pertandingan.
- Meningkatkan kompetisi melalui sistem pemeringkatan.

Berdasarkan klarifikasi tersebut, fokus penelitian diusulkan kembali menjadi **sistem pemeringkatan atlet panco**, bukan rekomendasi lawan.

Fuzzy Matchmaking tidak dinyatakan ditolak secara akademik, tetapi diturunkan menjadi alternatif pengembangan produk di masa mendatang.

## 7.2 Perbedaan antara pemeringkatan dan rekomendasi

| Pemeringkatan | Rekomendasi |
|---|---|
| Menentukan posisi relatif atlet | Menentukan kandidat lawan |
| Berdasarkan hasil pertandingan | Berdasarkan karakteristik pasangan |
| Berlaku untuk seluruh kelompok rating | Berubah berdasarkan atlet acuan |
| Berhubungan langsung dengan leaderboard | Fitur pendukung pencarian lawan |
| Merupakan tujuan asli mahasiswa | Merupakan perluasan konsep |

Perubahan fokus tersebut dinilai dapat mengurangi beban pengumpulan data dan menjaga relevansi produk terhadap kebutuhan yang paling konsisten ditemukan.

---

# BAGIAN VIII — KLARIFIKASI BIMBINGAN PERTAMA DAN PANDUAN SKRIPSI

## 8.1 Penjelasan mahasiswa pada bimbingan pertama

Mahasiswa menjelaskan kepada Pak Farid bahwa:

- Komunitas belum mempunyai pencatatan supermatch dan leaderboard.
- Terdapat tiga kelas berat.
- Atlet dibedakan menjadi Pemula, Semi-Pro, dan Pro berdasarkan prestasi.
- Masing-masing kategori memiliki rating awal yang berbeda.
- Contoh rating awal yang digunakan adalah 1000, 1200, dan 1300.
- Kemenangan atlet berating rendah terhadap atlet berating tinggi menghasilkan perubahan poin yang lebih besar daripada kemenangan yang sudah diperkirakan.

## 8.2 Masukan Pak Farid

Berdasarkan ingatan mahasiswa, bukan notulen resmi:

- Metode dianggap terlalu sederhana karena bergantung pada satu variabel.
- Pak Farid mempertanyakan keberadaan *rules*.
- Beliau mengkhawatirkan kesederhanaan metode akan menjadi pertanyaan penguji.
- Fuzzy dan Genetic Algorithm disebut sebagai contoh metode yang lebih kompleks.
- Beliau sempat memberikan contoh variabel tambahan berupa tinggi badan dan kekuatan tangan.

Tidak terdapat bukti bahwa Pak Farid secara eksplisit:

- Mewajibkan penggunaan Fuzzy.
- Mewajibkan penggunaan Genetic Algorithm.
- Menolak seluruh penggunaan Elo.
- Menolak topik leaderboard panco.

Interpretasi yang paling aman adalah bahwa beliau mengkhawatirkan kedalaman metodologi penelitian.

## 8.3 Respons terhadap variabel fisik

Menurut mahasiswa sebagai praktisi panco:

- Tinggi badan tidak otomatis menentukan kemenangan.
- Kekuatan tangan sulit diukur secara praktis dan terstandardisasi di komunitas.

Argumentasi yang disarankan untuk bimbingan berikutnya adalah:

> Penelitian ini tidak bertujuan memprediksi potensi fisik atlet berdasarkan karakteristik antropometri, melainkan membangun sistem pemeringkatan kompetitif berdasarkan hasil pertandingan aktual dengan mempertimbangkan kekuatan relatif lawan.

Tidak disarankan menyatakan tinggi badan sama sekali tidak berpengaruh secara ilmiah sebelum dilakukan kajian literatur biomekanika yang relevan.

## 8.4 Hasil pemeriksaan panduan skripsi UMG 2026

Sumber: `01-pedoman/panduan-skripsi-2026.pdf`.

### Halaman PDF 2 — Definisi skripsi

Panduan mencantumkan:

> - Harus ada permasalahan.
> - Kontribusi berupa implementation development.
> - Harus ada pengujian teori atau metode yang digunakan.

Contoh perbedaan tingkat penelitian:

| Contoh panduan | Level |
|---|---|
| Pengembangan Sistem Informasi Rumah Sakit | D3 |
| Pencarian data pasien menggunakan A* | S1 |
| Penjadwalan jaga perawat menggunakan GA | S1 |

Tidak ditemukan ketentuan eksplisit pada panduan tersebut yang mewajibkan dua algoritma, Fuzzy Logic, kecerdasan buatan, atau minimal tiga variabel.

Namun, hal tersebut tidak otomatis berarti metode Elo standar akan diterima pembimbing tanpa evaluasi tambahan.

### Halaman PDF 5 — Penilaian proposal

| Indikator | Bobot |
|---|---:|
| Ketajaman perumusan masalah dan tujuan | 25% |
| Kesesuaian dan relevansi pustaka | 15% |
| Kesesuaian metode | 30% |
| Penguasaan materi | 30% |

### Halaman PDF 5 — Penilaian skripsi

| Indikator | Bobot |
|---|---:|
| Nilai proposal | 20% |
| Penguasaan materi | 20% |
| Kesesuaian tujuan dengan implementasi | 30% |
| Pengujian | 30% |

### Halaman PDF 10 — Perancangan dan pengujian

Panduan meminta:

- Jumlah dan pembagian data uji dan data latih.
- Langkah pengujian.
- Instrumen pengujian.
- Evaluasi validitas dan akurasi.

Untuk metode seperti Elo yang dapat diterapkan tanpa proses pelatihan konvensional, bentuk pemenuhan ketentuan data latih dan data uji perlu dikonsultasikan kepada pembimbing.

---

# BAGIAN IX — KONSEP LEADERBOARD YANG DIPILIH MAHASISWA

## 9.1 Struktur leaderboard

Mahasiswa memilih konsep:

> **Satu leaderboard gabungan untuk setiap kombinasi kelas berat dan tangan, tanpa memisahkan Pemula, Semi-Pro, dan Pro menjadi leaderboard tersendiri.**

Alasan:

- Menghindari terlalu banyak leaderboard dengan sedikit peserta.
- Meningkatkan kompetisi.
- Memungkinkan atlet pemula melampaui atlet pro melalui hasil pertandingan.
- Mempertahankan penggunaan prestasi sebagai informasi awal tanpa mengunci posisi aktual.

Struktur inti menghasilkan enam leaderboard.

| Kelas berat | Tangan kanan | Tangan kiri |
|---|:---:|:---:|
| Lightweight (-65 kg) | ✅ | ✅ |
| Middleweight (-75 kg) | ✅ | ✅ |
| Heavyweight (+75 kg) | ✅ | ✅ |

Konsep promosi dan degradasi liga tidak diperlukan berdasarkan preferensi mahasiswa.

## 9.2 Perbedaan tiga jenis kategori

| Komponen | Fungsi |
|---|---|
| Kelas berat | Menentukan kelompok pertandingan |
| Pemula, Semi-Pro, Pro | Informasi prestasi dan kandidat dasar rating awal |
| Rating kompetitif | Estimasi kemampuan relatif yang diperbarui berdasarkan pertandingan |

Seorang atlet berstatus Pemula dapat mempunyai rating lebih tinggi daripada atlet Pro apabila hasil supermatch yang tercatat mendukungnya.

## 9.3 Aturan awal kompetisi

Berdasarkan pengetahuan mahasiswa, terdapat praktik klasifikasi menggunakan jumlah gelar juara pertama.

| Kategori | Kriteria sementara |
|---|---|
| Pemula | Belum pernah juara pertama |
| Semi-Pro | Pernah juara pertama tetapi belum mencapai batas Pro |
| Pro | Telah memenuhi jumlah gelar yang ditentukan komunitas |

Terdapat perbedaan yang perlu dikonfirmasi antara draf repositori dan penjelasan mahasiswa mengenai status tepat tiga gelar.

Hal-hal lain yang belum diketahui secara pasti:

- Apakah prestasi dihitung per tangan?
- Apakah seluruh tingkat turnamen dianggap setara?
- Apakah gelar kelas pemula turut dihitung?
- Apakah prestasi berlaku lintas kelas berat?
- Apakah terdapat aturan tertulis mengenai kategori tersebut?

---

# BAGIAN X — SIMULASI ELO STANDAR DAN RATING AWAL

## 10.1 Rumus dasar

Rancangan Elo menggunakan persamaan skor harapan:

\[
E_A=\frac{1}{1+10^{(R_B-R_A)/400}}
\]

Pembaruan rating:

\[
R'_A=R_A+K(S_A-E_A)
\]

Keterangan:

- \(R_A\): rating sebelum pertandingan.
- \(R_B\): rating lawan.
- \(E_A\): skor harapan.
- \(S_A\): hasil aktual.
- \(K\): faktor sensitivitas perubahan rating.

## 10.2 Simulasi awal Pemula melawan Pro

Asumsi:

- Pemula: 1000.
- Pro: 1300.
- K = 32.
- Pemula selalu menang.
- Kedua atlet hanya bertanding satu sama lain.

| Laga | Rating Pemula | Rating Pro |
|---:|---:|---:|
| Awal | 1000,00 | 1300,00 |
| 1 | 1027,17 | 1272,83 |
| 2 | 1052,91 | 1247,09 |
| 3 | 1077,02 | 1222,98 |
| 4 | 1099,38 | 1200,62 |
| 5 | 1119,91 | 1180,09 |
| 6 | 1138,66 | 1161,34 |
| 7 | **1155,70** | **1144,30** |

Pemula baru melampaui rating Pro setelah tujuh kemenangan beruntun.

Menurut mahasiswa, kondisi tersebut kurang sesuai dengan budaya komunitas karena supermatch tidak rutin dan jarang terdapat dua atlet yang melakukan pertandingan berulang kali dalam waktu dekat.

## 10.3 Simulasi sensitivitas rating awal dan K

Jumlah kemenangan beruntun yang diperlukan atlet berating lebih rendah untuk melampaui lawan yang sama:

| Selisih rating awal | K = 16 | K = 32 | K = 40 |
|---:|---:|---:|---:|
| 0 | 1 | 1 | 1 |
| 100 | 6 | 3 | 3 |
| 200 | 10 | 5 | 4 |
| 300 | 14 | 7 | 6 |

Simulasi menunjukkan bahwa besarnya selisih rating awal dan faktor K memengaruhi kecepatan perubahan peringkat.

## 10.4 Preferensi mahasiswa terhadap rating awal

Mahasiswa memilih kebijakan:

> Prestasi turnamen tetap membedakan rating awal, tetapi selisih rating tidak terlalu lebar.

Alasan:

- Menghargai prestasi atlet Pro.
- Memberikan peningkatan rating lebih besar ketika atlet berating rendah mengalahkan atlet berating tinggi.
- Menghindari kondisi atlet yang kuat tetapi belum berprestasi membutuhkan terlalu banyak pertandingan untuk memperbaiki posisi.

Mahasiswa menganggap sekitar tiga kemenangan beruntun sebagai gambaran responsivitas yang terasa lebih wajar.

Hal ini masih merupakan preferensi pribadi, bukan parameter penelitian yang tervalidasi.

## 10.5 Eksplorasi selisih rating yang lebih kecil

Pada K = 32, simulasi menghasilkan:

| Selisih awal | Laga ketika menyalip |
|---:|---:|
| 100 | 3 |
| 120 | 4 |
| 125 | 4 |
| 150 | 4 |
| 300 | 7 |

Pada skenario dua atlet yang sama, selisih awal 74–116 poin dalam pengujian bilangan bulat menghasilkan pembalikan posisi pada kemenangan ketiga.

Contoh alternatif ilustratif:

| Kategori | Rating lama | Alternatif baru |
|---|---:|---:|
| Pemula | 1000 | 1000 |
| Semi-Pro | 1200 | 1050 |
| Pro | 1300 | 1100 |

Angka tersebut belum menjadi keputusan final.

## 10.6 Pengaruh struktur lawan

Simulasi berikutnya menggunakan seorang Pemula berating 1000 yang menghadapi atlet Pro berbeda, masing-masing berating 1100.

| Laga | Rating Pemula setelah menang | Rating lawan setelah kalah |
|---:|---:|---:|
| 1 | 1020,48 | 1079,52 |
| 2 | 1040,08 | 1080,40 |
| 3 | 1058,81 | 1081,27 |
| 4 | 1076,70 | 1082,11 |
| 5 | 1093,77 | 1082,93 |
| 6 | 1110,06 | 1083,71 |

Tiga kemenangan melawan atlet yang sama tidak memberikan konsekuensi identik dengan tiga kemenangan melawan atlet berbeda.

Temuan tersebut menunjukkan bahwa perilaku leaderboard dipengaruhi oleh:

- Rating awal.
- Faktor K.
- Urutan pertandingan.
- Frekuensi pertandingan.
- Struktur pertemuan antaratlet.
- Tingkat kekuatan lawan.

Hal ini berpotensi menjadi dasar analisis sensitivitas parameter dan skenario penelitian.

---

# BAGIAN XI — SIMULASI PROVISIONAL K DAN FUZZY K-DINAMIS

## 11.1 Provisional K

Mahasiswa mengusulkan penggunaan K yang lebih tinggi pada masa awal untuk membantu rating atlet baru menyesuaikan diri lebih cepat.

Skenario yang disimulasikan:

- K = 45 selama lima pertandingan pertama.
- K kembali menjadi 32 setelah lima pertandingan.

Dua kondisi diperiksa:

1. Simetris: kedua atlet menggunakan K = 45.
2. Asimetris: Pemula menggunakan K = 45 dan Pro menggunakan K = 32.

## 11.2 Simulasi Fuzzy Sugeno K-Dinamis tiga variabel

Tiga masukan yang sempat diusulkan:

| Variabel | Kategori |
|---|---|
| Selisih berat badan | Dekat, Jauh |
| Perbedaan kategori awal | Sama, Sedang, Jauh |
| Margin kemenangan | Tipis, Sedang, Telak |

Total 18 aturan dengan rentang konsekuen K ilustratif antara 24–60.

Contoh:

- Pemula 70 kg dengan rating 1000.
- Pro 74 kg dengan rating 1300.
- Selisih berat badan 4 kg.
- Perbedaan kategori awal dua tingkat.

Keluaran simulasi:

- Kemenangan 3–0 menghasilkan K sekitar 57,33.
- Kemenangan 3–2 menghasilkan K sekitar 45,33.

## 11.3 Perbandingan hasil simulasi

| Metode | Laga ketika Pemula menyalip Pro | Rating Pemula | Rating Pro |
|---|---:|---:|---:|
| Elo K = 32 | 7 | 1155,70 | 1144,30 |
| Provisional K asimetris | 6 | 1180,32 | 1166,88 |
| Provisional K simetris | 5 | 1158,09 | 1141,91 |
| Fuzzy K kemenangan tipis | 5 | 1158,99 | 1141,01 |
| Fuzzy K kemenangan telak | 4 | 1162,15 | 1137,85 |
| Kontrol K konstan = 57 | 4 | 1161,42 | 1138,58 |

Perhitungan utama telah diverifikasi ulang secara matematis.

## 11.4 Temuan kritis terhadap provisional K

Penggunaan K individual yang berbeda menyebabkan pembaruan rating tidak selalu bersifat zero-sum.

Pada contoh provisional K asimetris selama lima pertandingan:

- Kenaikan rating Pemula: +163,38.
- Penurunan rating Pro: −116,18.
- Perubahan total rating gabungan: +47,20.

Hal tersebut perlu diperhatikan apabila sistem menggunakan kebijakan K individual yang berbeda.

## 11.5 Temuan kritis terhadap Fuzzy K-Dinamis

### A. Peningkatan respons belum membuktikan manfaat fuzzy

Fuzzy K = 57,33 menghasilkan pembalikan peringkat pada pertandingan keempat.

Namun, K konstan = 57 juga menghasilkan pembalikan pada pertandingan keempat.

Karena seluruh kondisi masukan fuzzy selalu sama dalam simulasi tersebut, keluaran fuzzy berperilaku seperti K konstan.

Simulasi belum membuktikan keunggulan mekanisme adaptifnya.

### B. Risiko penghitungan ganda kategori awal

Apabila kategori prestasi telah digunakan untuk menentukan rating awal, lalu digunakan kembali sebagai masukan permanen K, informasi yang sama berpotensi memengaruhi rating lebih dari sekali.

Selain itu, label kompetisi dapat bertahan meskipun kemampuan aktual atlet berubah.

### C. Persoalan selisih berat badan

Penggunaan selisih berat badan sebagai pengubah rating membutuhkan alasan domain yang kuat.

Jika atlet bertanding dalam kelas yang sama, perlu dipastikan apakah perbedaan berat badan masih seharusnya memengaruhi jumlah poin yang diperoleh.

### D. Kompleksitas aturan yang belum tentu diperlukan

Rancangan konsekuen 18 aturan ilustratif dapat direpresentasikan sebagai penjumlahan sederhana pada kondisi input yang ditentukan.

Hal tersebut menimbulkan pertanyaan apakah mekanisme fuzzy memberikan manfaat tambahan dibandingkan rumus langsung.

### E. K bukan sekadar bonus kemenangan

Faktor K merupakan parameter yang memengaruhi seberapa besar informasi pertandingan baru mengubah rating sebelumnya.

K yang lebih besar menghasilkan perubahan lebih cepat, tetapi belum tentu lebih akurat atau lebih adil.

---

# BAGIAN XII — EKSPLORASI MARGIN OF VICTORY

## 12.1 Alasan eksplorasi

Elo standar memperlakukan hasil berikut secara identik apabila rating awal dan K sama:

- Menang 3–0.
- Menang 3–1.
- Menang 3–2.

Mahasiswa berpendapat bahwa kemenangan 3–0 seharusnya memberikan pengaruh rating lebih besar daripada kemenangan 3–2.

Hal tersebut memunculkan peluang untuk meneliti penggunaan *Margin of Victory* (MOV) atau margin kemenangan.

## 12.2 Realitas pertandingan menurut pengalaman mahasiswa

Situasi yang dinilai realistis:

1. Menang 3–0 melalui flash pin pada seluruh ronde.
2. Menang 3–0 meskipun setiap ronde berlangsung sangat ketat.
3. Menang 3–2 setelah unggul 2–0 tetapi mengalami kelelahan.

Kemenangan hanya karena lawan terus-menerus melakukan foul dan tindakan sengaja mengendurkan permainan tidak dinilai sebagai kondisi umum oleh mahasiswa.

Karena kemenangan 3–0 tetap dapat terjadi dalam pertandingan ketat, MOV tidak boleh diartikan sebagai pengukuran mutlak dominasi fisik.

Istilah yang lebih tepat:

> Margin kemenangan berdasarkan skor resmi supermatch.

## 12.3 Penjelasan mengenai foul dalam panco

Mahasiswa menjelaskan bahwa foul dapat terjadi akibat:

- Kekalahan power.
- Kesalahan teknik.
- Kehilangan posisi siku.
- Kesalahan posisi bahu dalam teknik press.
- Kepanikan ketika menerima tekanan.
- Keputusan taktis untuk memperoleh kesempatan mengulang start.

Contoh pengalaman pribadi:

Seorang pemain toproll yang kalah start dan terseret ke posisi hook dapat melakukan foul pertama secara taktis untuk mengulang start daripada terus bertahan hingga kelelahan.

Berdasarkan pengalaman tersebut, penyebab foul tidak selalu dapat dinilai secara objektif dari skor pertandingan.

## 12.4 Kebijakan foul yang diusulkan

- Kemenangan ronde melalui pin dan kemenangan ronde resmi akibat dua foul diperlakukan sama dalam skor.
- Penilaian penyebab atau niat foul tidak dimasukkan ke algoritma.
- Detail foul per ronde dapat dijadikan informasi tambahan apabila dibutuhkan.
- Walkover, diskualifikasi keseluruhan laga, cedera, dan pertandingan tidak selesai perlu mempunyai aturan terpisah.

Ketentuan tersebut masih membutuhkan konfirmasi pengurus dan wasit.

## 12.5 Format pertandingan

Format yang paling umum menurut pengalaman mahasiswa adalah:

- Best of 5 (Bo5).
- Best of 7 (Bo7).

Dalam praktik komunitas, terdapat pertandingan yang langsung berhenti setelah pemenang ditentukan dan terdapat pula pertandingan yang tetap melanjutkan ronde berikutnya.

## 12.6 Usulan aturan pencatatan resmi sistem

Mahasiswa mengusulkan bahwa sistem tidak perlu melarang atlet melanjutkan pertandingan secara fisik.

Namun, untuk keperluan rating, skor dikunci ketika salah satu atlet pertama kali mencapai target kemenangan.

| Format | Target kemenangan | Skor akhir normal yang sah |
|---|---:|---|
| Best of 5 | 3 | 3–0, 3–1, 3–2 |
| Best of 7 | 4 | 4–0, 4–1, 4–2, 4–3 |

Contoh Bo7:

| Ronde | Pemenang | Skor aktual | Status sistem |
|---:|---|---|---|
| 1 | A | 1–0 | Berlangsung |
| 2 | A | 2–0 | Berlangsung |
| 3 | A | 3–0 | Berlangsung |
| 4 | A | 4–0 | Skor resmi dikunci |
| 5 | B | 4–1 | Tidak memengaruhi rating |
| 6 | B | 4–2 | Tidak memengaruhi rating |
| 7 | B | 4–3 | Tidak memengaruhi rating |

Skor yang digunakan sistem tetap 4–0.

### Kandidat redaksi batasan masalah

> Hasil supermatch yang digunakan dalam perhitungan pemeringkatan merupakan skor resmi pada saat salah satu atlet pertama kali mencapai jumlah kemenangan yang dipersyaratkan berdasarkan format pertandingan. Pada format Best of 5, pertandingan dinyatakan selesai ketika salah satu atlet memperoleh tiga kemenangan, sedangkan pada format Best of 7 pertandingan dinyatakan selesai ketika salah satu atlet memperoleh empat kemenangan. Ronde tambahan setelah pemenang ditentukan tidak diperhitungkan dalam pembaruan rating.

Status: **DRAF — belum dikonfirmasi pengurus dan wasit.**

## 12.7 Eksplorasi normalisasi margin kemenangan

Dua pendekatan ilustratif sempat dikaji.

### Pendekatan A

\[
M_1=\frac{W-L}{W}
\]

### Pendekatan B

\[
M_2=\frac{W-L}{W+L}
\]

Keterangan:

- \(W\): jumlah kemenangan ronde pihak pemenang.
- \(L\): jumlah kemenangan ronde pihak yang kalah.

| Format | Skor | Margin mentah | Pendekatan A | Pendekatan B |
|---|---|---:|---:|---:|
| Bo5 | 3–0 | 3 | 1,000 | 1,000 |
| Bo5 | 3–1 | 2 | 0,667 | 0,500 |
| Bo5 | 3–2 | 1 | 0,333 | 0,200 |
| Bo7 | 4–0 | 4 | 1,000 | 1,000 |
| Bo7 | 4–1 | 3 | 0,750 | 0,600 |
| Bo7 | 4–2 | 2 | 0,500 | 0,333 |
| Bo7 | 4–3 | 1 | 0,250 | 0,143 |

Belum ada keputusan mengenai formula yang dipilih.

Normalisasi atau pemodelan format pertandingan diperlukan agar skor Bo5 dan Bo7 tidak dibandingkan secara sembarangan.

## 12.8 Kerangka eksploratif Elo-MOV

Salah satu bentuk konseptual yang dibahas:

\[
R'_A=R_A+K\cdot M\cdot(S_A-E_A)
\]

Namun, formula tersebut belum merupakan formula final.

Hal yang masih perlu dikaji:

- Dasar literatur penggunaan MOV.
- Hubungan margin kemenangan dengan selisih rating.
- Risiko bias terhadap atlet yang diunggulkan.
- Perbedaan format pertandingan.
- Skala faktor pengali.
- Pengaruh terhadap stabilitas rating.
- Metode pembandingan terhadap Elo standar.

Nilai normalisasi margin tidak otomatis langsung menjadi faktor pengali Elo. Bentuk penyesuaiannya harus ditentukan berdasarkan literatur dan rancangan evaluasi.

---

# BAGIAN XIII — PERBANDINGAN ALTERNATIF METODE PENELITIAN

Selama diskusi, beberapa alternatif telah dievaluasi.

| Alternatif | Fokus | Risiko utama | Posisi terbaru |
|---|---|---|---|
| Elo standar | Pemeringkatan kompetitif | Kekhawatiran kesederhanaan metode | Metode dasar |
| Elo + sensitivitas rating awal dan K | Analisis perilaku pemeringkatan | Tidak otomatis menunjukkan parameter optimal | Kandidat utama |
| Elo + Margin of Victory | Penyesuaian berdasarkan skor akhir | Validitas margin dan bias pembaruan | Prioritas kajian |
| Provisional K | Responsivitas atlet baru | Dasar parameter dan perubahan total rating | Alternatif pendukung |
| Fuzzy K-Dinamis tiga variabel | Penyesuaian K multikriteria | Tumpang tindih variabel dan risiko pengujian | Perlu revisi |
| Fuzzy K-Dinamis dua variabel | Riwayat dan margin kemenangan | Dasar aturan serta keterbatasan data | Alternatif |
| Glicko | Rating dan ketidakpastian | Parameter serta periode rating | Prioritas kajian |
| Glicko-2 | Rating, RD, volatilitas | Kompleksitas dan keterbatasan observasi | Prioritas kajian |
| Fuzzy Initial Rating | Estimasi rating awal | Klasifikasi tegas sudah digunakan komunitas | Cadangan |
| Genetic Algorithm | Optimasi parameter rating | Kekurangan dataset historis | Tidak diprioritaskan |
| SPK SAW/TOPSIS/WP | Pemeringkatan multikriteria | Representasi kekuatan lawan dan dasar bobot | Tidak diprioritaskan |
| Fuzzy Matchmaking | Rekomendasi lawan | Tidak langsung menjawab tujuan utama produk | Pengembangan lanjutan |

## 13.1 Empat kelompok metode yang diprioritaskan untuk kajian literatur

### A. Elo standar dan analisis sensitivitas

Fokus:

- Rating awal.
- Faktor K.
- Stabilitas peringkat.
- Respons terhadap kemenangan tak terduga.
- Pengaruh struktur pertandingan.

### B. Elo dengan Margin of Victory

Fokus:

- Pemanfaatan skor resmi pertandingan.
- Perbedaan kemenangan telak dan tipis.
- Penyesuaian Bo5 dan Bo7.
- Perbandingan perilaku terhadap Elo standar.

### C. Adaptive K-Factor dan Fuzzy Sugeno K-Dinamis

Fokus:

- K berdasarkan kedalaman riwayat.
- K berdasarkan margin kemenangan.
- Kemungkinan penggunaan durasi tidak aktif.
- Dasar penentuan aturan dan parameter.

Rancangan sederhana yang sempat dibahas menggunakan dua masukan dengan sembilan kombinasi aturan:

| Riwayat pertandingan | Margin tipis | Margin sedang | Margin telak |
|---|---|---|---|
| Sedikit | K relatif tinggi | K tinggi | K sangat tinggi |
| Sedang | K sedang | K relatif tinggi | K tinggi |
| Banyak | K rendah | K sedang | K relatif tinggi |

Tabel tersebut hanya ilustrasi konseptual, bukan aturan yang telah divalidasi.

### D. Glicko dan Glicko-2

Fokus:

- Rating kemampuan kompetitif.
- Rating Deviation sebagai representasi ketidakpastian.
- Volatilitas pada Glicko-2.
- Penanganan atlet baru.
- Penanganan periode tidak aktif.

Kompleksitas internal Glicko tidak otomatis menjawab kebutuhan beberapa sumber informasi independen yang mungkin diharapkan pembimbing. Kesesuaiannya tetap perlu dikaji.

---

# BAGIAN XIV — RANCANGAN SISTEM TERBARU

## 14.1 Alur operasional utama

```mermaid
flowchart TD
    A[Registrasi Atlet] --> B[Verifikasi Identitas dan Prestasi]
    B --> C[Penentuan Kategori Awal]
    C --> D[Inisialisasi Rating]
    D --> E[Profil Atlet]

    E --> F[Kesepakatan Supermatch]
    F --> G[Penentuan Tangan dan Kelas]
    G --> H[Penimbangan dan Verifikasi]
    H --> I[Pelaksanaan Supermatch]

    I --> J[Pencatatan Skor Resmi]
    J --> K[Pengesahan Wasit]
    K --> L[Perhitungan Metode Rating]

    L --> M[Pembaruan Leaderboard]
    L --> N[Riwayat Rating]
    L --> O[Rekor Menang dan Kalah]

    M --> E
```

Metode pada blok perhitungan rating belum ditetapkan secara final.

## 14.2 Fitur inti akademik

| Modul | Fitur |
|---|---|
| Manajemen atlet | Registrasi, profil, kategori, dan informasi prestasi |
| Manajemen pengguna | Hak akses atlet, pengurus, dan wasit |
| Supermatch | Pencatatan pertandingan, format, tangan, dan kelas |
| Pengesahan hasil | Validasi hasil oleh wasit |
| Mesin rating | Perhitungan rating berdasarkan metode terpilih |
| Leaderboard | Peringkat berdasarkan kelas berat dan tangan |
| Riwayat pertandingan | Pemenang, skor, lawan, dan waktu pertandingan |
| Riwayat rating | Rating sebelum dan setelah pertandingan |
| Integritas data | Pencegahan duplikasi dan mekanisme koreksi |

## 14.3 Aturan bisnis sistem

| ID | Usulan aturan |
|---|---|
| R01 | Hanya wasit terdaftar yang berhak mengesahkan pertandingan untuk rating |
| R02 | Sparring tidak memengaruhi rating |
| R03 | Satu supermatch hanya menghasilkan satu pembaruan rating |
| R04 | Rating tangan kanan dan kiri dipisahkan |
| R05 | Rating kelas berat dipisahkan |
| R06 | Prestasi diverifikasi sebelum digunakan sebagai dasar kategori awal |
| R07 | Status Pemula/Semi-Pro/Pro tidak membatasi posisi peringkat |
| R08 | Skor dikunci ketika target kemenangan pertama kali tercapai |
| R09 | Ronde tambahan tidak memengaruhi rating |
| R10 | Hasil yang belum disahkan tidak memperbarui rating |
| R11 | Koreksi pertandingan lama memicu penghitungan ulang rating yang terdampak |
| R12 | Kebijakan status atlet tanpa riwayat pertandingan perlu ditetapkan |

Aturan bisnis tersebut tidak boleh disamakan dengan aturan inferensi fuzzy ketika menjelaskan kontribusi metode kepada pembimbing.

## 14.4 Openweight dan Catchweight

Gagasan awal:

- Laga lintas kelas dapat menggunakan kategori Openweight.
- Catchweight merupakan pertandingan berdasarkan batas berat khusus yang disepakati.
- Hasil pertandingan Catchweight tidak seharusnya langsung memengaruhi rating kelas asal tanpa aturan yang jelas.

Belum diputuskan apakah Catchweight akan:

- Hanya disimpan sebagai riwayat.
- Memperbarui rating Openweight.
- Memiliki rating tersendiri.
- Menjadi pertandingan non-rating.

Membuat terlalu banyak kelompok rating berisiko semakin memecah data pertandingan yang terbatas.

## 14.5 Visi produk dan portofolio

Perubahan arah metode tidak menghilangkan visi pengembangan website.

Fitur yang tetap dapat dikembangkan:

- Landing page sinematik.
- Profil atlet profesional.
- Fight card.
- Head-to-head.
- Statistik pertandingan.
- Grafik perkembangan rating.
- Riwayat perubahan peringkat.
- Upcoming matches.
- Integrasi identitas komunitas.
- Dukungan multi-chapter.
- Animasi GSAP dan scrollytelling.
- Inspirasi visual BYON, UFC, dan ONE Championship.

Fitur tersebut tidak seluruhnya harus masuk ruang lingkup akademik skripsi.

---

# BAGIAN XV — STRATEGI PENGUMPULAN DATA

## 15.1 Dataset profil atlet

Data yang dapat dipertimbangkan:

- ID atlet.
- Identitas yang diperlukan.
- Domisili atau komunitas.
- Kelas berat.
- Tangan yang dipertandingkan.
- Prestasi yang terverifikasi.
- Kategori kompetitif awal.
- Rating awal.
- Status riwayat pertandingan.

Data pribadi harus dikelola sesuai persetujuan dan kebutuhan penelitian. Data penelitian yang dipublikasikan perlu dianonimkan bila diperlukan.

## 15.2 Dataset supermatch prospektif

| Atribut | Kebutuhan |
|---|---|
| ID pertandingan | Wajib |
| Tanggal dan urutan pertandingan | Wajib |
| ID atlet A dan B | Wajib |
| Tangan pertandingan | Wajib |
| Kategori berat | Wajib |
| Format pertandingan | Wajib |
| Skor resmi akhir | Wajib untuk MOV |
| Pemenang | Wajib |
| Wasit | Wajib |
| Status pengesahan | Wajib |
| Status koreksi | Jika diperlukan |

## 15.3 Pencatatan sebelum website selesai

Pencatatan prospektif dapat diusulkan menggunakan formulir atau spreadsheet sebelum aplikasi selesai, apabila diizinkan oleh pengurus, pembimbing, dan prosedur penelitian kampus.

Tujuannya adalah agar pertandingan yang terjadi selama pengembangan aplikasi tidak kehilangan dokumentasi.

Namun, pengakuan pertandingan tersebut sebagai data rating resmi perlu diselaraskan dengan persyaratan wasit terdaftar dan prosedur pengesahan yang disepakati.

## 15.4 Prinsip mitigasi risiko data

Penelitian harus mempunyai rancangan yang tetap dapat dijalankan apabila:

- Jumlah pertandingan tidak mencapai proyeksi.
- Sebagian atlet hanya bertanding sekali.
- Salah satu kelas berat kekurangan peserta.
- Jadwal acara tidak rutin.
- Tidak tersedia data prediktif yang cukup.

Data sintetis boleh digunakan untuk memeriksa perilaku matematis dan implementasi, tetapi tidak boleh diperlakukan sebagai bukti efektivitas empiris pada ISPF.

---

# BAGIAN XVI — RANCANGAN PENGUJIAN SEMENTARA

Pengujian perlu dibedakan berdasarkan tujuan yang ingin dibuktikan.

| Jenis pengujian | Tujuan |
|---|---|
| Verifikasi hitung manual | Memastikan hasil implementasi sesuai rumus |
| Pengujian skenario | Memastikan perilaku sesuai rancangan |
| Sensitivitas parameter | Mengukur pengaruh rating awal dan K |
| Perbandingan Elo dan Elo-MOV | Menganalisis perbedaan pembaruan rating |
| Pengujian format pertandingan | Memeriksa perlakuan Bo5 dan Bo7 |
| Pengujian koreksi data | Memastikan konsistensi rating setelah perubahan hasil |
| Black-box testing | Memastikan fungsi aplikasi berjalan |
| UAT atau usability testing | Menilai kemampuan pengguna menggunakan sistem |
| Validasi independen | Menilai kesesuaian hasil dengan acuan eksternal jika tersedia |
| Evaluasi prediktif kronologis | Menguji kemampuan estimasi hasil pertandingan mendatang jika data memadai |

Apabila evaluasi prediktif digunakan, prediksi harus dihitung sebelum hasil pertandingan digunakan untuk memperbarui rating.

Kandidat metrik yang dapat dikaji:

- Akurasi prediksi.
- Brier Score.
- Log Loss.
- Korelasi peringkat apabila terdapat peringkat pembanding independen.
- Perubahan posisi peringkat.
- Besarnya perubahan rating.
- Jumlah pertandingan hingga perubahan urutan tertentu.

Tidak semua pengujian tersebut wajib dilakukan sekaligus.

Hal terpenting adalah membedakan:

- Ketepatan implementasi.
- Sensitivitas algoritma.
- Validitas pemeringkatan.
- Akurasi prediksi.
- Kemudahan penggunaan website.

Kelima hal tersebut merupakan tujuan evaluasi yang berbeda.

---

# BAGIAN XVII — KANDIDAT JUDUL PENELITIAN TERBARU

## Alternatif 1 — Elo Margin of Victory

> **Implementasi Elo Rating System dengan Penyesuaian Margin Kemenangan pada Sistem Pemeringkatan Atlet Panco Berbasis Web**

## Alternatif 2 — Elo dengan analisis sensitivitas

> **Implementasi dan Analisis Sensitivitas Parameter Elo Rating System pada Pemeringkatan Atlet Panco Berbasis Web**

## Alternatif 3 — Rating awal dan faktor K

> **Analisis Pengaruh Rating Awal dan Faktor K terhadap Pemeringkatan Atlet Panco Menggunakan Elo Rating System Berbasis Web**

## Alternatif 4 — Fuzzy K-Dinamis

> **Penerapan Fuzzy Sugeno untuk Penentuan K-Factor Dinamis pada Elo Rating System dalam Pemeringkatan Atlet Panco Berbasis Web**

## Alternatif 5 — Glicko

> **Implementasi Metode Glicko Rating System untuk Pemeringkatan Atlet Panco Berdasarkan Hasil Supermatch Berbasis Web**

## Alternatif 6 — Glicko-2

> **Implementasi Metode Glicko-2 pada Sistem Pemeringkatan Atlet Panco Berdasarkan Hasil Supermatch Berbasis Web**

Seluruh judul dapat dilengkapi dengan:

> *(Studi Kasus: Komunitas ISPF Surabaya–Sidoarjo)*

Pencantuman objek penelitian pada judul perlu dikonsultasikan kepada pembimbing.

**Belum ada judul yang diputuskan atau disetujui secara akademik.**

---

# BAGIAN XVIII — STATUS KEPUTUSAN SETELAH SELURUH DISKUSI

## 18.1 Terkonfirmasi sebagai preferensi dan arah produk mahasiswa

- Produk utama adalah website leaderboard panco.
- Pemeringkatan lebih diprioritaskan daripada matchmaking.
- Leaderboard digabung antara Pemula, Semi-Pro, dan Pro.
- Pemisahan berdasarkan kelas berat dan tangan.
- Prestasi sebelumnya ingin tetap dihargai.
- Selisih rating awal diinginkan tidak terlalu besar.
- Atlet pemula dapat melampaui atlet pro berdasarkan hasil pertandingan.
- Kemenangan telak diinginkan memiliki pengaruh lebih besar daripada kemenangan tipis.
- Ronde tambahan setelah pemenang ditentukan diusulkan tidak memengaruhi rating.
- Keputusan algoritma tidak boleh menambah kompleksitas tanpa tujuan yang relevan.

Status ini tidak sama dengan persetujuan akademik maupun keputusan resmi komunitas.

## 18.2 DRAF metodologi

- Penggunaan Elo standar sebagai metode dasar pembanding.
- Penggunaan MOV.
- Analisis sensitivitas parameter.
- Provisional K.
- Fuzzy K-Dinamis.
- Penggunaan Glicko atau Glicko-2.
- Rating awal 1000/1050/1100.
- Kebijakan Openweight dan Catchweight.
- Mekanisme normalisasi margin.
- Rancangan pengujian dan metrik evaluasi.

## 18.3 Belum terverifikasi

- Jumlah atlet aktif sesungguhnya.
- Frekuensi supermatch aktual selama satu tahun.
- Jumlah pertandingan prospektif selama masa penelitian.
- Ketersediaan pertandingan berulang per atlet dan kategori.
- Kesediaan wasit mencatat hasil pertandingan.
- Kesediaan pengurus bekerja sama.
- Batas resmi klasifikasi prestasi turnamen.
- Persetujuan komunitas terhadap rating awal.
- Penerimaan komunitas terhadap margin kemenangan.
- Kecukupan rancangan pengujian menurut pembimbing.
- Metode yang akhirnya akan disetujui.

## 18.4 Tidak diprioritaskan saat ini

- Fuzzy Matchmaking.
- Optimasi parameter menggunakan Genetic Algorithm.
- Promosi dan degradasi divisi.
- Leaderboard terpisah berdasarkan Pemula/Semi-Pro/Pro.
- Pengukuran kekuatan fisik menggunakan alat khusus.
- Perluasan objek utama ke banyak chapter.
- Optimasi pemasangan seluruh peserta acara.

Tidak diprioritaskan bukan berarti seluruh alternatif tersebut sudah ditolak secara permanen.

---

# BAGIAN XIX — ROADMAP PENELITIAN JALUR B SETELAH DISKUSI

Tidak diperlukan penambahan tahap B0 karena sebagian besar fondasi perencanaan sudah tersedia di repositori.

Diusulkan penggunaan kode JB-01 sampai JB-11 agar tidak bertabrakan dengan kode celah penelitian Bab I seperti B1.1 dan B1.2.

| Tahap | Fokus pekerjaan terbaru |
|---|---|
| **JB-01** | Verifikasi dan telaah literatur metode pemeringkatan olahraga |
| **JB-02** | Audit PK01–PK13 dan penyusunan matriks research gap |
| **JB-03** | Evaluasi alternatif metodologi dan kelayakan pengujian |
| **JB-04** | Penyusunan instrumen pra-riset |
| **JB-05** | Persiapan dan pelaksanaan bimbingan kedua |
| **JB-06** | Pra-riset lapangan, verifikasi data, serta perizinan |
| **JB-07** | Finalisasi judul, metode, tujuan, dan ruang lingkup |
| **JB-08** | Penyusunan Bab I |
| **JB-09** | Penyusunan Bab II |
| **JB-10** | Penyusunan Bab III |
| **JB-11** | Persiapan seminar proposal |

Beberapa tahap pra-riset dan persiapan bimbingan dapat berjalan paralel dengan kajian literatur.

---

# BAGIAN XX — PRIORITAS JB-01: KAJIAN LITERATUR TERARAH

## 20.1 Kelompok literatur prioritas

| Prioritas | Kelompok literatur | Pertanyaan yang ingin dijawab |
|---|---|---|
| 1 | Elo pada armwrestling | Bagaimana penelitian panco terdahulu menggunakan Elo? |
| 2 | Elo pada olahraga individual | Bagaimana algoritma diterapkan pada kompetisi satu lawan satu? |
| 3 | Margin of Victory Elo | Bagaimana skor kemenangan memengaruhi pembaruan rating? |
| 4 | Elo pada olahraga berbasis set/ronde | Bagaimana menangani perbedaan format pertandingan? |
| 5 | Initial rating dan K-Factor | Bagaimana menentukan parameter yang dapat dipertanggungjawabkan? |
| 6 | Adaptive K-Factor | Bagaimana menyesuaikan respons rating? |
| 7 | Fuzzy Adaptive Elo | Apakah fuzzy memberikan manfaat tambahan yang relevan? |
| 8 | Glicko dan Glicko-2 | Bagaimana menangani ketidakpastian rating? |
| 9 | Sparse competition data | Bagaimana menangani riwayat pertandingan yang terbatas? |
| 10 | Evaluasi sistem pemeringkatan | Bagaimana menguji validitas dan akurasi sesuai tujuan penelitian? |

## 20.2 Kandidat literatur yang sudah tercatat sebelumnya

Berdasarkan jurnal proyek `memory/jurnal/2026-12-23.md`, pencarian sebelumnya telah menghasilkan beberapa kandidat awal, termasuk:

- Grinev dkk. (2023).
- Grinyov dkk. (2020).
- Elo (1978).
- Glickman (1999).
- Angelini dkk. (2021).
- Ebtekar dan Liu (2021).
- Delalleau dkk. (2012).
- Setiawan dkk. (2022).
- Takagi–Sugeno (1985).
- Contoh penerapan Fuzzy Sugeno pada SPK di jurnal Indonesia.

Seluruh kandidat tersebut masih membutuhkan verifikasi metadata dan telaah teks penuh. Daftar tersebut belum boleh dianggap sebagai referensi akademik yang sudah tervalidasi.

Dua kandidat penelitian Elo pada armwrestling menjadi prioritas khusus karena kedekatan langsung dengan objek penelitian.

## 20.3 Luaran yang diharapkan

Matriks literatur sebaiknya memuat:

- ID referensi.
- Judul.
- Penulis.
- Tahun publikasi.
- Penerbit atau jurnal.
- DOI atau URL resmi.
- Metode.
- Objek penelitian.
- Karakteristik dataset.
- Penggunaan rating awal.
- Penggunaan faktor K.
- Penanganan margin kemenangan.
- Metode evaluasi.
- Hasil.
- Keterbatasan.
- Relevansi terhadap penelitian ISPF.
- Status verifikasi metadata.
- Status telaah teks penuh.

Tujuan kajian literatur bukan sekadar memperoleh banyak jurnal, tetapi menemukan dasar ilmiah untuk memilih metode yang relevan dan realistis.

---

# BAGIAN XXI — PERTANYAAN PRIORITAS UNTUK BIMBINGAN KEDUA

Berdasarkan hasil seluruh diskusi, pertanyaan berikut perlu dibawa kepada pembimbing setelah memperoleh dukungan literatur yang cukup.

1. Apakah penelitian dapat difokuskan sepenuhnya pada sistem pemeringkatan atlet tanpa fitur rekomendasi lawan?
2. Apakah kekhawatiran terhadap Elo standar dapat dijawab melalui analisis sensitivitas rating awal dan faktor K?
3. Apakah penggunaan margin kemenangan sebagai informasi tambahan pada Elo cukup relevan untuk diteliti?
4. Apakah Glicko atau Glicko-2 dapat menjadi alternatif yang memenuhi kedalaman metode?
5. Apakah pembimbing menghendaki metode berbasis aturan secara khusus atau pengujian metode yang lebih mendalam?
6. Bagaimana bentuk evaluasi validitas dan akurasi yang diharapkan untuk penelitian sistem pemeringkatan?
7. Apakah pengujian menggunakan kombinasi data simulasi terkontrol dan data pertandingan nyata dapat diterima?
8. Bagaimana memenuhi ketentuan pembagian data latih dan data uji pada metode rating yang tidak memerlukan pelatihan konvensional?
9. Apakah pengumpulan data prospektif dapat dimulai sebelum implementasi aplikasi selesai setelah memenuhi perizinan?
10. Apakah fokus objek penelitian pada komunitas gabungan ISPF Surabaya–Sidoarjo sudah memadai?

---

# BAGIAN XXII — KESIMPULAN AKHIR DISKUSI

Setelah keseluruhan diskusi, terdapat perubahan arah yang cukup signifikan dibandingkan dengan konsep penelitian sebelum Sesi 1.

| Sebelum diskusi | Setelah diskusi |
|---|---|
| Fuzzy Sugeno Matchmaking menjadi kandidat metode utama | Metode pemeringkatan kembali menjadi fokus |
| Elo menjadi fitur pendukung | Elo kembali menjadi kandidat metode inti dan baseline |
| Masalah lintas chapter menjadi penekanan utama | Pencatatan dan pemeringkatan menjadi masalah utama |
| Pengalaman, berat badan, dan Elo menjadi masukan rekomendasi | Hasil kompetitif dan skor resmi menjadi fokus kajian |
| Rating awal 1000/1200/1300 | Selisih lebih kecil menjadi kandidat eksperimen |
| Validasi rekomendasi pakar | Evaluasi perilaku dan validitas sistem pemeringkatan |
| Top-N rekomendasi | Leaderboard dan transparansi rating |
| Fuzzy dipertimbangkan untuk memenuhi kompleksitas metode | Metode dipilih berdasarkan relevansi masalah dan bukti ilmiah |

**Rekomendasi sementara adalah mempertahankan fokus pada sistem pemeringkatan atlet panco berbasis web, dengan prioritas kajian terhadap Elo Rating System, penyesuaian Margin of Victory, sensitivitas parameter, Adaptive K-Factor, serta Glicko/Glicko-2.**

Elo dengan penyesuaian margin kemenangan menjadi salah satu kandidat eksplorasi paling menarik karena:

- Berhubungan langsung dengan tujuan leaderboard.
- Memanfaatkan skor pertandingan yang dapat dicatat wasit.
- Dapat membedakan informasi kemenangan telak dan tipis.
- Tidak membutuhkan pengukuran atribut fisik tambahan.
- Berpotensi memberikan kedalaman metode tanpa menambahkan fitur yang tidak berkaitan dengan masalah utama.

Namun, pemilihan final tetap bergantung pada:

1. Hasil verifikasi literatur.
2. Ketersediaan data lapangan.
3. Kelayakan rancangan pengujian.
4. Kebutuhan dan penerimaan komunitas.
5. Persetujuan dosen pembimbing.

**Prinsip utama yang diperoleh dari seluruh diskusi adalah mempertahankan masalah dan produk yang benar-benar ingin diselesaikan, kemudian memilih metode yang paling relevan, terukur, sederhana secara proporsional, dan dapat dipertanggungjawabkan secara akademik.**

---

**Status akhir laporan:**

- Diskusi eksploratif Sesi 1–5: selesai.
- Klarifikasi masukan bimbingan pertama: selesai berdasarkan ingatan mahasiswa.
- Eksplorasi alternatif leaderboard: selesai untuk tahap awal.
- Simulasi matematis awal: selesai dan telah diperiksa ulang.
- Kajian literatur formal: belum dilaksanakan dalam diskusi ini.
- Validasi lapangan: belum dilaksanakan secara formal.
- Judul dan metode final: belum ditentukan.
- Prioritas berikutnya: **JB-01 — verifikasi dan telaah literatur terarah.**
- Perubahan repositori: **tidak ada; laporan disampaikan dalam bentuk chat saja.**