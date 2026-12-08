export const FLIP_CATEGORIES = [
  { id: 'all', idLabel: 'Semua Topik', enLabel: 'All Topics' },
  { id: 'emotions', idLabel: 'Emosi & Kejujuran', enLabel: 'Emotions & Honesty' },
  { id: 'rest', idLabel: 'Istirahat & Ritme', enLabel: 'Rest & Pacing' },
  { id: 'boundaries', idLabel: 'Batasan & Relasi', enLabel: 'Boundaries & Care' },
  { id: 'standards', idLabel: 'Standar Diri', enLabel: 'Self-Standards' },
];

export const FLIP_CARDS = [
  {
    id: 'fc1',
    category: 'emotions',
    myth: 'Self-love berarti kamu harus selalu merasa bahagia, positif, dan penuh semangat.',
    reality:
      'Self-love justru paling dibutuhkan saat kamu merasa lelah, sedih, atau ragu. Mengakui perasaan tidak nyaman dengan jujur adalah bagian dari mencintai diri.',
    enMyth: 'Self-love means you must always feel happy, positive, and upbeat.',
    enReality:
      'Self-love is needed most when you feel tired, sad, or doubtful. Honestly acknowledging uncomfortable feelings is part of loving yourself.',
  },
  {
    id: 'fc2',
    category: 'standards',
    myth: 'Merawat diri harus mahal—seperti staycation, belanja, atau perawatan spa mewah.',
    reality:
      'Merawat diri yang paling berdampak sering kali gratis: tidur cukup, berkata "tidak" pada hal yang menguras energi, dan berhenti menghakimi diri sendiri.',
    enMyth: 'Self-care has to be expensive—like staycations, shopping, or luxury spa days.',
    enReality:
      'The most impactful self-care is often free: enough sleep, saying "no" to draining demands, and stopping harsh self-judgment.',
  },
  {
    id: 'fc3',
    category: 'rest',
    myth: 'Istirahat di saat masih ada pekerjaan berarti kamu malas dan tidak disiplin.',
    reality:
      'Manusia bukan mesin. Istirahat adalah bagian dari pemulihan agar kamu bisa hidup dan berkarya dengan sehat, bukan hadiah yang baru layak didapat saat kamu tumbang.',
    enMyth: 'Resting while there is still work to do means you are lazy and undisciplined.',
    enReality:
      'Humans are not machines. Rest is recovery so you can live and create sustainably—not a reward you only earn after burning out.',
  },
  {
    id: 'fc4',
    category: 'boundaries',
    myth: 'Memprioritaskan kebutuhan diri sendiri itu egois.',
    reality:
      'Menjaga kapasitas diri membuatmu hadir lebih tulus dan hangat untuk orang lain—tanpa menyimpan rasa kesal karena terus-terusan mengorbankan diri.',
    enMyth: 'Prioritizing your own needs is selfish.',
    enReality:
      'Protecting your capacity lets you show up more warmly and genuinely for others—without hidden resentment.',
  },
  {
    id: 'fc5',
    category: 'emotions',
    myth: 'Kalau kamu benar-benar mencintai dirimu, kamu tidak akan pernah merasa insecure.',
    reality:
      'Rasa ragu dan insecure bisa muncul kapan saja. Self-love bukan hilangnya rasa ragu, melainkan cara kita merangkul diri saat rasa ragu itu datang.',
    enMyth: 'If you truly love yourself, you will never feel insecure.',
    enReality:
      'Doubt and insecurity can show up anytime. Self-love is not the absence of doubt, but how gently you hold yourself when it arrives.',
  },
  {
    id: 'fc6',
    category: 'rest',
    myth: 'Self-love harus dilakukan dengan rutinitas pagi yang sempurna dan kaku.',
    reality:
      'Rutinitas merawat diri seharusnya menyesuaikan energimu hari ini, bukan menambah daftar tuntutan baru yang bikin stres jika terlewat.',
    enMyth: 'Self-love requires a rigid, picture-perfect morning routine.',
    enReality:
      'Self-care routines should adapt to your energy today—not add another perfectionist checklist that stresses you out.',
  },
  {
    id: 'fc7',
    category: 'boundaries',
    myth: 'Meminta bantuan atau mengaku kewalahan adalah tanda kelemahan.',
    reality:
      'Mengakui batas kapasitas adalah bentuk kesadaran diri yang dewasa. Manusia memang dirancang untuk saling terhubung, bukan menanggung semuanya sendirian.',
    enMyth: 'Asking for help or admitting you are overwhelmed is a sign of weakness.',
    enReality:
      'Recognizing your limits is mature self-awareness. Humans are meant to share weight, not carry everything alone.',
  },
  {
    id: 'fc8',
    category: 'standards',
    myth: 'Nilai dirimu diukur dari seberapa banyak hal yang berhasil kamu selesaikan hari ini.',
    reality:
      'Kamu berharga sebagai manusia bahkan di hari ketika kamu hanya sanggup bertahan, bernapas, dan mengerjakan hal-hal paling mendasar.',
    enMyth: 'Your worth is measured by how much you crossed off your to-do list today.',
    enReality:
      'You are worthy as a human being even on days when all you can manage is resting, breathing, and doing the bare minimum.',
  },
  {
    id: 'fc9',
    category: 'emotions',
    myth: 'Menangis atau merasa marah berarti kamu gagal menjaga ketenangan diri.',
    reality:
      'Emosi yang keluar dengan sehat adalah sinyal bahwa ada sesuatu yang penting bagimu. Merasakannya secara jujur jauh lebih sehat daripada memendamnya.',
    enMyth: 'Crying or feeling angry means you failed at staying calm.',
    enReality:
      'Healthy emotional release is a signal that something matters to you. Feeling it honestly is far healthier than bottling it up.',
  },
  {
    id: 'fc10',
    category: 'rest',
    myth: 'Kalau waktu luang tidak dipakai untuk "upgrade skill", berarti waktumu terbuang sia-sia.',
    reality:
      'Bermain, melamun, dan menikmati hal tanpa tujuan produktif justru menyegarkan kreativitas dan menjaga kesehatan mentalmu.',
    enMyth: 'If free time isn’t used to "upgrade your skills", it’s wasted time.',
    enReality:
      'Play, daydreaming, and doing things with no productive goal restore creativity and protect your mental health.',
  },
];

