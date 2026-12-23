# Rancangan migrasi CMS Media Wadul Gus'e ke InstaBox

Status: persiapan dan rancangan; aplikasi serta database produksi belum dipindahkan.
Tanggal audit: 23 Desember 2026, Asia/Jakarta.
Target yang telah dikonfirmasi pengguna: https://instabox.sh. Akun belum dibuat.

## Hasil yang dituju

Susun aplikasi menjadi modul yang mudah dirawat, pindahkan backend operasional dari Google Apps Script dan Google Sheets ke API dan PostgreSQL, lalu jalankan aplikasi pada mesin InstaBox. Pertahankan ID dan riwayat lama, relasi brief-tugas, tautan publikasi, insight, serta aturan akses tim.

## Keadaan awal yang sudah diperiksa

- Frontend produksi berada di repositori ini, berbentuk aplikasi JavaScript dengan service worker. Basis audit: commit 417dc328e7f15f41b1cb802a348b812e706d4872, versi 1.36.4.
- Konfigurasi publik masih menunjuk Core API dan Social Listening ke Google Apps Script.
- Spreadsheet operasional memiliki 31 tab, termasuk tab operasional, referensi, audit, dan arsip.
- Ada header berulang, termasuk variasi Petugas/petugas dan beberapa status_updated_at. Nilainya tidak boleh ditimpa dengan konversi sederhana ke object.
- Ada ID yang berulang pada data TUGAS dan INSIGHT_SNAPSHOT. Pengulangan snapshot belum membuktikan bahwa barisnya identik; semua observasi perlu dipertahankan.
- Repositori menyimpan patch backend, bukan seluruh sumber Core yang sedang berjalan. Arsip GS_UTAMA_MWG_v1.34.0.txt ditemukan dalam file tersimpan. Kesesuaiannya dengan deployment terbaru perlu diperiksa sebelum porting aturan backend.
- Audit persiapan membaca struktur dan ID untuk inventarisasi. Ini belum merupakan backup lengkap atau bukti restore.
- Data pribadi, nilai sel, kredensial, dan ekspor produksi tidak dimasukkan ke repositori publik ini.

## Arsitektur yang diusulkan

| Bagian | Rancangan |
| --- | --- |
| Antarmuka | Modul terpisah: Dashboard, Brief, Tugas, Kalender, Hot Issue, Rapat, Footage, Insight, Akun dan Pengaturan |
| Backend | API Node.js dengan otorisasi per peran, validasi server, transaksi dan pemeriksaan versi record |
| Database | PostgreSQL pada penyimpanan persisten mesin InstaBox; akses database melalui jaringan internal |
| Proses latar | Impor, AI, pengambilan insight dan pembuatan laporan memakai antrean pekerjaan tersimpan |
| Deployment | Kode bersumber dari GitHub; build dan uji dahulu, kemudian rilis versi yang dapat dikembalikan |
| File media | Tautan Google Drive tetap berfungsi. Pemindahan file fisik merupakan tahap terpisah |
| Backup | Backup database di luar mesin beserta uji restore; snapshot mesin menjadi pelengkap |
| Domain | Mulai dengan URL HTTPS port InstaBox; domain sendiri membutuhkan DNS, sertifikat dan reverse proxy sesuai dokumentasi vendor |

Rancangan ini belum menjadi implementasi API atau database yang siap produksi. PostgreSQL terkelola di luar mesin dapat dipertimbangkan kemudian, tetapi bukan keputusan yang sudah diambil.

## Penyusunan ulang fitur

| Area | Perilaku yang harus dipertahankan atau diperbaiki |
| --- | --- |
| Akun dan staf | Peran SUPERADMIN/ANALIS/STAF. Status aktif/resign terpisah dari ketersediaan on/siaga/off |
| Ketersediaan | on hijau, siaga kuning, off merah |
| Penugasan | Staf resign tidak tersedia untuk penugasan baru; penugasan historis tetap terlihat |
| Brief dan tugas | Simpan brief beserta relasi tugas secara transaksional; pengulangan request tidak membuat tugas ganda |
| Workflow | Status produksi dan approval disimpan terpisah; riwayat dan padanan istilah lama dipertahankan |
| Pilar | Infografis masuk Jember Stats dan tidak menjadi pilihan pilar tersendiri; nama format tetap Video/Carousel/Single Post/Live |
| Impor | Impor brief Excel dengan status dan kategori; Hot Issue dari PDF serta format yang telah didukung. Selalu ada pratinjau, validasi dan laporan per baris |
| Teks panjang | Editor teks dengan paragraf dan tautan utuh |
| CRUD | Tampilan boleh langsung merespons, tetapi indikator berhasil hanya setelah commit server; kegagalan dan konflik dapat dipulihkan |
| Insight | Semua tautan dan observasi metrik tersimpan; bukti, sumber, waktu pengambilan dan audit tetap terhubung |
| Input melalui chat | Adapter menggunakan API yang sama dengan aplikasi dan hak akses pengguna, sehingga validasi dan audit tetap berjalan |

