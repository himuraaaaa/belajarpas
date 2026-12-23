# BelajarPas Frontend

Frontend BelajarPas adalah aplikasi React + TypeScript untuk tes gaya belajar Visual, Auditori, dan Kinestetik. Pertanyaan dan penilaian disimpan di frontend, sehingga aplikasi dapat berjalan tanpa backend.

## Teknologi

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- shadcn/ui dan Base UI
- Inter Variable Font
- Lucide React

## Fitur

- Halaman pembuka dengan input nama dan email.
- Pengambilan pertanyaan dari API backend.
- Kuis delapan pertanyaan dengan pilihan jawaban.
- Indikator nomor pertanyaan dan progress.
- Navigasi sebelum dan lanjut.
- Submit jawaban ke backend.
- Halaman hasil dengan gaya dominan, skor, dan rekomendasi.
- State loading, validasi profil, dan error API.
- Tata letak responsif untuk desktop dan mobile.

> Backend yang tidak dipakai frontend tidak disertakan.

## Prasyarat

- Node.js 20 atau lebih baru disarankan.
- npm.

## Instalasi

```powershell
cd C:\Users\Lenovo\Downloads\BelajarPas\belajarpas
npm install
```

## Menjalankan

```powershell
npm run dev
```

Buka `http://localhost:5173`.

Untuk menjalankan di host tertentu:

```powershell
npm run dev -- --host 0.0.0.0
```

## Build dan pemeriksaan

```powershell
npm run build
npm run lint
npm run preview
```

`npm run build` menjalankan TypeScript project build dan bundle Vite ke folder `dist`.

## Alur aplikasi

1. Pertanyaan dimuat dari data lokal frontend.
2. Pengguna mengisi nama dan email.
3. Pengguna membuka kuis dan memilih satu opsi untuk setiap pertanyaan.
4. Frontend menghitung skor berdasarkan bobot pertanyaan dan pilihan.
5. Frontend menentukan gaya dominan dan menampilkan tips.

## Struktur halaman

- **Intro:** nama, email, penjelasan tes, dan tombol mulai.
- **Quiz:** pertanyaan aktif, pilihan jawaban, progress, dan navigasi.
- **Result:** gaya dominan, skor, tips, dan opsi mengulang.

## Struktur sumber

```text
src/
  App.tsx        # State dan komposisi layar intro, kuis, hasil
  App.css        # Styling aplikasi
  index.css      # Styling global dan font
  assets/        # Asset visual
  data/          # Pertanyaan, bobot, dan tips lokal
  components/    # Komponen UI/shared
  lib/           # Utilitas bersama
```

## Troubleshooting

### Tombol mulai kuis tidak aktif

Nama harus lebih dari satu karakter dan email harus lolos validasi format dasar frontend. Pertanyaan juga harus berhasil dimuat.

### Hasil tidak muncul

Pastikan semua pertanyaan telah dijawab. Tombol hasil hanya aktif setelah pilihan pertanyaan terakhir dipilih.
