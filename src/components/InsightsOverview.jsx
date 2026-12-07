import { useState, useRef } from 'react';
import {
  Heart,
  Sun,
  BookmarkCheck,
  Gamepad2,
  Feather,
  ArrowRight,
  Sparkles,
  Coffee,
  Download,
  Upload,
  Trash2,
} from 'lucide-react';

export default function InsightsOverview({
  honestyEntries,
  microJoys,
  savedArticles,
  articleNotes = {},
  reframes,
  comparisonHistory = [],
  restStats = { sessions: 0, totalMinutes: 0 },
  gameState,
  onNavigate,
  onImportBackup,
  onResetAllData,
}) {
  const [backupFeedback, setBackupFeedback] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      honestyEntries,
      savedArticles,
      articleNotes,
      microJoys,
      reframes,
      comparisonHistory,
      restStats,
      gameState,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sanctuary-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupFeedback('Cadangan JSON berhasil diunduh.');
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Invalid JSON');
      }
      onImportBackup?.(parsed);
      setBackupFeedback('Data cadangan berhasil dipulihkan.');
    } catch {
      setBackupFeedback('File cadangan tidak valid. Pastikan formatnya JSON.');
    } finally {
      e.target.value = '';
    }
  };
  const { stats, completedSessions } = gameState;

  const statItems = [
    { label: 'Honesty', value: stats.honesty, color: 'var(--accent-primary)' },
    { label: 'Calm', value: stats.calm, color: 'var(--accent-sage)' },
    { label: 'Self-Worth', value: stats.selfWorth, color: 'var(--accent-amber)' },
    { label: 'Playfulness', value: stats.playfulness, color: 'var(--accent-plum)' },
    { label: 'Energy', value: stats.energy, color: '#4d88a8' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
      {/* Warm Welcome Hero */}
      <div
        className="card"
        style={{
          background:
            'linear-gradient(135deg, var(--accent-primary-soft) 0%, var(--accent-sage-soft) 100%)',
          border: '1px solid var(--border-subtle)',
          padding: '28px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: 'var(--accent-primary)',
            marginBottom: '10px',
          }}
        >
          <Sparkles size={15} />
          Joy &amp; Self-Love Sanctuary
        </div>
        <h2 style={{ fontSize: '1.85rem', marginBottom: '10px', lineHeight: 1.3 }}>
          Merawat diri dimulai dari keberanian untuk jujur pada diri sendiri.
        </h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            maxWidth: '680px',
            marginBottom: '20px',
          }}
        >
          Tidak ada target kesempurnaan di sini. Kamu bebas mengakui rasa
          lelah, menikmati momen kecil yang melegakan, dan memilih ritme hidup
          yang terasa lebih ringan.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            className="btn btn-primary"
            onClick={() => onNavigate('honesty')}
          >
            Buka Ruang Jujur
            <ArrowRight size={16} />
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate('game')}
          >
            Mainkan Game Pilihan
          </button>
        </div>
      </div>

      {/* Summary Counters */}
      <div className="grid-4">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Heart size={20} color="var(--accent-primary)" />
          <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {honestyEntries.length}
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            Kartu Kejujuran Tersimpan
          </span>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Sun size={20} color="var(--accent-amber)" />
          <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {microJoys.length}
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            Momen Micro-Joy Tercatat
          </span>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <BookmarkCheck size={20} color="var(--accent-sage)" />
          <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {savedArticles.length}
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            Artikel di Reading List
          </span>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Feather size={20} color="var(--accent-plum)" />
          <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {reframes.length}
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            Catatan Reframing
          </span>
        </div>
      </div>

      {/* Indicator Progress */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Gamepad2 size={19} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '1.2rem' }}>
              Perkembangan Indikator Diri
            </h3>
          </div>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Sesi game selesai: {completedSessions} · Istirahat: {restStats.sessions}x ({restStats.totalMinutes} mnt)
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {statItems.map((item) => (
            <div key={item.label}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  marginBottom: '6px',
                }}
              >
                <span>{item.label}</span>
                <span>{item.value}%</span>
              </div>
              <div
                style={{
                  height: '9px',
                  borderRadius: '999px',
                  background: 'var(--bg-surface-alt)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${item.value}%`,
                    height: '100%',
                    background: item.color,
                    borderRadius: '999px',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Shortcuts */}
      <div className="grid-3">
        <button
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate('matcher')}
        >
          <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
            Bingung mau ngapain?
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Cocokkan waktu luang &amp; energimu dengan aktivitas self-love yang
            praktis.
          </p>
        </button>

        <button
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate('rest')}
        >
          <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
            Butuh jeda sebentar?
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Aktifkan Guilt-Free Rest Timer 5–15 menit tanpa target apa pun.
          </p>
        </button>

        <button
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate('comparison')}
        >
          <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
            Mulai membandingkan diri?
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Cek rantai konsekuensinya &amp; kembali ke ritmemu sendiri ({comparisonHistory.length}x tercatat).
          </p>
        </button>

        <button
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate('myths')}
        >
          <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
            Merasa self-love itu ribet?
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Balik kartu Mitos vs. Realita untuk melihat perspektif yang lebih
            membumi.
          </p>
        </button>
      </div>

      {/* Data & Backup Management */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Coffee size={18} color="var(--accent-sage)" />
          <h3 style={{ fontSize: '1.15rem' }}>Cadangan &amp; Keamanan Data Lokal</h3>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Semua catatanmu tersimpan di browser ini. Unduh cadangan secara
          berkala agar jurnalmu aman jika berpindah perangkat atau membersihkan
          cache.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <button className="btn btn-secondary" onClick={handleExport}>
            <Download size={15} />
            Ekspor Cadangan (.json)
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} />
            Impor Cadangan
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />

          {!confirmReset ? (
            <button
              className="btn btn-ghost"
              style={{ color: 'var(--accent-primary)' }}
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 size={15} />
              Reset Semua Data
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  onResetAllData?.();
                  setConfirmReset(false);
                  setBackupFeedback('Semua data lokal telah direset.');
                }}
              >
                Ya, Hapus Semua
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setConfirmReset(false)}
              >
                Batal
              </button>
            </div>
          )}
        </div>

        {backupFeedback && (
          <span style={{ fontSize: '0.86rem', color: 'var(--accent-sage)', fontWeight: 500 }}>
            {backupFeedback}
          </span>
        )}
      </div>
    </div>
  );
}
