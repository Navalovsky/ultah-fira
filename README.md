# Website Ulang Tahun 💌

Website ucapan ulang tahun yang dibuat dengan Next.js. Siap kamu custom lalu upload ke Vercel.

## 1. Cara menjalankan di komputer (opsional, untuk cek dulu sebelum upload)

Butuh **Node.js** versi 18 ke atas ([download di sini](https://nodejs.org)).

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 2. Cara mengganti isi (WAJIB dilakukan)

Semua yang perlu kamu ganti ada di satu file: **`lib/config.ts`**

Buka file itu dan ganti:

- `partnerName` — nama panggilan pacarmu
- `yourName` — namamu
- `birthdayDate` & `anniversaryDate` — tanggal-tanggal penting
- `heroEyebrow` & `heroSubtitle` — teks pembuka
- `reasons` — daftar alasan kamu sayang dia (boleh tambah/kurangi jumlahnya)
- `photos` — foto kalian (lihat langkah 3 di bawah)
- `loveLetter` — isi surat cinta (boleh tambah/kurangi paragraf)
- `musicSrc` — lagu latar (opsional, lihat langkah 4)

## 3. Cara menambahkan foto asli

1. Siapkan foto kalian, ukuran persegi (misal 800x800px) akan terlihat paling rapi. Kamu bisa crop persegi lewat aplikasi foto HP atau situs seperti [squarepic.co](https://squarepic.co).
2. Simpan foto-foto tersebut ke folder `public/photos/` dengan nama bebas, misalnya `1.jpg`, `2.jpg`, dst.
3. Buka `lib/config.ts`, di bagian `photos`, isi `src` dengan path-nya, contoh:

```ts
photos: [
  { src: "/photos/1.jpg", caption: "Waktu itu..." },
  { src: "/photos/2.jpg", caption: "Momen favoritku" },
  ...
],
```

Kalau `src` dibiarkan kosong (`""`), akan otomatis muncul kartu polaroid gradasi warna yang tetap estetik — jadi website tetap terlihat bagus meskipun belum sempat pasang foto asli.

## 4. Cara menambahkan musik latar (opsional)

1. Siapkan file musik format `.mp3` (pastikan kamu punya hak untuk memakainya).
2. Simpan ke `public/audio/song.mp3`.
3. Di `lib/config.ts`, isi:

```ts
musicSrc: "/audio/song.mp3",
```

Tombol musik di pojok kanan bawah akan otomatis muncul.

## 5. Upload ke Vercel (gratis)

Cara paling gampang, **tanpa perlu install apa-apa di laptop**:

1. Buat akun di [github.com](https://github.com) kalau belum punya.
2. Buat repository baru (bisa lewat tombol "Add file → Upload files" di GitHub), lalu upload seluruh isi folder project ini ke situ.
3. Buka [vercel.com](https://vercel.com), daftar/login pakai akun GitHub kamu.
4. Klik **"Add New" → "Project"**, lalu pilih repository yang tadi kamu buat.
5. Biarkan semua pengaturan default (Vercel otomatis mendeteksi ini project Next.js), lalu klik **Deploy**.
6. Tunggu 1-2 menit, website kamu akan online dengan link seperti `nama-project.vercel.app`.

Kamu bisa tinggal share link itu ke pacarmu di hari ulang tahunnya. 🎉

## Struktur project

```
app/            → halaman utama & layout
components/     → semua bagian visual (hero, galeri, surat, dll)
lib/config.ts   → SEMUA teks & data yang perlu kamu ganti
public/photos/  → taruh foto kalian di sini
public/audio/   → taruh musik latar di sini (opsional)
```

Selamat merayakan! ✨
"# Ultah-Fira" 
