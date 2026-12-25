# Portofolio — Ahmad Fajar Asrori

Website portofolio responsif dengan **React** dan **Vite**, mendukung mode gelap
(semua tampilan dirancang dark), animasi halus saat scroll, dan navigasi mobile.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Build produksi:

```bash
npm run build
npm run preview
```

Output build ada di folder `dist`.

## Mengubah konten

Semua teks, skill, proyek, dan tautan ada di **`src/data/portfolio.js`**:

- `profile` — nama, role, email, lokasi. Email dipakai otomatis di tombol kontak
  (`mailto:`).
- `socials` — URL GitHub dan LinkedIn. Ganti `username` dengan akun asli Anda.
- `skillGroups` — kategori dan daftar teknologi.
- `projects` — judul, kategori, deskripsi, teknologi, dan link repositori.
  Link proyek saat ini masih `"#"`; ganti dengan URL repo/tautan asli.

Judul dan deskripsi halaman juga ada di `index.html`.

## Catatan

Data proyek dan email masih contoh/placeholder karena belum ada info tambahan dari
Anda. Silakan sesuaikan sebelum publikasi.

## Deploy ke GitHub Pages

Repository ini sudah siap di-deploy ke GitHub Pages lewat GitHub Actions.

1. Buka **Settings → Pages → Build and deployment → Source** dan pilih
   **GitHub Actions**.
2. Push ke branch `main`. Workflow `.github/workflows/deploy.yml` akan membangun
   dan men-deploy situs ke:
   `https://ahmfajarasrori06Web-dev.github.io/portofolio/`
3. Base path sudah disetel di `vite.config.js` (`/portofolio/`).

Catatan: kalau push dilakukan sebelum Pages diaktifkan, workflow akan gagal di
langkah pertama. Setelah mengaktifkan GitHub Actions sebagai sumber Pages, buka
tab **Actions → Deploy to GitHub Pages → Re-run all jobs**.

Kalau memakai custom domain, ubah `base` pada `vite.config.js` dan konfigurasi
domain di Settings → Pages.

Sebagai alternatif, build dengan `npm run build` dan upload folder `dist` ke
hosting statis lain (Vercel, Netlify, Cloudflare Pages) dengan build command
`npm run build` dan output directory `dist`.
