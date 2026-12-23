export type LearningStyle = 'visual' | 'auditori' | 'kinestetik'

export type Question = {
  id: string
  text: string
  weight: number
  options: {
    text: string
    style: LearningStyle
    score: number
  }[]
}

const option = (text: string, style: LearningStyle) => ({ text, style, score: 1 })

export const questions: Question[] = [
  {
    id: 'q1',
    text: 'Saat menerima materi baru, saya paling mudah memahami jika...',
    weight: 13,
    options: [
      option('Ada diagram atau catatan berwarna', 'visual'),
      option('Ada penjelasan lisan atau diskusi', 'auditori'),
      option('Saya langsung mencoba atau mempraktikkannya', 'kinestetik'),
    ],
  },
  {
    id: 'q2',
    text: 'Ketika mengingat arahan untuk mengerjakan tugas, saya cenderung...',
    weight: 13,
    options: [
      option('Mengingat bentuk tulisan atau papan yang dilihat', 'visual'),
      option('Mengulang arahan dalam pikiran atau mengatakannya', 'auditori'),
      option('Mengikuti langkah sambil mengerjakan', 'kinestetik'),
    ],
  },
  {
    id: 'q3',
    text: 'Cara yang paling nyaman bagi saya saat belajar sendiri adalah...',
    weight: 13,
    options: [
      option('Membaca ringkasan dan memakai mind map', 'visual'),
      option('Mendengarkan rekaman atau menjelaskan pada teman', 'auditori'),
      option('Mencoba soal dan melakukan aktivitas', 'kinestetik'),
    ],
  },
  {
    id: 'q4',
    text: 'Di perpustakaan atau kelas, gangguan paling besar bagi saya adalah...',
    weight: 12,
    options: [
      option('Susunan visual yang berantakan', 'visual'),
      option('Suara atau percakapan yang mengganggu', 'auditori'),
      option('Harus duduk terlalu lama tanpa bergerak', 'kinestetik'),
    ],
  },
  {
    id: 'q5',
    text: 'Saat membaca buku, saya paling sering...',
    weight: 12,
    options: [
      option('Memperhatikan gambar, heading, dan layout', 'visual'),
      option('Membaca ulang kalimat dengan suara pelan', 'auditori'),
      option('Menandai sambil berjalan atau membuat catatan gerak', 'kinestetik'),
    ],
  },
  {
    id: 'q6',
    text: 'Saat perlu menjelaskan ide, saya lebih suka...',
    weight: 12,
    options: [
      option('Menunjukkan poster, slide, atau ilustrasi', 'visual'),
      option('Menceritakannya langsung atau berdiskusi', 'auditori'),
      option('Mendemonstrasikan atau membuat contoh nyata', 'kinestetik'),
    ],
  },
  {
    id: 'q7',
    text: 'Saya paling mudah mengingat tempat atau lokasi dengan...',
    weight: 12,
    options: [
      option('Membayangkan peta atau landmark', 'visual'),
      option('Mengingat petunjuk lisan yang disampaikan', 'auditori'),
      option('Mengunjungi tempat itu dan mengikuti rutenya', 'kinestetik'),
    ],
  },
  {
    id: 'q8',
    text: 'Saat belajar untuk ujian, saya biasanya memilih...',
    weight: 13,
    options: [
      option('Flashcard, highlight, dan tabel', 'visual'),
      option('Merekam/mendengar ulang atau belajar berkelompok', 'auditori'),
      option('Latihan, simulasi, dan mengubah teori jadi aksi', 'kinestetik'),
    ],
  },
]

export const tips: Record<LearningStyle, string[]> = {
  visual: [
    'Ubah materi menjadi mind map atau diagram alur. Mulai dari ide utama di tengah, lalu buat cabang untuk konsep pendukung dan hubungkan dengan panah supaya relasi antarbagian mudah dilihat.',
    'Gunakan warna secara konsisten untuk fungsi tertentu, misalnya kuning untuk konsep utama, biru untuk definisi, dan hijau untuk contoh. Hindari terlalu banyak warna agar catatan tetap mudah dipindai.',
    'Buat tabel ringkas berisi istilah, arti, contoh, dan rumus. Tambahkan diagram, grafik, ikon, atau highlight pada bagian yang perlu diingat untuk membantu proses review.',
    'Saat meninjau kembali catatan, tutup sebagian tulisan lalu coba gambarkan ulang atau sebutkan poin utama berdasarkan visual yang sudah dibuat.',
  ],
  auditori: [
    'Ubah catatan menjadi penjelasan lisan 1–3 menit. Rekam saat menjelaskan materi dengan bahasa sendiri, dengarkan kembali, lalu catat bagian yang masih sulit diingat atau dijelaskan.',
    'Gunakan teknik belajar bersama: ajukan pertanyaan, diskusikan jawaban, dan minta teman memberi umpan balik. Bergantian menjelaskan satu topik membantu menemukan celah pemahaman.',
    'Bacakan poin penting dengan irama atau nada yang berbeda, lalu buat singkatan, rima singkat, atau mnemonic yang mudah diingat. Hindari menghafal hanya dengan mengulang tanpa memahami makna.',
    'Setelah belajar, tutup catatan dan jelaskan kembali materi seolah sedang mengajar orang lain. Jika terhenti, buka catatan singkat, pelajari bagian tersebut, lalu coba jelaskan lagi.',
  ],
  kinestetik: [
    'Belajarlah melalui aksi: kerjakan soal, buat simulasi, demonstrasikan proses, atau ubah teori menjadi studi kasus. Prioritaskan “coba–periksa–perbaiki” daripada sekadar membaca.',
    'Gunakan kartu langkah atau papan tugas untuk memindahkan satu aktivitas dari mulai, dikerjakan, hingga selesai. Setelah praktik, tuliskan langkah yang berhasil, kesalahan, dan perbaikan.',
    'Buat contoh nyata yang berkaitan dengan kehidupan atau bidangmu. Misalnya jelaskan konsep melalui proyek kecil, eksperimen sederhana, role-play, atau model fisik yang bisa disentuh dan diubah.',
    'Jika perlu duduk lama, gunakan interval singkat: belajar aktif 25 menit, lalu bergerak 5 menit atau ubah posisi sambil mengulang satu poin utama. Pastikan jeda tetap mendukung tujuan belajar.',
  ],
}
