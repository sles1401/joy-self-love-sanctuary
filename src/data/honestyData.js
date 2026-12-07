export const HONESTY_MOODS = [
  { id: 'lelah', label: 'Lelah', color: 'var(--accent-primary)' },
  { id: 'ragu', label: 'Ragu', color: 'var(--accent-amber)' },
  { id: 'overthinking', label: 'Overthinking', color: 'var(--accent-plum)' },
  { id: 'ingin-tenang', label: 'Ingin Tenang', color: 'var(--accent-sage)' },
  { id: 'butuh-kejelasan', label: 'Butuh Kejelasan', color: 'var(--accent-primary)' },
];

export const HONESTY_PROMPTS = [
  {
    id: 'p1',
    mood: 'lelah',
    question: 'Bagian mana dari hari ini yang sebenarnya paling menguras tenagamu—dan kamu belum sempat mengakuinya?',
    hint: 'Tidak perlu mencari solusi sekarang. Cukup sebutkan saja apa yang bikin capek.',
  },
  {
    id: 'p2',
    mood: 'lelah',
    question: 'Jika kamu boleh menaruh satu ekspektasi orang lain hari ini tanpa rasa bersalah, ekspektasi mana yang paling ingin kamu turunkan?',
    hint: 'Tulis sejujurnya, bahkan kalau rasanya egois.',
  },
  {
    id: 'p3',
    mood: 'lelah',
    question: 'Kapan terakhir kali kamu istirahat tanpa diam-diam menghitung apa yang seharusnya masih kamu kerjakan?',
    hint: 'Apa yang membuatmu sulit benar-benar berhenti?',
  },
  {
    id: 'p4',
    mood: 'ragu',
    question: 'Keputusan kecil atau besar apa yang sedang kamu tunda karena takut mengecewakan orang lain?',
    hint: 'Apa yang sebenarnya kamu inginkan jika tidak ada yang menilai?',
  },
  {
    id: 'p5',
    mood: 'ragu',
    question: 'Suara siapa yang paling keras terdengar di kepalamu saat kamu meragukan dirimu sendiri?',
    hint: 'Apakah itu suaramu sendiri, atau standar yang kamu pinjam dari luar?',
  },
  {
    id: 'p6',
    mood: 'overthinking',
    question: 'Pikiran apa yang terus berputar-putar di kepalamu saat ini, padahal belum tentu terjadi?',
    hint: 'Keluarkan ke layar agar kepalamu punya sedikit ruang bernapas.',
  },
  {
    id: 'p7',
    mood: 'overthinking',
    question: 'Hal apa yang sedang kamu coba kontrol mati-matian, padahal sebenarnya berada di luar kendalimu?',
    hint: 'Bagaimana rasanya jika hari ini kamu hanya mengurus bagian yang bisa kamu jangkau?',
  },
  {
    id: 'p8',
    mood: 'ingin-tenang',
    question: 'Apa satu hal sederhana yang tubuh dan pikiranmu butuhkan dalam 30 menit ke depan?',
    hint: 'Bisa sesederhana minum air hangat, diam tanpa gawai, atau meregangkan bahu.',
  },
  {
    id: 'p9',
    mood: 'ingin-tenang',
    question: 'Perasaan apa yang selama ini kamu tutupi dengan kesibukan?',
    hint: 'Kadang sibuk adalah cara paling rapi untuk menghindari rasa sepi atau cemas.',
  },
  {
    id: 'p10',
    mood: 'butuh-kejelasan',
    question: 'Kalau kamu berhenti bersikap "baik-baik saja" selama lima menit, kalimat jujur apa yang paling ingin kamu ucapkan?',
    hint: 'Mulai dengan: "Sebenarnya aku merasa..."',
  },
  {
    id: 'p11',
    mood: 'butuh-kejelasan',
    question: 'Keinginan apa yang sering kamu anggap "terlalu sepele" atau "tidak realistis", padahal diam-diam bikin kamu bahagia?',
    hint: 'Mengakui keinginan sendiri adalah langkah awal merawat diri yang autentik.',
  },
];

export const GROUNDED_VALIDATIONS = [
  'Terima kasih sudah berani menuliskannya tanpa menyensor dirimu sendiri. Kamu tidak harus langsung merasa lebih baik detik ini juga—mengakui apa yang terasa berat sudah merupakan bentuk kejujuran yang melegakan.',
  'Apa yang kamu rasakan masuk akal. Menjadi manusia memang ada capeknya, ada bingungnya, dan tidak setiap hari harus terlihat tangguh.',
  'Tulisanmu aman di sini. Merawat diri bukan berarti memaksa pikiran jadi positif terus-menerus, melainkan memberi ruang agar perasaanmu didengar dengan jujur.',
  'Kamu baru saja melakukan hal yang jarang kita izinkan untuk diri sendiri: berhenti berpura-pura kuat. Ambil napas pelan, kamu boleh istirahat sebentar dari tuntutan.',
  'Tidak apa-apa jika belum ada jawaban rapi hari ini. Terkadang kejujuran paling sederhana—sekadar mengakui "ini berat" atau "aku butuh jeda"—sudah cukup untuk membuat dada sedikit lebih lapang.',
];