## Pemetaan data

| Sumber | Target yang diusulkan | Aturan |
| --- | --- | --- |
| AKUN dan pengaturan staf | users, roles, staff_profiles, staff_availability | Migrasi identitas terpisah; kredensial ditangani lewat alur login/reset/undangan yang aman |
| BRIEF | briefs, brief_assignments, brief_audiences, brief_equipment | Pertahankan legacy_id dan semua tanggal; ubah array JSON menjadi relasi |
| TUGAS | tasks, task_status_events | Selidiki ID berulang; jangan pilih salah satu baris secara otomatis |
| HOT_ISSUE | hot_issues, hot_issue_followups, complaint_references | Pencatatan isu tetap berbeda dari tiket aduan resmi |
| RAPAT | meetings, meeting_participants, meeting_followups | Pertahankan notulen, keputusan dan deadline |
| FOOTAGE | footage | Pertahankan link_gdrive dan hubungan brief |
| CONTENT_LINKS | publication_links | Pertahankan URL lengkap, platform, status arsip dan ID sumber |
| INSIGHT_SNAPSHOT | insight_snapshots | Primary key internal baru; legacy_id dapat berulang. Pertahankan setiap observasi sampai terbukti duplikat identik |
| TEMPLATE_BRIEF | brief_templates | Kanonisasi pilar Infografis ke Jember Stats |
| CONTENT_PILLARS dan MASTER_PROMPTS | content_pillars, master_prompts | Pertahankan hubungan master prompt; pilar lama dinonaktifkan setelah semua referensi dipetakan |
| AI_RULES, AI_EXAMPLES, AI_FEEDBACK | ai_rules, ai_examples, ai_feedback | Migrasikan setelah isi dan versi sumber diverifikasi |
| ACTIVITY_LOG, VERSION_HISTORY dan tab arsip | audit_events, legacy_archive | Pertahankan jejak sumber; tidak digabung dengan status operasional aktif |
| SYSTEM_SETTINGS, Script Properties, integrasi | konfigurasi server dan secrets | Inventaris di jalur privat; tidak diekspor ke GitHub atau browser |

Setiap ekspor awal harus menyimpan matriks sel beserta posisi kolom, nama tab, nomor baris, waktu ekspor dan revisi sumber. Normalisasi dilakukan setelah bukti sumber tersimpan. Kolom berulang tidak boleh hilang karena last-write-wins. Penggabungan data harus mempunyai keputusan dan jejak audit.

## Tahapan pelaksanaan

1. **Bekukan inventaris dan amankan sumber.** Ambil backup lengkap lewat alur resmi, sumber Core/Social Listening terbaru, konfigurasi non-rahasia serta inventaris Script Properties. Uji pemulihan backup di salinan terpisah.
2. **Rapikan model data.** Jalankan pemeriksaan awal, susun keputusan untuk header/ID berulang, periksa relasi yatim dan buat staging yang mempertahankan semua baris sumber.
3. **Bangun versi uji.** Setelah akun tersedia, siapkan mesin InstaBox dan database uji. Awali dengan data sintetis; data operasional baru dipindahkan melalui akses privat yang sesuai.
4. **Porting bertahap.** Dahulukan login/izin, akun-staf, brief-tugas dan kalender; lanjutkan Hot Issue, rapat, footage, publikasi dan insight; terakhir AI, Social Listening, laporan dan otomasi.
5. **Rehearsal migrasi.** Impor salinan sumber, bandingkan jumlah dan isi, periksa relasi, uji seluruh alur penting lalu restore dari backup baru.
6. **Cutover terkontrol.** Kosongkan antrean offline seluruh perangkat, batasi penulisan lama pada backend, ambil ekspor final yang konsisten, impor transaksi final, verifikasi, lalu alihkan akses.
7. **Pantau dan siapkan pemulihan.** Pertahankan backup serta aplikasi lama sebagai referensi baca selama masa validasi. Penutupan layanan lama dilakukan setelah hasil baru disetujui.

Dua sistem tidak boleh menerima penulisan operasional secara bersamaan tanpa mekanisme rekonsiliasi yang sudah diuji.

## Gerbang kelulusan sebelum dipakai tim

