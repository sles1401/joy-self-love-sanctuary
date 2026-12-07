export const INITIAL_GAME_STATS = {
  honesty: 50,
  calm: 50,
  selfWorth: 50,
  playfulness: 50,
  energy: 55,
};

export const SCENARIOS = [
  {
    id: 's1',
    title: 'Layar Laptop & Kepala yang Penuh',
    situation:
      'Jam menunjukkan pukul 19.30. Pekerjaan utamamu sudah selesai, tapi masih ada dua tugas opsional yang bisa dikerjakan besok. Bahumu terasa kaku dan matamu mulai perih, namun muncul bisikan: "Kalau berhenti sekarang, nanti dikira malas."',
    choices: [
      {
        label: 'Mengakui lelah, menutup laptop, lalu mandi air hangat dan makan malam dengan tenang.',
        effects: { honesty: +12, calm: +14, selfWorth: +10, playfulness: +6, energy: +15 },
        narrative:
          'Saat kamu menutup laptop tanpa drama, ada rasa lega yang langsung turun ke bahumu. Kamu sadar bahwa mengakui batas diri tidak membuatmu malas—justru membuatmu menjaga kualitas hidupmu sendiri.',
      },
      {
        label: 'Memaksa lanjut 2 jam lagi sambil menahan kesal dan minum kopi tambahan.',
        effects: { honesty: -10, calm: -12, selfWorth: -6, playfulness: -8, energy: -18 },
        narrative:
          'Tugas memang tersentuh sedikit, tapi hasilnya kurang fokus dan hatimu terasa makin berat. Rasa lelah yang diabaikan sering berubah menjadi kekesalan pada diri sendiri.',
      },
      {
        label: 'Menulis catatan singkat 3 menit untuk besok agar pikiran tenang, lalu benar-benar istirahat.',
        effects: { honesty: +10, calm: +15, selfWorth: +12, playfulness: +4, energy: +12 },
        narrative:
          'Dengan memindahkan rencana ke kertas, kepalamu tidak lagi harus terus-terusan mengingatnya. Kamu memberi dirimu izin untuk pulang ke diri sendiri malam ini.',
      },
    ],
  },
  {
    id: 's2',
    title: 'Jebakan Perbandingan di Media Sosial',
    situation:
      'Sambil bersantai, kamu membuka media sosial dan melihat rekan sebaya memamerkan pencapaian besar. Tiba-tiba dadamu terasa sesak dan kamu mulai merasa tertinggal.',
    choices: [
      {
        label: 'Jujur pada diri sendiri: "Aku iri dan sedikit cemas, dan itu manusiawi." Lalu meletakkan ponsel.',
        effects: { honesty: +15, calm: +10, selfWorth: +12, playfulness: +4, energy: +8 },
        narrative:
          'Mengakui rasa iri tanpa menghakimi diri membuat emosi itu kehilangan cengkeramannya. Kamu kembali berpijak pada ritme dan jalur hidupmu sendiri.',
      },
      {
        label: 'Terus scroll sambil membandingkan kekurangan dirimu dengan highlight hidup orang lain.',
        effects: { honesty: -6, calm: -15, selfWorth: -14, playfulness: -10, energy: -12 },
        narrative:
          'Semakin lama kamu membandingkan di balik layar, semakin kecil perasaanmu terhadap diri sendiri—padahal kamu hanya membandingkan prosesmu dengan cuplikan terbaik orang lain.',
      },
      {
        label: 'Mengucapkan selamat dalam hati, mute sejenak jika perlu, dan melakukan satu hal kecil yang kamu nikmati.',
        effects: { honesty: +10, calm: +12, selfWorth: +14, playfulness: +12, energy: +10 },
        narrative:
          'Menjaga batas konsumsi digital adalah bentuk kepedulian diri yang cerdas. Kamu memilih kembali ke momen nyata yang terasa hangat.',
      },
    ],
  },
  {
    id: 's3',
    title: 'Rasa Bersalah di Akhir Pekan',
    situation:
      'Hari Minggu pagi. Tidak ada jadwal mendesak. Namun saat kamu duduk santai minum teh, muncul rasa bersalah karena tidak sedang "upgrade skill" atau melakukan hal produktif.',
    choices: [
      {
        label: 'Mengingatkan diri bahwa istirahat tanpa target adalah hak, lalu menikmati pagi dengan santai.',
        effects: { honesty: +10, calm: +16, selfWorth: +14, playfulness: +14, energy: +14 },
        narrative:
          'Teh terasa lebih nikmat saat diminum tanpa rasa bersalah. Kamu mulai merasakan bahwa hidup bukan cuma soal mengejar daftar centang.',
      },
      {
        label: 'Membuka kursus online dengan terpaksa, lalu malah bengong dan merasa gagal.',
        effects: { honesty: -8, calm: -10, selfWorth: -8, playfulness: -12, energy: -10 },
        narrative:
          'Belajar saat energi kosong justru membuatmu merasa tidak mampu. Padahal yang kamu butuhkan hanyalah jeda yang jujur.',
      },
      {
        label: 'Melakukan aktivitas bermain tanpa tujuan hasil—menggambar asal, jalan santai, atau dengar musik.',
        effects: { honesty: +8, calm: +12, selfWorth: +10, playfulness: +18, energy: +12 },
        narrative:
          'Playfulness menghidupkan kembali rasa senang yang sering hilang saat kita terlalu serius. Kamu tersenyum tanpa alasan yang rumit.',
      },
    ],
  },
  {
    id: 's4',
    title: 'Permintaan Tambahan di Saat Kapasitas Penuh',
    situation:
      'Seorang teman atau kolega meminta bantuan mendadak sore ini. Sebenarnya kamu sangat kelelahan dan punya rencana sederhana untuk dirimu sendiri, tapi kamu takut dianggap tidak peduli.',
    choices: [
      {
        label: 'Berkata jujur dengan sopan: "Hari ini kapasitas energiku sudah penuh, aku bisa bantu besok atau di waktu lain."',
        effects: { honesty: +16, calm: +10, selfWorth: +16, playfulness: +5, energy: +12 },
        narrative:
          'Ternyata berkata tidak dengan hangat tidak merusak hubungan. Justru kamu merasa dihargai oleh dirimu sendiri karena berani melindungi energimu.',
      },
      {
        label: 'Langsung mengiyakan sambil menggerutu dalam hati sepanjang sore.',
        effects: { honesty: -14, calm: -12, selfWorth: -10, playfulness: -6, energy: -16 },
        narrative:
          'Kamu terlihat membantu dari luar, tapi di dalam muncul rasa kesal karena kembali mengorbankan kebutuhanmu sendiri.',
      },
    ],
  },
  {
    id: 's5',
    title: 'Kesalahan Kecil yang Memicu Kritik Keras',
    situation:
      'Kamu melakukan kesalahan kecil dalam pekerjaan atau rencana hari ini. Suara kritikus di kepalamu langsung berkata: "Kamu selalu ceroboh, kenapa sih nggak pernah becus?"',
    choices: [
      {
        label: 'Menyadari suara itu terlalu kejam, lalu berbicara pada diri sendiri seperti ke sahabat baik.',
        effects: { honesty: +12, calm: +14, selfWorth: +16, playfulness: +8, energy: +8 },
        narrative:
          'Kesalahan itu tetap kamu perbaiki, tapi tanpa melukai harga dirimu sendiri. Masalah terasa jauh lebih ringan dan mudah diselesaikan.',
      },
      {
        label: 'Membiarkan suara kritik itu terus menghakimi dirimu sepanjang hari.',
        effects: { honesty: -6, calm: -14, selfWorth: -16, playfulness: -10, energy: -12 },
        narrative:
          'Menghukum diri sendiri tidak membuat kesalahan lebih cepat selesai—justru menguras tenaga yang kamu perlukan untuk bangkit.',
      },
    ],
  },
];
