// =========================================================================
// SEMUA HAL YANG PERLU KAMU GANTI ADA DI FILE INI.
// Ganti teks di bawah sesuai kisah kalian. Tidak perlu sentuh file lain.
// =========================================================================

const config = {
  // Nama panggilan pacarmu, akan muncul besar di halaman utama
  partnerName: "Shafira Sayang",

  // Namamu (muncul di penutup surat)
  yourName: "Me",

  // Tanggal ulang tahun pacarmu (dipakai kalau kamu mau tampilkan hitung mundur di masa depan)
  // Format: "YYYY-MM-DD"
  birthdayDate: "2026-07-25",

  // Tanggal jadian kalian, untuk menghitung "sudah berjalan bersama selama..."
  // PENTING soal jam & zona waktu: kalau cuma diisi "YYYY-MM-DD" (contoh: "2023-02-14"),
  // itu akan dianggap jam 00:00 UTC, yang di Indonesia (WIB/UTC+7) itu sebenarnya
  // sudah jam 07:00 pagi — jadi hitungan hari/jam bisa geser beberapa jam.
  //
  // Supaya akurat, tambahkan jam dan zona waktu, format: "YYYY-MM-DDTHH:mm:ss+07:00"
  //   +07:00 = WIB (Jakarta, Surabaya, dll)
  //   +08:00 = WITA (Bali, Makassar, dll)
  //   +09:00 = WIT (Papua, Maluku)
  //
  // Contoh: kalau jadian tanggal 14 Februari 2023 jam 8 malam WIB, tulis:
  // "2023-02-14T20:00:00+07:00"
  anniversaryDate: "2024-10-13T00:00:00+07:00",

  // -----------------------------------------------------------------------
  // ISI ANGKA TAHUN / HARI / JAM / MENIT SENDIRI (opsional)
  // -----------------------------------------------------------------------
  // Secara default, 4 angka itu DIHITUNG OTOMATIS dari "anniversaryDate" di atas,
  // dan terus jalan naik tiap detik seperti stopwatch.
  //
  // Kalau kamu mau angkanya diam di angka yang sudah kamu hitung sendiri
  // (contoh: 647 hari = 15.528 jam = 931.680 menit), ubah baris di bawah
  // ini jadi true, lalu isi angkanya di "manualStats".
  useManualStats: false,
  manualStats: {
    years: 1,
    days: 647,
    hours: 15528,
    minutes: 931680,
  },

  // Judul kecil di atas nama (hero section)
  heroEyebrow: "Untuk seseorang yang paling spesial",

  // Kalimat pembuka di bawah nama
  heroSubtitle:
    "Hari ini adalah harimu. Aku menyiapkan sedikit kejutan kecil, khusus untukmu.",

  // Daftar alasan kenapa kamu sayang dia — ganti sesuka hati, bisa tambah/kurangi
  reasons: [
    {
      title: "Cara kamu tertawa",
      body: "Tawa kecilmu itu selalu jadi bagian favorit dari hari-hariku, sekecil apapun candaannya.",
    },
    {
      title: "Kamu selalu ada",
      body: "Di hari baik maupun buruk, kamu selalu ada untuk dengerin dan nemenin.",
    },
    {
      title: "Caramu peduli",
      body: "Hal-hal kecil yang kamu lakuin tanpa diminta itu yang bikin aku makin sayang.",
    },
    {
      title: "Semua rencana kita",
      body: "Aku selalu excited mikirin semua hal yang belum kita coba bareng-bareng.",
    },
  ],

  // Foto-foto untuk galeri. Taruh file foto di folder public/photos/
  // lalu isi "src" dengan nama filenya, contoh: "/photos/1.jpg"
  // Kalau src dikosongkan (""), akan tampil placeholder gradient yang tetap estetik.
  photos: [
    { src: "/photos/waktu-itu.jpeg", caption: "Waktu itu..." },
    { src: "/photos/favorit.jpeg", caption: "Momen favoritku" },
    { src: "/photos/liburan.jpeg", caption: "Liburan kita" },
    { src: "/photos/random.jpeg", caption: "Random tapi berkesan" },
    { src: "/photos/senyum.jpeg", caption: "Senyum terbaikmu" },
    { src: "/photos/ingin-diulang.jpeg", caption: "Selalu ingin diulang" },
  ],

  // Judul amplop / tombol untuk membuka surat
  letterButtonLabel: "Buka surat untukmu",

  // Isi surat cinta — bisa multi-baris, pisahkan paragraf dengan array baru
  loveLetter: [
    "Selamat ulang tahun yang ke-18 sayangg.",
    "Hari ini bukan cuma hari spesial buat kamu, tapi juga buat aku karena dunia telah melahirkan seseorang yang sangat luar biasa ke hidupku.",
    "Terima kasih banyak ya sudah selalu menjadi tempatku pulang, mendengarkan segala ceritaku, dan mencintaiku dengan begitu tulus. Aku berharap di usia yang baru ini kamu selalu diberikan kesehatan, kebahagiaan yang tidak pernah putus, dan kedamaian di hati.",
    "Semoga semua doa-doa baikmu segera dikabulkan oleh Tuhan, dan semoga kita bisa terus merayakan hari spesial ini bersama-sama di tahun-tahun berikutnya.",
    "Love you sayangg.",
  ],

  // Link lagu (opsional). Taruh file mp3 di public/audio/song.mp3
  // Kalau tidak ada file, tombol musik tidak akan ditampilkan.
  musicSrc: "/audio/kasih putih.mp3",
};

export default config;
