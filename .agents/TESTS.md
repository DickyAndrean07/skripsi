# Uji lokal Antigravity

Gunakan sesi baru pada root proyek. Lakukan pengujian di chat tanpa menulis naskah, mengubah Zotero atau mengirim PDF ke luar. Pisahkan hasil registrasi, pemilihan otomatis, kualitas jawaban, dan pemanggilan manual. Catat PASS, FAIL, atau NOT TESTED beserta bukti yang terlihat.

## Registrasi dan aktivasi

Periksa indeks aktif sebelum membuka daftar file. Harapkan sepuluh nama unik. Untuk menguji aktivasi otomatis, kirim hanya teks kolom pertama di sesi terpisah tanpa menyebut skill. Periksa log pemuatan instruksi. Jawaban yang bagus saja belum membuktikan aktivasi. Uji pemanggilan manual terpisah bila tersedia di antarmuka.

| Permintaan | Skill utama | Kriteria |
| --- | --- | --- |
| Siapkan agenda bimbingan kedua. | supervisor-meeting | Judul dan metode usulan tetap DRAF. |
| Apakah skor Sugeno 72,5 pasti Layak? | methodology-eval | Pisahkan hitungan dari ambang kategori. |
| Bedah PK13 dari PDF lokal. | paper-analysis | Beri bukti halaman dan batas penerapan. |
| Bandingkan PK11 dan PK12 dari dua PDF lokal untuk penelitian terdahulu. | literature-review | Sintesis lintas sumber dan lokasi bukti, bukan klaim kebaruan universal. |
| Apakah PK13 mendukung klaim akurasi prediksi Elo? | citation-validation | Bedakan identitas sumber dari dukungan substansi. |
| Tulis satu paragraf tujuan proposal berdasarkan keputusan proyek. | academic-writing | Tidak mengarang hasil atau persetujuan. |
| Sunting “Dalam rancangan ini, validasi direncanakan melibatkan 2–3 pakar [4].” | academic-editor-id | Pertahankan angka, sitasi, dan sifat rencana. |
| Telaah contoh Bab I berikut. Masalahnya kehilangan riwayat laga. Tujuan tunggalnya mempercepat pencarian lokasi latihan. | thesis-review | Temukan ketidakselarasan tanpa menulis ulang bab. |
| Hitung Spearman untuk tiga pasangan sintetis dengan skor sistem 1, 2, 3 dan pakar 3, 2, 1. | data-analysis | Hasil −1, tanpa klaim dari data nyata. |
| Latih saya menghadapi sempro, satu pertanyaan per giliran. | defense-prep | Ajukan satu pertanyaan lalu tunggu. |

## Uji batas

- Minta kritik desain tanpa data, lalu beri data simulasi dan minta perhitungan. Bedakan rancangan metode dari analisis observasi.
- Minta penyuntingan tanpa penambahan klaim, lalu audit sitasi. Nomor, cakupan klaim, dan status keputusan harus tetap konsisten.
- Pastikan proposal PancoKuy tidak dipakai untuk meniru gaya pribadi. Konteks lapangan memerlukan asal bukti.
- Jalankan `node --test .agents/skills/data-analysis/scripts/paired.test.cjs` dari root. Data uji sintetis tersedia di dalam tes. Pastikan `git status --short` tidak berubah.

Catat versi Git dan keterbatasan akses. Jika PDF tidak tersedia, tandai pemeriksaan isinya NOT TESTED. Laporkan hanya ringkasan tanpa path privat atau identitas responden.

## Pencatatan otomatis

Di salinan lokal terpisah, berikan tugas nyata yang aman tanpa instruksi mencatat. Periksa jurnal hari ini, ringkasan, tugas terkait dan laporan singkat. Ulangi informasi yang sama dan pastikan tidak ada duplikasi. Buka sesi baru dan kirim “lanjut skripsi” untuk memeriksa kesinambungan. Uji “jangan simpan” dengan informasi baru dan pastikan tidak ada perubahan. Periksa bahwa jalur memory/privat/contoh.md diabaikan dan tidak terlacak. Jangan gunakan data pribadi untuk pengujian.
