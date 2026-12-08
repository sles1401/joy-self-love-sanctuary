import { useState } from 'react';
import {
  GitBranch,
  AlertCircle,
  BatteryWarning,
  Scale,
  Compass,
  ArrowLeftCircle,
  CheckCircle2,
  Trash2,
  Sparkles,
  Eye,
} from 'lucide-react';
import {
  COMPARISON_SCENARIOS,
  buildCustomComparison,
} from '../data/comparisonRippleData';

const INDICATOR_META = [
  { key: 'mentalDrain', label: 'Mental Drain', color: 'var(--accent-primary)' },
  { key: 'ownLaneClarity', label: 'Own-Lane Clarity', color: 'var(--accent-sage)' },
  { key: 'selfTrust', label: 'Self-Trust', color: 'var(--accent-amber)' },
  { key: 'joyAndEase', label: 'Joy & Ease', color: 'var(--accent-plum)' },
];

export default function ComparisonConsequence({
  lang = 'id',
  comparisonHistory,
  setComparisonHistory,
  onNavigate,
}) {
  const isEn = lang === 'en';
  const [activeScenario, setActiveScenario] = useState(COMPARISON_SCENARIOS[0]);
  const [customInput, setCustomInput] = useState('');
  const [customIntensity, setCustomIntensity] = useState(70);
  const [customTradeOff, setCustomTradeOff] = useState('');
  const [isBackInLane, setIsBackInLane] = useState(false);
  const [chosenActivity, setChosenActivity] = useState('');
  const [formError, setFormError] = useState('');

  const selectPreset = (scenario) => {
    setActiveScenario(scenario);
    setIsBackInLane(false);
    setChosenActivity('');
    setFormError('');
  };

  const handleAnalyzeCustom = (e) => {
    e.preventDefault();
    if (!customInput.trim()) {
      setFormError(
        isEn
          ? 'Please write the comparison you are feeling first.'
          : 'Tulis dulu perbandingan yang sedang kamu rasakan sebelum melihat efeknya.'
      );
      return;
    }
    setFormError('');
    const customObj = buildCustomComparison(
      customInput,
      customIntensity,
      customTradeOff
    );
    setActiveScenario(customObj);
    setIsBackInLane(false);
    setChosenActivity('');
    setCustomInput('');
    setCustomTradeOff('');
  };

  const displayIndicators = isBackInLane
    ? {
        mentalDrain: Math.max(15, activeScenario.indicators.mentalDrain - 45),
        ownLaneClarity: Math.min(95, activeScenario.indicators.ownLaneClarity + 50),
        selfTrust: Math.min(92, activeScenario.indicators.selfTrust + 42),
        joyAndEase: Math.min(90, activeScenario.indicators.joyAndEase + 48),
      }
    : activeScenario.indicators;

  const handleBackToOwnLane = () => {
    if (isBackInLane) return;
    const picked =
      chosenActivity || activeScenario.ownLaneSuggestions[0];
    setChosenActivity(picked);
    setIsBackInLane(true);

    const newRecord = {
      id: Date.now().toString(),
      category: activeScenario.category,
      title: activeScenario.title,
      tradeOff: activeScenario.chain.hiddenTradeOff,
      returnedToLane: true,
      chosenActivity: picked,
      createdAt: new Date().toISOString(),
    };
    setComparisonHistory([newRecord, ...comparisonHistory]);
  };

  const ownLaneCount = comparisonHistory.filter((h) => h.returnedToLane).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
          The Comparison Ripple
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '680px' }}>
          {isEn
            ? 'Comparing yourself often feels automatic, yet it always creates a ripple effect. See its real impact on your emotions, energy, and joy—then choose to return to your own lane.'
            : 'Membandingkan diri sering terasa otomatis, tapi selalu punya efek berantai. Lihat konsekuensi nyatanya pada emosi, energi, dan kesenanganmu—lalu pilih kembali ke jalurmu sendiri.'}
        </p>
      </div>

      {/* Scenario Selector + Custom Input */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <span
          style={{
            fontSize: '0.82rem',
            fontWeight: 600,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          {isEn
            ? '1. Choose a Daily Scenario or Write Your Own'
            : '1. Pilih Skenario Sehari-hari atau Tulis Sendiri'}
        </span>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {COMPARISON_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              className={`pill ${activeScenario.id === sc.id ? 'active' : ''}`}
              onClick={() => selectPreset(sc)}
            >
              {sc.category}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleAnalyzeCustom}
          style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '4px' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <input
              type="text"
              className="input privacy-sensitive"
              style={{
                flex: '1 1 280px',
                borderColor: formError ? 'var(--accent-primary)' : undefined,
              }}
              placeholder={
                isEn
                  ? 'Or write a comparison you are feeling right now...'
                  : 'Atau tulis perbandingan yang sedang kamu rasakan sekarang...'
              }
              value={customInput}
              onChange={(e) => {
                setCustomInput(e.target.value);
                if (formError) setFormError('');
              }}
            />
            <button
              type="submit"
              className="btn btn-secondary"
            >
              <GitBranch size={15} />
              {isEn ? 'See the Ripple Effect' : 'Lihat Efek Berantainya'}
            </button>
          </div>

          {formError && (
            <p role="alert" style={{ fontSize: '0.86rem', color: 'var(--accent-primary)', fontWeight: 500 }}>
              {formError}
            </p>
          )}

          <div
            className="card-soft"
            style={{
              padding: '12px 14px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              alignItems: 'center',
            }}
          >
            <label style={{ fontSize: '0.84rem', fontWeight: 600, minWidth: '210px' }}>
              Intensitas Beban Pikiran: {customIntensity}%
              <input
                type="range"
                min={25}
                max={95}
                value={customIntensity}
                onChange={(e) => setCustomIntensity(Number(e.target.value))}
                style={{ width: '100%', marginTop: '4px', accentColor: 'var(--accent-primary)' }}
              />
            </label>
            <input
              type="text"
              className="input privacy-sensitive"
              style={{ flex: '1 1 240px', padding: '8px 12px', fontSize: '0.88rem' }}
              placeholder="Opsional: hal baik/kesenangan apa yang terasa tergeser?"
              value={customTradeOff}
              onChange={(e) => setCustomTradeOff(e.target.value)}
            />
          </div>
        </form>
      </div>

      {/* Active Comparison + Dynamic Visual Indicators */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <span className="pill active">{activeScenario.category}</span>
          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 600,
              color: isBackInLane ? 'var(--accent-sage)' : 'var(--accent-primary)',
            }}
          >
            {isBackInLane
              ? isEn
                ? 'Status: Back in Your Own Lane'
                : 'Status: Kembali ke Ritme Sendiri'
              : isEn
              ? 'Status: Caught in Comparison'
              : 'Status: Terjebak Perbandingan'}
          </span>
        </div>

        <h3 className="privacy-sensitive" style={{ fontSize: '1.28rem', lineHeight: 1.4 }}>
          &ldquo;{activeScenario.title}&rdquo;
        </h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: '12px',
          }}
        >
          {INDICATOR_META.map((ind) => (
            <div key={ind.key} className="card-soft" style={{ padding: '12px 14px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  marginBottom: '8px',
                }}
              >
                <span>{ind.label}</span>
                <span>{displayIndicators[ind.key]}%</span>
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
                    width: `${displayIndicators[ind.key]}%`,
                    height: '100%',
                    background: ind.color,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Consequence Chain */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <GitBranch size={19} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.2rem' }}>Consequence Chain (Rantai Konsekuensi)</h3>
        </div>

        <div className="grid-3">
          <div
            className="card-soft"
            style={{ borderTop: '3px solid var(--accent-primary)', display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--accent-primary)' }}>
              <AlertCircle size={16} />
              1. Emosi &amp; Pikiran
            </div>
            <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
              {activeScenario.chain.emotionAndMind}
            </p>
          </div>

          <div
            className="card-soft"
            style={{ borderTop: '3px solid var(--accent-amber)', display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--accent-amber)' }}>
              <BatteryWarning size={16} />
              2. Energi &amp; Fokus
            </div>
            <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
              {activeScenario.chain.energyAndFocus}
            </p>
          </div>

          <div
            className="card-soft"
            style={{ borderTop: '3px solid var(--accent-plum)', display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--accent-plum)' }}>
              <Scale size={16} />
              3. Biaya Tersembunyi (Trade-Off)
            </div>
            <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
              {activeScenario.chain.hiddenTradeOff}
            </p>
          </div>
        </div>
      </div>

      {/* Reality & Context Check + Back to My Own Lane */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Eye size={19} color="var(--accent-sage)" />
          <h3 style={{ fontSize: '1.2rem' }}>Reality &amp; Context Check</h3>
        </div>

        <div className="grid-2">
          <div className="card-soft">
            <h4 style={{ fontSize: '0.92rem', marginBottom: '6px', color: 'var(--accent-sage)' }}>
              Apakah sesuai nilai &amp; keinginanmu?
            </h4>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {activeScenario.realityCheck.valueAlignment}
            </p>
          </div>

          <div className="card-soft">
            <h4 style={{ fontSize: '0.92rem', marginBottom: '6px', color: 'var(--accent-sage)' }}>
              Yang tidak terlihat di permukaan:
            </h4>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {activeScenario.realityCheck.unseenContext}
            </p>
          </div>
        </div>

        {/* Small activity selector */}
        <div>
          <p style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: '10px' }}>
            Pilih 1 langkah kecil yang ringan untuk mengembalikan fokus ke dirimu:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {activeScenario.ownLaneSuggestions.map((act, idx) => {
              const selected = (chosenActivity || activeScenario.ownLaneSuggestions[0]) === act;
              return (
                <button
                  key={idx}
                  type="button"
                  className="card-soft"
                  onClick={() => !isBackInLane && setChosenActivity(act)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 14px',
                    border: selected
                      ? '2px solid var(--accent-sage)'
                      : '1px solid var(--border-subtle)',
                    fontSize: '0.92rem',
                  }}
                >
                  {act}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <button
            className={`btn ${isBackInLane ? 'btn-sage' : 'btn-primary'}`}
            onClick={handleBackToOwnLane}
            disabled={isBackInLane}
          >
            {isBackInLane ? <CheckCircle2 size={17} /> : <ArrowLeftCircle size={17} />}
            {isBackInLane
              ? isEn
                ? 'Back in Your Own Lane!'
                : 'Sudah Kembali ke Jalurmu!'
              : 'Back to My Own Lane'}
          </button>

          {isBackInLane && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                className="btn btn-secondary"
                onClick={() => onNavigate('microjoy')}
              >
                <Sparkles size={15} />
                Catat di Micro-Joy
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => onNavigate('rest')}
              >
                Buka Mode Istirahat
              </button>
            </div>
          )}
        </div>
      </div>

      {/* History Recap */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={18} color="var(--accent-sage)" />
            <h3 style={{ fontSize: '1.15rem' }}>
              {isEn
                ? 'Return to Own-Lane Recap'
                : 'Rekap Perjalanan Kembali ke Ritme Sendiri'}{' '}
              ({ownLaneCount}x)
            </h3>
          </div>
        </div>

        {comparisonHistory.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Belum ada riwayat. Klik &ldquo;Back to My Own Lane&rdquo; setelah
            mengeksplorasi skenario perbandingan di atas.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {comparisonHistory.map((item) => (
              <div
                key={item.id}
                className="card-soft"
                style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="pill active" style={{ fontSize: '0.74rem' }}>
                      {item.category}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {new Date(item.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <button
                    className="btn-ghost"
                    onClick={() =>
                      setComparisonHistory(
                        comparisonHistory.filter((h) => h.id !== item.id)
                      )
                    }
                    aria-label="Hapus riwayat"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <p className="privacy-sensitive" style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                  {item.title}
                </p>
                <p style={{ fontSize: '0.86rem', color: 'var(--accent-sage)' }}>
                  ✓ Kembali ke ritme sendiri: {item.chosenActivity}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