- Semua baris sumber terhitung: berhasil dipetakan atau masuk daftar pengecualian yang dapat ditelusuri.
- Setiap pengulangan ID/header memiliki keputusan eksplisit; tidak ada baris yang dibuang diam-diam.
- Semua relasi wajib valid; referensi kosong yang sah tetap diizinkan.
- ID lama, judul, isi, tanggal, deadline, status, tugas, link dan metrik dapat dibandingkan kembali.
- Login dan seluruh izin peran diuji, termasuk larangan penugasan baru bagi staf resign.
- Membuat/mengedit brief tidak menggandakan tugas atau tautan walau request diulang.
- Konflik dua editor menghasilkan pesan yang jelas; data terbaru tidak tertimpa diam-diam.
- Impor Excel/PDF menghasilkan hasil per baris dan dapat dicoba ulang dengan aman.
- Riwayat insight tetap mempunyai sumber, waktu, bukti dan hubungan publikasi yang benar.
- Kecepatan ukur sebelum/sesudah memakai data dan jaringan yang sama. Target awal untuk disepakati: p95 request daftar dan simpan inti di bawah 1 detik pada beban tim representatif, di luar unggah/AI/layanan eksternal.
- Backup baru berhasil di-restore dan isinya cocok. Restart layanan tidak menghilangkan database.
- Terdapat health check, log, pemantauan biaya dan prosedur rollback yang sudah dicoba.

## Catatan InstaBox untuk keputusan produksi

Dokumentasi menyebut mesin Linux dengan Docker dan disk persisten. Pada paket berbayar, idle pause dapat dimatikan. Untuk produksi yang harus selalu tersedia, periksa juga maximum runtime dan restart layanan; jangan mengandalkan konfigurasi Free untuk layanan tanpa jeda.

Dokumentasi harga pada tanggal audit mencantumkan Pro USD 20/bulan dengan kredit pemakaian USD 20. CPU/memori dan sumber daya lain mengikuti pemakaian; ini bukan janji total biaya hosting tetap USD 20.

Domain sendiri membutuhkan reverse proxy dan pengelolaan DNS/sertifikat tersendiri. Gunakan URL HTTPS bawaan dahulu untuk staging. Backup PostgreSQL di luar mesin tetap diperlukan meskipun disk dan snapshot disediakan.

Tidak ada pembelian paket, pembuatan akun, provisioning mesin, perubahan domain, atau transfer data produksi yang dilakukan oleh paket persiapan ini.

## Rollback

Sebelum penulisan pertama pada sistem baru, cutover dapat dibatalkan dan backend lama dibuka kembali setelah verifikasi. Setelah sistem baru menerima perubahan, jangan hanya mengarahkan kembali ke data lama: hentikan penulisan, ekspor perubahan baru, rekonsiliasi delta dengan sumber lama atau pulihkan layanan PostgreSQL, lalu verifikasi sebelum membuka akses.

## Alat pemeriksaan awal

`migration/instabox/preflight.py` hanya membaca ekspor lokal dan mengeluarkan laporan struktur. Alat tidak mengakses jaringan, tidak mengubah database atau aplikasi, tidak membuat backup, dan tidak melakukan deduplikasi.

Format input: object JSON dengan `format: "mwg-sheets-export-v1"` dan `sheets` yang berisi setiap nama tab. Setiap tab berbentuk `{"values": [["id", ...], ["ID-1", ...]]}`; pertahankan baris header dan baris kosong agar nomor baris sumber tidak bergeser. Batasi ekspor pada modul non-kredensial dalam manifest. Ekspor AKUN, pengaturan, token dan secrets ditangani secara privat dan terpisah.

Jalankan:
```sh
python3 migration/instabox/preflight.py /private/export.json
python3 -m unittest discover -s migration/instabox/tests -v
```

Exit code 0: pemeriksaan yang tersedia lulus; bukan persetujuan migrasi produksi.
Exit code 2: perlu peninjauan data atau referensi.
Exit code 1: format input atau penggunaan tidak valid.
Laporan tidak menampilkan nilai sel, judul, nama orang, URL konten atau ID record.

## Sumber resmi

- https://instabox.sh/docs
- https://instabox.sh/docs/machines/auto-pause
- https://instabox.sh/docs/machines/storage
- https://instabox.sh/docs/account/pricing
- https://instabox.sh/docs/access/custom-domains
- https://instabox.sh/docs/integrations/neon

Kemampuan dan harga vendor diperiksa pada 23 Desember 2026. Pilihan arsitektur serta target pengujian di atas adalah usulan untuk aplikasi ini.
