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
import { UI_TEXT } from '../i18n/translations';

export default function InsightsOverview({
  lang = 'id',
  honestyEntries,
  microJoys,
  savedArticles,
  articleNotes = {},
  reframes,
  comparisonHistory = [],
  customFlipCards = [],
  restStats = { sessions: 0, totalMinutes: 0 },
  gameState,
  onNavigate,
  onImportBackup,
  onResetAllData,
}) {
  const t = (UI_TEXT[lang] || UI_TEXT.id).insights;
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
      customFlipCards,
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
    setBackupFeedback(t.exportOk);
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
      setBackupFeedback(t.importOk);
    } catch {
      setBackupFeedback(t.importErr);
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
          {t.badge}
        </div>
        <h2 style={{ fontSize: '1.85rem', marginBottom: '10px', lineHeight: 1.3 }}>
          {t.heroTitle}
        </h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            maxWidth: '680px',
            marginBottom: '20px',
          }}
        >
          {t.heroDesc}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            className="btn btn-primary"
            onClick={() => onNavigate('honesty')}
          >
            {t.ctaHonesty}
            <ArrowRight size={16} />
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate('game')}
          >
            {t.ctaGame}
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
            {t.statHonesty}
          </span>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Sun size={20} color="var(--accent-amber)" />
          <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {microJoys.length}
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {t.statJoy}
          </span>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <BookmarkCheck size={20} color="var(--accent-sage)" />
          <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {savedArticles.length}
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {t.statArticles}
          </span>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Feather size={20} color="var(--accent-plum)" />
          <span style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {reframes.length}
          </span>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {t.statReframes}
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
            <h3 style={{ fontSize: '1.2rem' }}>{t.progressTitle}</h3>
          </div>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            {t.sessionsDone}: {completedSessions} · {t.restDone}: {restStats.sessions}x ({restStats.totalMinutes} {t.minutesShort})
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
            {t.shortcutMatcherTitle}
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t.shortcutMatcherDesc}
          </p>
        </button>

        <button
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate('rest')}
        >
          <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
            {t.shortcutRestTitle}
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t.shortcutRestDesc}
          </p>
        </button>

        <button
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate('comparison')}
        >
          <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
            {t.shortcutCompareTitle}
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t.shortcutCompareDesc} ({comparisonHistory.length}x)
          </p>
        </button>

        <button
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => onNavigate('myths')}
        >
          <h4 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>
            {t.shortcutMythsTitle}
          </h4>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {t.shortcutMythsDesc}
          </p>
        </button>
      </div>

      {/* Data & Backup Management */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Coffee size={18} color="var(--accent-sage)" />
          <h3 style={{ fontSize: '1.15rem' }}>{t.backupTitle}</h3>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {t.backupDesc}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <button className="btn btn-secondary" onClick={handleExport}>
            <Download size={15} />
            {t.exportBtn}
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} />
            {t.importBtn}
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
              {t.resetBtn}
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  onResetAllData?.();
                  setConfirmReset(false);
                  setBackupFeedback(t.resetOk);
                }}
              >
                {t.resetConfirm}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setConfirmReset(false)}
              >
                {t.cancel}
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
