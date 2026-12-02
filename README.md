# GuruSuite AI (v4.0.0 Production Ready)
**Portal Administrasi Guru Kelas, Generator Soal AI & CBT Siswa Kurikulum Merdeka**

GuruSuite AI adalah aplikasi web modern (*Single Page Application*) yang mengintegrasikan administrasi guru lengkap (Absensi Harian, Jurnal Mengajar KBM, Modul Ajar, Bank Soal, LMS CBT Ujian Siswa, Buku Nilai & Rapor Merdeka, Projek P5, Tabungan Siswa, dan Rekap Kas Kelas) dengan kecerdasan buatan Google Gemini.

---

## 🚀 Panduan Cepat Deployment (GitHub ➔ Vercel ➔ Supabase)

### Langkah 1: Buat Database di Supabase
1. Buka [https://supabase.com](https://supabase.com) dan buat akun/proyek baru (Gratis).
2. Setelah proyek selesai dibuat, klik menu **SQL Editor** di sidebar kiri Supabase.
3. Buka berkas `supabase_schema.sql` di proyek ini, salin seluruh kodenya, lalu tempel (*paste*) ke SQL Editor Supabase.
4. Klik tombol **Run**. Dalam 5 detik, seluruh 11 tabel relasional dan hak akses telah siap.
5. Salin **Project URL** dan **Anon Public Key** dari menu *Project Settings ➔ API*.

### Langkah 2: Unggah Kode ke GitHub
1. Inisialisasi Git di komputer Anda:
   ```bash
   git init
   git add .
   git commit -m "feat: initial production clean slate v4.0.0"
   ```
2. Buat repositori baru di akun GitHub Anda (misal: `GuruSuite-AI`).
3. Hubungkan dan push kode:
   ```bash
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/GuruSuite-AI.git
   git push -u origin main
   ```

### Langkah 3: Deploy ke Vercel (Online 1-Klik)
1. Buka [https://vercel.com](https://vercel.com) dan masuk dengan akun GitHub Anda.
2. Klik tombol **"Add New Project"** ➔ Pilih repositori `GuruSuite-AI` yang baru saja di-push.
3. Pada halaman konfigurasi, langsung klik tombol **"Deploy"** (tanpa perlu setting build command karena berupa SPA statis murni).
4. Dalam 30 detik, website sekolah Anda sudah live di internet dengan URL resmi (contoh: `https://gurusui-ai.vercel.app`).

### Langkah 4: Hubungkan Aplikasi ke Supabase
1. Buka website Vercel yang sudah live.
2. Di halaman login, lakukan registrasi Akun Guru Pertama.
3. Masuk ke menu **Koneksi Google Sheets / Supabase** di sidebar.
4. Masukkan **Project URL** dan **Anon Key** Supabase yang Anda dapatkan di Langkah 1.
5. Klik **"Simpan & Hubungkan"**. Status database akan berubah menjadi ⚡ **Cloud Terhubung & Realtime**!

---

## 🛡️ Hak Cipta & Lisensi
Dikembangkan dengan standar arsitektur sistem oleh **ZettBOT by Zettbos**.  
© 2026 GuruSuite AI. All Rights Reserved.