const REALITY_TEMPLATES = {
  id: {
    emotions: [
      'Perasaan yang muncul bukanlah musuh atau tanda kelemahan. Mengakui apa yang kamu rasakan dengan jujur justru memberimu ruang untuk bernapas lebih lega.',
      'Kamu tidak harus selalu terlihat kuat atau ceria. Merawat diri berarti menerima seluruh spektrum emosimu tanpa menghakimi.',
    ],
    rest: [
      'Ritme manusia tidak sama setiap hari. Memberi jeda saat tubuh dan pikiran lelah bukanlah kemunduran—itu cara paling bijak untuk menjaga dirimu.',
      'Istirahat adalah kebutuhan dasar, bukan hadiah yang baru boleh diambil setelah semua pekerjaan di dunia selesai.',
    ],
    boundaries: [
      'Menjaga batasan dan berkata "tidak" pada hal yang melampaui kapasitasmu adalah bentuk penghormatan pada diri sendiri dan kejujuran pada orang lain.',
      'Kamu berhak melindungi energimu. Mengurus kebutuhan sendiri bukan egois, melainkan fondasi agar kamu tetap utuh.',
    ],
    standards: [
      'Nilai dirimu tidak ditentukan oleh standar kesempurnaan dari luar. Versi yang cukup baik dan manusiawi hari ini sudah layak dihargai.',
      'Kamu tidak tertinggal—kamu hanya sedang berjalan di jalur dan waktumu sendiri.',
    ],
  },
  en: {
    emotions: [
      'Your feelings are not the enemy or a sign of weakness. Honestly acknowledging them gives your mind room to breathe.',
      'You don’t have to look strong or cheerful all the time. Self-love means welcoming your real emotions without judgment.',
    ],
    rest: [
      'Human pacing changes day by day. Pausing when you are tired is not falling behind—it is how you take care of yourself sustainably.',
      'Rest is a basic human need, not a prize you only earn after finishing every task on earth.',
    ],
    boundaries: [
      'Setting boundaries and saying "no" beyond your capacity is self-respect and honesty toward others.',
      'You are allowed to protect your energy. Tending to your own needs is not selfish—it keeps you whole.',
    ],
    standards: [
      'Your worth is not defined by external perfectionism. Being human and "good enough" today is already worthy of care.',
      'You are not behind—you are simply walking on your own lane and timeline.',
    ],
  },
};

export function detectMythCategory(text) {
  const lower = text.toLowerCase();
  if (/(istirahat|tidur|santai|malas|produktif|sibuk|rest|lazy|productive|busy)/.test(lower)) {
    return 'rest';
  }
  if (/(egois|orang lain|tolong|bantu|menolak|tidak|selfish|others|help|boundary|no)/.test(lower)) {
    return 'boundaries';
  }
  if (/(bahagia|sedih|marah|nangis|takut|insecure|happy|sad|angry|cry|fear)/.test(lower)) {
    return 'emotions';
  }
  return 'standards';
}

export function generateDynamicReality(mythText, category, lang = 'id') {
  const cat = category || detectMythCategory(mythText);
  const langPool = REALITY_TEMPLATES[lang] || REALITY_TEMPLATES.id;
  const options = langPool[cat] || langPool.standards;
  return options[mythText.length % options.length];
}
