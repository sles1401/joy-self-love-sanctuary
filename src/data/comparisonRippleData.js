export const COMPARISON_SCENARIOS = [
  {
    id: 'progress',
    category: 'Progres & Pencapaian',
    title: 'Teman sebaya sudah promosi / mencapai target besar, sementara jalanku terasa lambat',
    comparisonText:
      'Melihat orang lain sudah melompat jauh dalam karier atau pencapaian, lalu merasa hidupku jalan di tempat.',
    indicators: {
      mentalDrain: 78,
      ownLaneClarity: 28,
      selfTrust: 34,
      joyAndEase: 26,
    },
    chain: {
      emotionAndMind:
        'Muncul rasa terburu-buru, cemas, dan suara kritis yang menganggap langkahmu selama ini tidak cukup berarti.',
      energyAndFocus:
        'Fokus pecah antara mengerjakan tugasmu saat ini dan terus memantau pencapaian orang lain—energi habis sebelum sempat bergerak.',
      hiddenTradeOff:
        'Kamu kehilangan rasa bangga atas progres kecilmu sendiri minggu ini, padahal dulu kamu pernah berjuang keras untuk sampai di titik sekarang.',
    },
    realityCheck: {
      valueAlignment:
        'Apakah pencapaian yang kamu bandingkan itu benar-benar kamu inginkan, atau hanya terlihat mengagumkan dari luar?',
      unseenContext:
        'Di permukaan hanya terlihat hasil akhirnya—bukan privilege, waktu, tekanan, atau pengorbanan yang tidak diceritakan.',
    },
    ownLaneSuggestions: [
      'Catat 1 hal kecil yang berhasil kamu selesaikan minggu ini tanpa membandingkannya dengan siapa pun.',
      'Tutup tab atau aplikasi yang memicu rasa terburu-buru, lalu seduh minuman hangat.',
      'Lakukan 10 menit langkah kecil untuk proyek atau hal yang memang penting bagimu pribadi.',
    ],
  },
  {
    id: 'pace',
    category: 'Ritme Hidup & Waktu Santai',
    title: 'Orang lain tampak produktif terus dari pagi sampai malam, sedangkan aku butuh banyak jeda',
    comparisonText:
      'Merasa bersalah karena ritme kerjaku lebih pelan dan aku butuh waktu santai agar tidak kewalahan.',
    indicators: {
      mentalDrain: 72,
      ownLaneClarity: 32,
      selfTrust: 38,
      joyAndEase: 22,
    },
    chain: {
      emotionAndMind:
        'Istirahatmu jadi terasa tidak tenang karena dibayangi rasa bersalah dan anggapan bahwa kamu kurang gigih.',
      energyAndFocus:
        'Alih-alih pulih saat jeda, pikiranmu tetap tegang sehingga saat kembali bekerja kamu malah lebih cepat lelah.',
      hiddenTradeOff:
        'Waktu santai yang seharusnya memulihkan tubuh dan membuatmu menikmati sore hari ikut terampas oleh rasa bersalah.',
    },
    realityCheck: {
      valueAlignment:
        'Apakah hidup yang penuh jadwal padat tanpa napas benar-benar definisi hidup baik menurutmu?',
      unseenContext:
        'Setiap tubuh dan sistem saraf punya kapasitas berbeda; banyak orang yang terlihat "selalu produktif" sebenarnya diam-diam mengalami burnout.',
    },
    ownLaneSuggestions: [
      'Izinkan diri mengambil jeda 10 menit di Mode Istirahat tanpa membawa rasa bersalah.',
      'Sesuaikan daftar tugas hari ini ke maksimal 2 hal yang paling realistis untuk energimu.',
      'Nikmati satu aktivitas santai tanpa melihat jam.',
    ],
  },
  {
    id: 'skill',
    category: 'Kemampuan & Bakat',
    title: 'Melihat seseorang sangat mahir di bidang yang baru atau sedang kupelajari',
    comparisonText:
      'Membandingkan hasil karyaku yang masih mentah dengan orang yang sudah bertahun-tahun berlatih.',
    indicators: {
      mentalDrain: 68,
      ownLaneClarity: 35,
      selfTrust: 30,
      joyAndEase: 28,
    },
    chain: {
      emotionAndMind:
        'Muncul rasa malu, minder, dan dorongan untuk berhenti mencoba sebelum benar-benar menikmati proses belajarnya.',
      energyAndFocus:
        'Energi yang seharusnya dipakai untuk bereksperimen habis dipakai untuk menghakimi setiap kekurangan kecil.',
      hiddenTradeOff:
        'Rasa ingin tahu dan kesenangan mencoba hal baru (playfulness) perlahan mati karena semuanya terasa seperti ujian.',
    },
    realityCheck: {
      valueAlignment:
        'Apakah kamu belajar hal ini untuk mengekspresikan diri dan berkembang, atau demi langsung terlihat setara dengan ahli?',
      unseenContext:
        'Kamu sedang membandingkan bab 1 milikmu dengan bab 20 milik orang lain, lengkap dengan ratusan jam latihan yang tidak terlihat.',
    },
    ownLaneSuggestions: [
      'Beri izin dirimu membuat versi "berantakan pertama" selama 15 menit tanpa dihakimi.',
      'Ingat kembali alasan awal yang membuatmu tertarik mencoba hal ini.',
      'Rayakan satu detail kecil yang hari ini terasa sedikit lebih mudah dibanding minggu lalu.',
    ],
  },
  {
    id: 'social',
    category: 'Momen di Media Sosial',
    title: 'Feed media sosial penuh dengan liburan, relasi ideal, dan gaya hidup yang tampak sempurna',
    comparisonText:
      'Melihat cuplikan kebahagiaan orang lain di layar, lalu merasa keseharianku terasa biasa saja dan kurang menarik.',
    indicators: {
      mentalDrain: 75,
      ownLaneClarity: 25,
      selfTrust: 40,
      joyAndEase: 20,
    },
    chain: {
      emotionAndMind:
        'Suasana hati mendadak turun, muncul rasa sepi atau hampa, padahal 10 menit sebelumnya kamu baik-baik saja.',
      energyAndFocus:
        'Perhatian tersedot ke layar; kamu terus scroll mencari validasi atau pembanding baru tanpa sadar waktu berlalu.',
      hiddenTradeOff:
        'Momen tenang di depan matamu—aroma ruangan, musik pelan, atau istirahat sore—jadi terasa tidak cukup berharga.',
    },
    realityCheck: {
      valueAlignment:
        'Apakah momen yang tampak estetik di feed itu benar-benar hal yang bikin kamu merasa hangat di kehidupan nyata?',
      unseenContext:
        'Media sosial adalah panggung kurasi terbaik—tidak ada yang memotret momen canggung, lelah, atau tagihan yang menyertainya.',
    },
    ownLaneSuggestions: [
      'Letakkan ponsel di ruangan lain selama 15 menit dan perhatikan sekelilingmu.',
      'Catat 1 momen kecil nyata hari ini ke Log Micro-Joy.',
      'Lakukan hal sederhana yang benar-benar kamu nikmati meski tidak perlu difoto.',
    ],
  },
];

