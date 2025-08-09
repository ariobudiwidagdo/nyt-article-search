# NYT Article Search

Aplikasi Single Page Application (SPA) untuk mencari dan menampilkan informasi artikel dari kantor berita The New York Times. Pengguna dapat melakukan pencarian berdasarkan kata kunci, dan aplikasi akan menampilkan hasil pencarian yang berisi informasi judul artikel, penulis, dan tanggal rilis. Artikel di hasil pencarian dapat diklik untuk membuka tab baru di browser menuju halaman detail artikel di situs The New York Times.

## Fitur

- Pencarian artikel berdasarkan kata kunci
- Tampilan hasil pencarian dengan informasi judul, penulis, dan tanggal
- Pagination untuk navigasi hasil pencarian
- Responsive design untuk berbagai ukuran layar
- UI yang bersih dan modern dengan Material UI

## Teknologi yang Digunakan

- React (dengan Vite sebagai build tool)
- Material UI untuk komponen UI
- Axios untuk HTTP requests
- The New York Times Article Search API

## Cara Menjalankan Aplikasi

### Prasyarat

- Node.js (versi 14 atau lebih baru)
- NPM atau Yarn
- API Key dari [The New York Times Developer Portal](https://developer.nytimes.com/)

### Langkah-langkah

1. Clone repository ini

```bash
git clone <repository-url>
cd nyt-article-search
```

2. Install dependensi

```bash
npm install
# atau
yarn install
```

3. Konfigurasi API Key

Buat file `.env` di root proyek dan tambahkan API Key yang Anda dapatkan dari [The New York Times Developer Portal](https://developer.nytimes.com/).

```
VITE_NYT_API_KEY=YOUR_API_KEY_HERE
```

Ganti `YOUR_API_KEY_HERE` dengan API Key Anda. File `.env` sudah dikonfigurasi untuk tidak masuk ke dalam Git repository melalui `.gitignore`.

4. Jalankan aplikasi dalam mode development

```bash
npm run dev
# atau
yarn dev
```

5. Buka browser dan akses `http://localhost:5173`

## Build untuk Production

Untuk membuat versi production dari aplikasi, jalankan:

```bash
npm run build
# atau
yarn build
```

Hasil build akan tersedia di folder `dist`.

## Deployment

Aplikasi ini dapat di-deploy ke berbagai platform hosting seperti Vercel, Netlify, atau GitHub Pages.

### Deployment ke Vercel

1. Buat akun di [Vercel](https://vercel.com/) jika belum memilikinya
2. Install Vercel CLI (opsional)

```bash
npm install -g vercel
```

3. Login ke Vercel melalui CLI (opsional)

```bash
vercel login
```

4. Deploy aplikasi dengan salah satu cara berikut:

#### Menggunakan Vercel CLI

```bash
vercel
```

#### Menggunakan Dashboard Vercel

1. Push kode ke repository Git (GitHub, GitLab, atau Bitbucket)
2. Dari dashboard Vercel, klik "New Project"
3. Import repository Git Anda
4. Konfigurasi project:
   - Framework Preset: Vite
   - Build Command: `npm run build` atau `yarn build`
   - Output Directory: `dist`
   - Environment Variables: Tambahkan `VITE_NYT_API_KEY` dengan nilai API key Anda
5. Klik "Deploy"

### Contoh Deployment ke Netlify

1. Buat akun di [Netlify](https://www.netlify.com/)
2. Dari dashboard Netlify, klik "New site from Git"
3. Pilih repository Git Anda
4. Atur build command: `npm run build` atau `yarn build`
5. Atur publish directory: `dist`
6. Tambahkan variabel lingkungan `VITE_NYT_API_KEY` dengan nilai API key Anda
7. Klik "Deploy site"

## Struktur Proyek

```
/
├── public/            # Aset statis
├── src/
│   ├── assets/        # Gambar dan aset lainnya
│   ├── components/    # Komponen React
│   ├── hooks/         # Custom React hooks
│   ├── services/      # Layanan API
│   ├── theme/         # Konfigurasi tema Material UI
│   ├── utils/         # Fungsi utilitas
│   ├── App.jsx        # Komponen utama
│   ├── App.css        # Gaya global
│   ├── index.css      # Gaya global
│   └── main.jsx       # Entry point
├── .env               # Variabel lingkungan (tidak masuk ke Git)
├── .gitignore         # File yang diabaikan oleh Git
├── index.html         # Template HTML
├── package.json       # Dependensi dan skrip
├── vercel.json        # Konfigurasi deployment Vercel
└── vite.config.js     # Konfigurasi Vite
```
