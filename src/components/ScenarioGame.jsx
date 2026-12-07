import { useState } from 'react';
import { RotateCcw, ArrowRight, Sparkles, Compass } from 'lucide-react';
import { SCENARIOS, INITIAL_GAME_STATS } from '../data/scenarioGameData';

const STAT_META = [
  { key: 'honesty', label: 'Honesty', color: 'var(--accent-primary)' },
  { key: 'calm', label: 'Calm', color: 'var(--accent-sage)' },
  { key: 'selfWorth', label: 'Self-Worth', color: 'var(--accent-amber)' },
  { key: 'playfulness', label: 'Playfulness', color: 'var(--accent-plum)' },
  { key: 'energy', label: 'Energy', color: '#4d88a8' },
];

const clamp = (val) => Math.max(0, Math.min(100, val));

export default function ScenarioGame({ lang = 'id', gameState, setGameState }) {
  const isEn = lang === 'en';
  const [selectedChoice, setSelectedChoice] = useState(null);

  const { currentIndex, stats, completedSessions, history } = gameState;
  const isFinished = currentIndex >= SCENARIOS.length;
  const currentScenario = SCENARIOS[currentIndex];

  const handleChoose = (choice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);

    const nextStats = {
      honesty: clamp(stats.honesty + choice.effects.honesty),
      calm: clamp(stats.calm + choice.effects.calm),
      selfWorth: clamp(stats.selfWorth + choice.effects.selfWorth),
      playfulness: clamp(stats.playfulness + choice.effects.playfulness),
      energy: clamp(stats.energy + choice.effects.energy),
    };

    setGameState({
      ...gameState,
      stats: nextStats,
      history: [
        ...history,
        {
          scenarioTitle: currentScenario.title,
          choiceLabel: choice.label,
          effects: choice.effects,
        },
      ],
    });
  };

  const handleNext = () => {
    const nextIdx = currentIndex + 1;
    const finishedNow = nextIdx >= SCENARIOS.length;
    setSelectedChoice(null);
    setGameState({
      ...gameState,
      currentIndex: nextIdx,
      completedSessions: finishedNow
        ? completedSessions + 1
        : completedSessions,
    });
  };

  const handleRestart = () => {
    setSelectedChoice(null);
    setGameState({
      ...gameState,
      currentIndex: 0,
      stats: INITIAL_GAME_STATS,
      history: [],
    });
  };

  const getSessionSummary = () => {
    const avg =
      (stats.honesty +
        stats.calm +
        stats.selfWorth +
        stats.playfulness +
        stats.energy) /
      5;
    if (avg >= 72) {
      return 'Kamu memilih untuk jujur dan berpihak pada dirimu sendiri di sebagian besar situasi. Perhatikan betapa lebih ringannya suasana batin saat kamu berhenti memaksakan diri melampaui batas.';
    }
    if (avg >= 55) {
      return 'Ada beberapa momen di mana kamu mulai berani memilih diri sendiri, dan masih ada ruang untuk lebih lembut saat rasa bersalah muncul. Setiap pilihan jujur kecil tetap berarti.';
    }
    return 'Sepertinya kamu masih sering mendahulukan tuntutan luar dibanding kapasitasmu sendiri. Tidak apa-apa menyadarinya sekarang—kamu selalu bisa mencoba pilihan yang lebih ramah di putaran berikutnya.';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '16px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
            The Joy of Choosing Yourself
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
            {isEn
              ? 'Everyday life scenarios. See how honesty and siding with yourself affect your energy, calm, and sense of joy.'
              : 'Simulasi situasi sehari-hari. Lihat bagaimana kejujuran dan keberpihakan pada diri sendiri memengaruhi energi, ketenangan, dan rasa senangmu.'}
          </p>
        </div>
        <button className="btn btn-secondary" onClick={handleRestart}>
          <RotateCcw size={15} />
          {isEn ? 'Restart Session' : 'Mulai Ulang Sesi'}
        </button>
      </div>

      {/* Live 5 Indicators */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            {isEn ? 'Current Self Indicators' : 'Indikator Diri Saat Ini'}
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {isEn ? 'Sessions completed' : 'Sesi selesai'}: {completedSessions}
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '14px',
          }}
        >
          {STAT_META.map((s) => (
            <div key={s.key} className="card-soft" style={{ padding: '12px 14px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  marginBottom: '8px',
                }}
              >
                <span>{s.label}</span>
                <span>{stats[s.key]}%</span>
              </div>
              <div
                style={{
                  height: '7px',
                  borderRadius: '999px',
                  background: 'var(--border-subtle)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${stats[s.key]}%`,
                    height: '100%',
                    background: s.color,
                    transition: 'width 0.35s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scenario Card or Summary */}
      {!isFinished ? (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span className="pill active">
              {isEn
                ? `Scenario ${currentIndex + 1} of ${SCENARIOS.length}`
                : `Situasi ${currentIndex + 1} dari ${SCENARIOS.length}`}
            </span>
          </div>

          <h3 style={{ fontSize: '1.35rem' }}>{currentScenario.title}</h3>
          <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--text-primary)' }}>
            {currentScenario.situation}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
            {currentScenario.choices.map((choice, idx) => {
              const isChosen = selectedChoice === choice;
              return (
                <button
                  key={idx}
                  onClick={() => handleChoose(choice)}
                  disabled={Boolean(selectedChoice)}
                  className="card-soft"
                  style={{
                    textAlign: 'left',
                    padding: '16px 18px',
                    border: isChosen
                      ? '2px solid var(--accent-primary)'
                      : '1px solid var(--border-subtle)',
                    opacity: selectedChoice && !isChosen ? 0.6 : 1,
                    transition: 'all 0.2s ease',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                  }}
                >
                  {choice.label}
                </button>
              );
            })}
          </div>

          {selectedChoice && (
            <div
              className="card-soft"
              style={{
                borderLeft: '4px solid var(--accent-sage)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginTop: '6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--accent-sage)' }}>
                <Sparkles size={16} />
                {isEn ? 'Impact of Your Choice' : 'Dampak Pilihanmu'}
              </div>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.65 }}>
                {selectedChoice.narrative}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {STAT_META.map((s) => {
                  const diff = selectedChoice.effects[s.key];
                  if (!diff) return null;
                  return (
                    <span
                      key={s.key}
                      className="pill"
                      style={{
                        fontSize: '0.78rem',
                        color: diff > 0 ? 'var(--accent-sage)' : 'var(--accent-primary)',
                      }}
                    >
                      {s.label} {diff > 0 ? `+${diff}` : diff}
                    </span>
                  );
                })}
              </div>
              <button
                className="btn btn-primary"
                style={{ alignSelf: 'flex-end' }}
                onClick={handleNext}
              >
                {currentIndex + 1 === SCENARIOS.length
                  ? isEn
                    ? 'View Insight Summary'
                    : 'Lihat Ringkasan Insight'
                  : isEn
                  ? 'Next Scenario'
                  : 'Situasi Berikutnya'}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Compass size={22} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '1.4rem' }}>
              {isEn ? 'Session Insight Summary' : 'Ringkasan Insight Sesi Ini'}
            </h3>
          </div>
          <p style={{ fontSize: '1rem', lineHeight: 1.7 }}>
            {getSessionSummary()}
          </p>

          <div className="card-soft">
            <h4 style={{ fontSize: '0.95rem', marginBottom: '10px' }}>
              Jejak Pilihanmu:
            </h4>
            <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {history.map((h, i) => (
                <li key={i}>
                  <strong>{h.scenarioTitle}:</strong> {h.choiceLabel}
                </li>
              ))}
            </ul>
          </div>

          <button
            className="btn btn-primary"
            style={{ alignSelf: 'flex-start' }}
            onClick={handleRestart}
          >
            <RotateCcw size={16} />
            {isEn ? 'Play Again with Different Choices' : 'Mainkan Lagi dengan Pilihan Berbeda'}
          </button>
        </div>
      )}
    </div>
  );
}