export function buildCustomComparison(customText, intensity = 70, customTradeOff = '') {
  const clamped = Math.max(20, Math.min(95, intensity));
  return {
    id: `custom-${Date.now()}`,
    category: 'Perbandingan Kustom',
    title: customText.trim(),
    comparisonText: customText.trim(),
    indicators: {
      mentalDrain: clamped,
      ownLaneClarity: Math.max(15, 100 - clamped),
      selfTrust: Math.max(18, 98 - Math.round(clamped * 0.85)),
      joyAndEase: Math.max(15, 95 - clamped),
    },
    chain: {
      emotionAndMind:
        'Pikiran langsung menarik kesimpulan bahwa dirimu kurang atau tertinggal, sehingga dada terasa lebih berat dari sebelumnya.',
      energyAndFocus:
        'Sebagian energimu tersedot untuk memikirkan standar luar, mengurangi ruang fokus untuk hal yang sebenarnya bisa kamu kendalikan hari ini.',
      hiddenTradeOff:
        customTradeOff.trim() ||
        'Ketenangan batin dan kebebasan menikmati prosesmu sendiri ikut tergeser selama pikiranmu sibuk mengukur diri dengan ukuran orang lain.',
    },
    realityCheck: {
      valueAlignment:
        'Coba tanya pelan: apakah standar yang barusan kamu pakai benar-benar selaras dengan nilai hidup dan kebutuhanmu sendiri?',
      unseenContext:
        'Sering kali kita hanya melihat potongan permukaan dari hidup orang lain tanpa tahu konteks, beban, dan cerita utuh di baliknya.',
    },
    ownLaneSuggestions: [
      'Tarik napas pelan 3 kali dan sadari: "Aku sedang membandingkan diri, dan aku boleh berhenti sekarang."',
      'Pilih satu aktivitas kecil berenergi ringan yang terasa menyenangkan bagimu dalam 10 menit ke depan.',
      'Tulis satu hal jujur tentang kebutuhanmu saat ini di Ruang Jujur.',
    ],
  };
}
