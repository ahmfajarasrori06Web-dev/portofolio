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

## Deploy

Build dengan `npm run build`, lalu upload folder `dist` ke Vercel, Netlify,
Cloudflare Pages, atau hosting statis lainnya. Untuk Vercel, import repository ini
dan biarkan framework deteksi Vite (build: `npm run build`, output: `dist`).
