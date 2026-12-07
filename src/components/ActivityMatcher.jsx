import { useState } from 'react';
import { Sparkles, Battery, Clock, Shuffle } from 'lucide-react';
import {
  TIME_OPTIONS,
  ENERGY_OPTIONS,
  ACTIVITIES,
} from '../data/activityMatcherData';

const EN_TIME = { '5m': '5 Minutes', '15m': '15 Minutes', '30m': '30 Minutes', free: 'Slow Time' };
const EN_ENERGY = { low: 'Low Energy (Tired)', medium: 'Medium Energy', high: 'Fairly Fresh' };

export default function ActivityMatcher({ lang = 'id' }) {
  const isEn = lang === 'en';
  const [selectedTime, setSelectedTime] = useState('15m');
  const [selectedEnergy, setSelectedEnergy] = useState('low');
  const [highlightIdx, setHighlightIdx] = useState(0);

  const matched = ACTIVITIES.filter(
    (a) => a.time === selectedTime && a.energy === selectedEnergy
  );

  // Fallback to same time or same energy if exact combo has few items
  const secondary = ACTIVITIES.filter(
    (a) =>
      (a.time === selectedTime || a.energy === selectedEnergy) &&
      !(a.time === selectedTime && a.energy === selectedEnergy)
  ).slice(0, 3);

  const pool = matched.length > 0 ? matched : secondary;
  const featured = pool[highlightIdx % pool.length];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
          Energy &amp; Time Activity Matcher
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
          {isEn
            ? 'Self-care does not need to be complicated. Pick your available time and current energy level to find a fitting gentle activity.'
            : 'Merawat diri tidak harus rumit. Pilih waktu luang dan tingkat energimu saat ini, lalu temukan aktivitas ringan yang pas untuk kondisimu.'}
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
              fontWeight: 600,
            }}
          >
            <Clock size={17} color="var(--accent-primary)" />
            {isEn ? 'How much free time do you have?' : 'Berapa lama waktu luangmu?'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {TIME_OPTIONS.map((t) => (
              <button
                key={t.id}
                className={`pill ${selectedTime === t.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedTime(t.id);
                  setHighlightIdx(0);
                }}
              >
                {isEn ? EN_TIME[t.id] : t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
              fontWeight: 600,
            }}
          >
            <Battery size={17} color="var(--accent-sage)" />
            {isEn ? 'How is your energy level right now?' : 'Bagaimana tingkat energimu sekarang?'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {ENERGY_OPTIONS.map((e) => (
              <button
                key={e.id}
                className={`pill ${selectedEnergy === e.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedEnergy(e.id);
                  setHighlightIdx(0);
                }}
              >
                {isEn ? EN_ENERGY[e.id] : e.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {featured && (
        <div
          className="card"
          style={{
            borderLeft: '5px solid var(--accent-sage)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <span className="pill active">
              <Sparkles size={13} /> {isEn ? 'Top Pick' : 'Rekomendasi Utama'} · {featured.vibe}
            </span>
            {pool.length > 1 && (
              <button
                className="btn btn-secondary"
                onClick={() => setHighlightIdx((prev) => prev + 1)}
              >
                <Shuffle size={14} />
                {isEn ? 'Another Idea' : 'Ide Lainnya'}
              </button>
            )}
          </div>
          <h3 style={{ fontSize: '1.4rem' }}>{featured.title}</h3>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
            {featured.description}
          </p>
        </div>
      )}

      {secondary.length > 0 && (
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>
            Alternatif Lain yang Mungkin Cocok
          </h3>
          <div className="grid-3">
            {secondary.map((act) => (
              <div key={act.id} className="card-soft" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                  {TIME_OPTIONS.find((t) => t.id === act.time)?.label} · {act.vibe}
                </span>
                <h4 style={{ fontSize: '1.05rem' }}>{act.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {act.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
