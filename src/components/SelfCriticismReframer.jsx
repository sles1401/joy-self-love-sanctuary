import { useState } from 'react';
import { RefreshCcw, Trash2, Feather, Sparkles } from 'lucide-react';

const REFRAME_PATTERNS = [
  {
    trigger: ['gagal', 'bodoh', 'ceroboh', 'tidak becus', 'payah', 'salah'],
    angles: {
      friend:
        'Kalau sahabatku mengalami kesalahan yang sama, aku akan bilang: "Wajar kamu salah, itu tidak menghapus semua usaha baikmu sebelumnya." Aku berhak atas kelembutan yang sama.',
      facts:
        'Faktanya, ada satu hal yang belum berjalan sesuai rencana kali ini—bukan berarti seluruh diriku gagal.',
      capacity:
        'Aku sedang belajar dan bekerja dengan kapasitas yang kupunya hari ini. Kesalahan ini bisa diperbaiki pelan-pelan.',
    },
  },
  {
    trigger: ['malas', 'lambat', 'tertinggal', 'kalah', 'prokrastinasi'],
    angles: {
      friend:
        'Kalau teman dekatku sedang kewalahan dan bergerak lebih pelan, aku tidak akan mencapnya malas—aku tahu dia sedang butuh jeda.',
      facts:
        'Faktanya, energiku hari ini sedang terbatas. Memperlambat langkah adalah sinyal tubuh, bukan cacat karakter.',
      capacity:
        'Aku memilih menyelesaikan satu hal kecil yang paling realistis hari ini tanpa menyiksa diri.',
    },
  },
  {
    trigger: ['egois', 'jahat', 'mengecewakan', 'tidak enak', 'menolak'],
    angles: {
      friend:
        'Menjaga batas dan berkata "tidak" saat kapasitas penuh bukan sikap egois—aku justru menghargai kejujuran dalam hubungan.',
      facts:
        'Faktanya, aku tidak bisa memenuhi semua ekspektasi orang lain sekaligus, dan itu batas manusiawi yang normal.',
      capacity:
        'Dengan menjaga energiku sekarang, aku bisa hadir jauh lebih tulus di kesempatan berikutnya.',
    },
  },
  {
    trigger: ['sempurna', 'kurang', 'jelek', 'tidak pantas', 'berantakan'],
    angles: {
      friend:
        'Kamu tidak harus sempurna untuk layak dihargai. Versi yang "cukup baik" hari ini sudah sangat berarti.',
      facts:
        'Faktanya, standar kesempurnaan itu sering kali bergerak terus dan tidak realistis untuk dicapai setiap hari.',
      capacity:
        'Aku mengizinkan diriku menyelesaikan ini dengan standar manusiawi sesuai tenagaku hari ini.',
    },
  },
];

const DEFAULT_ANGLES = {
  friend:
    'Jika sahabatku mengatakan hal sekeras ini tentang dirinya sendiri, aku pasti akan memeluknya dan mengingatkan bahwa dia sudah berusaha sebaik mungkin.',
  facts:
    'Memang terasa berat saat ini, dan wajar jika aku kecewa. Namun perasaan berat ini adalah reaksi sementara, bukan fakta mutlak tentang nilai diriku.',
  capacity:
    'Hari ini aku hanya perlu melangkah sesuai kapasitas nyataku sekarang—tidak harus menyelesaikan semuanya sekaligus.',
};

const ANGLE_LABELS = [
  { id: 'friend', label: 'Perspektif Sahabat' },
  { id: 'facts', label: 'Fakta vs Asumsi' },
  { id: 'capacity', label: 'Kapasitas Hari Ini' },
];

export default function SelfCriticismReframer({ reframes, setReframes }) {
  const [harshThought, setHarshThought] = useState('');
  const [kinderTruth, setKinderTruth] = useState('');
  const [selectedAngle, setSelectedAngle] = useState('friend');

  const generateDraft = (angleId = selectedAngle) => {
    const lower = harshThought.toLowerCase();
    const matched = REFRAME_PATTERNS.find((r) =>
      r.trigger.some((word) => lower.includes(word))
    );
    const pool = matched ? matched.angles : DEFAULT_ANGLES;
    setSelectedAngle(angleId);
    setKinderTruth(pool[angleId]);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!harshThought.trim() || !kinderTruth.trim()) return;
    setReframes([
      {
        id: Date.now().toString(),
        harsh: harshThought.trim(),
        kind: kinderTruth.trim(),
        createdAt: new Date().toISOString(),
      },
      ...reframes,
    ]);
    setHarshThought('');
    setKinderTruth('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
          Self-Criticism Reframer
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
          Saat suara di kepala terdengar terlalu kejam, kita tidak perlu
          menyangkal kenyataan—cukup menyusun ulang kalimatnya agar lebih jujur,
          adil, dan bersahabat.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
      >
        <div>
          <label
            style={{
              display: 'block',
              fontWeight: 600,
              marginBottom: '8px',
              fontSize: '0.94rem',
            }}
          >
            1. Kalimat kritik diri yang muncul hari ini:
          </label>
          <textarea
            className="textarea privacy-sensitive"
            rows={3}
            placeholder='Contoh: "Aku payah banget, kerjaan segini aja nggak selesai tepat waktu."'
            value={harshThought}
            onChange={(e) => setHarshThought(e.target.value)}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {ANGLE_LABELS.map((a) => (
              <button
                key={a.id}
                type="button"
                className={`pill ${selectedAngle === a.id ? 'active' : ''}`}
                onClick={() => generateDraft(a.id)}
                disabled={!harshThought.trim()}
              >
                <Sparkles size={13} />
                {a.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => generateDraft(selectedAngle)}
            disabled={!harshThought.trim()}
          >
            Susun Perspektif
          </button>
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontWeight: 600,
              marginBottom: '8px',
              fontSize: '0.94rem',
            }}
          >
            2. Sudut pandang yang lebih jujur &amp; bersahabat:
          </label>
          <textarea
            className="textarea privacy-sensitive"
            rows={3}
            placeholder="Tulis ulang dengan nada yang lebih adil dan manusiawi..."
            value={kinderTruth}
            onChange={(e) => setKinderTruth(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ alignSelf: 'flex-end' }}
          disabled={!harshThought.trim() || !kinderTruth.trim()}
        >
          <RefreshCcw size={15} />
          Simpan Catatan Reframing
        </button>
      </form>

      <div className="card">
        <h3 style={{ fontSize: '1.15rem', marginBottom: '14px' }}>
          Riwayat Reframing ({reframes.length})
        </h3>
        {reframes.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Belum ada catatan reframing tersimpan.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {reframes.map((item) => (
              <div
                key={item.id}
                className="card-soft"
                style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {new Date(item.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <button
                    className="btn-ghost"
                    onClick={() =>
                      setReframes(reframes.filter((r) => r.id !== item.id))
                    }
                    aria-label="Hapus reframing"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <p
                  className="privacy-sensitive"
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'line-through',
                  }}
                >
                  {item.harsh}
                </p>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <Feather
                    size={16}
                    color="var(--accent-sage)"
                    style={{ flexShrink: 0, marginTop: '3px' }}
                  />
                  <p
                    className="privacy-sensitive"
                    style={{ fontSize: '0.96rem', fontWeight: 500 }}
                  >
                    {item.kind}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
