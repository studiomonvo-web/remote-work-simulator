REMOTE WORK SIM — simulator kerja remote
==================================================

Struktur
--------
index.html          Auto language (EN/ID dari browser/hash)
en/index.html       Paksa English
id/index.html       Paksa Bahasa Indonesia
functions/api/[[path]].js   Cloudflare Pages Function (/api/*)
schema.sql          Skema D1 (sessions, events)
wrangler.toml       Binding D1 (SIM_DB) + KV (SIM_KV)

Peran: Support Specialist, Virtual Assistant, Backend Support Engineer,
Backend Engineer, Customer Success Specialist. Katalog menambahkan 100 skenario
unik di 20 industri dengan kondisi, bukti, tujuan, risiko, tiga cabang keputusan,
konsekuensi, tekanan waktu, dan skor per pilihan. Filter berdasarkan peran,
industri, atau kata kunci, lalu mulai skenario langsung dari antrean. Tiap peran punya antrean tiket
live, Slack, KB, catatan serah terima, papan kelas, dan review mingguan 5 hari.

ALUR KERJA (yang dipelajari murid)
----------------------------------
1. Buka tiket dari antrean. Baca Slack channel dan artikel KB.
2. Cek diagnosa / log / jalankan perintah (atau tulis + jalankan kode untuk
   peran Backend Engineer sampai test lulus).
3. Tulis balasan asli. Sistem mengecek: salam, detail spesifik, langkah
   berikutnya/ETA, dan panjang minimal 40 karakter.
4. Pilih tindakan yang benar (A/B/C).
5. Klik Kirim. Baru setelah itu tiket dinilai dan SLA berhenti.
6. Tulis handoff note sebelum ganti hari. Jangan diam saat blocker.

Semua langkah wajib berurutan — murid tidak bisa menebak jawaban tanpa
mengerjakannya. Jam simulasi berjalan 4x lebih cepat dan bisa diubah.

BACKEND (Cloudflare Pages + Workers/D1/KV)
------------------------------------------
Frontend memanggil /api/* lewat Pages Function yang sama origin-nya.
Kalau /api tidak tersedia (buka file:// atau belum ada binding), aplikasi
otomatis jalan lokal pakai localStorage — jadi tidak rusak saat development.

Endpoint:
  GET    /api/health              cek D1 + KV
  POST   /api/session             buat sesi -> kode 6 karakter
  GET    /api/session/:code       muat progres
  PUT    /api/session/:code       simpan progres (version / optimistic lock)
  POST   /api/session/:code/event catat event (solve, miss, handoff, day, ...)
  GET    /api/session/:code/events
  GET    /api/leaderboard         papan peringkat kelas
  GET    /api/sessions            ringkasan semua sesi untuk pelatih

D1 menyimpan state + event. KV dipakai untuk rate limit ringan dan presence
(terakhir aktif). Kode sesi bisa dipakai lintas device: klik Copy di header,
lalu di device lain masukkan kode di kolom code dan klik Join.

DEPLOY (sekali)
---------------
1. npm install -g wrangler  (atau: npx wrangler ...)
2. npx wrangler login
3. npx wrangler d1 create remote-work-sim
   -> salin database_id ke wrangler.toml (SIM_DB)
4. npx wrangler kv namespace create SIM_KV
   -> salin id ke wrangler.toml (SIM_KV)
5. npx wrangler d1 execute remote-work-sim --file=schema.sql --remote
6. Validasi/build lokal: `npm run build`.
7. Deploy Pages (bukan Workers):
   - Dashboard Cloudflare > Pages > Connect to Git > pilih repo ini.
     Build command: `npm run build`, output directory: `.` (repository root).
     Root berisi `index.html`, `en/index.html`, `id/index.html`, dan `scenarios.js`;
     Functions di `functions/` tetap terdeteksi otomatis.
   - Atau CLI: `npm run deploy:pages` (atau `npx wrangler pages deploy . --project-name remote-work-sim`).
   - Jangan gunakan `npx wrangler deploy`; perintah itu untuk Workers, bukan Pages.
8. Di Pages > Settings > Functions, pastikan binding SIM_DB dan SIM_KV
   terpasang (atau sudah terbaca dari wrangler.toml).
8. Cek https://<project>.pages.dev/api/health -> {"ok":true,...}

Catatan: kode sesi bersifat rahasia seperti kata sandi — siapa pun yang
punya kode bisa melanjutkan progres. Lembar "Papan kelas" sengaja hanya
menampilkan kode, peran, skor, dan waktu, bukan catatan pribadi.
