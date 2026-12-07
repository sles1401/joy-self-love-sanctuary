import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Coffee, Volume2, VolumeX } from 'lucide-react';

const PRESETS = [
  { label: '5 Menit', seconds: 5 * 60 },
  { label: '10 Menit', seconds: 10 * 60 },
  { label: '15 Menit', seconds: 15 * 60 },
];

const GENTLE_REMINDERS = [
  'Berhenti sejenak tanpa target produktivitas adalah bagian penting dari merawat diri.',
  'Kamu tidak perlu membuktikan apa pun kepada siapa pun selama timer ini berjalan.',
  'Biarkan bahumu turun, rahangmu rileks, dan napasmu mengalir pelan.',
  'Istirahat bukan tanda kemunduran—ia adalah ruang agar kamu bisa bernapas lega.',
];

function playSoftBell() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 2.3);
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

const EN_REMINDERS = [
  'Pausing without productivity targets is an essential part of caring for yourself.',
  'You don’t have to prove anything to anyone while this timer is running.',
  'Let your shoulders drop, unclench your jaw, and let your breath flow gently.',
  'Rest is not falling behind—it is space for you to breathe freely.',
];

export default function GuiltFreeRest({ lang = 'id', restStats, setRestStats }) {
  const isEn = lang === 'en';
  const [selectedSeconds, setSelectedSeconds] = useState(5 * 60);
  const [remaining, setRemaining] = useState(5 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [reminderIdx, setReminderIdx] = useState(0);

  const handleComplete = useCallback(
    (minutesCompleted) => {
      if (soundEnabled) playSoftBell();
      setRestStats({
        sessions: (restStats?.sessions || 0) + 1,
        totalMinutes: (restStats?.totalMinutes || 0) + minutesCompleted,
      });
    },
    [soundEnabled, restStats, setRestStats]
  );

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          handleComplete(Math.round(selectedSeconds / 60));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, selectedSeconds, handleComplete]);

  useEffect(() => {
    if (!isRunning) return;
    const msgTimer = setInterval(() => {
      setReminderIdx((prev) => (prev + 1) % GENTLE_REMINDERS.length);
    }, 12000);
    return () => clearInterval(msgTimer);
  }, [isRunning]);

  const handleSelectPreset = (sec) => {
    setIsRunning(false);
    setSelectedSeconds(sec);
    setRemaining(sec);
  };

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '12px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
            Guilt-Free Rest / Cooldown Mode
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
            {isEn
              ? 'Take a short break without guilt. No productivity points here—just quiet space to breathe.'
              : 'Ambil jeda sebentar tanpa harus merasa bersalah. Tidak ada poin produktivitas di sini—hanya ruang tenang untuk bernapas.'}
          </p>
        </div>

        <button
          className="btn btn-secondary"
          onClick={() => setSoundEnabled(!soundEnabled)}
          title="Soft bell when rest timer finishes"
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          {soundEnabled
            ? isEn
              ? 'Bell On'
              : 'Lonceng Aktif'
            : isEn
            ? 'Bell Muted'
            : 'Lonceng Senyap'}
        </button>
      </div>

      <div
        className="card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '24px',
          padding: '36px 24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {PRESETS.map((p) => (
            <button
              key={p.label}
              className={`pill ${selectedSeconds === p.seconds ? 'active' : ''}`}
              onClick={() => handleSelectPreset(p.seconds)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className={`breath-circle ${isRunning ? 'running' : ''}`}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.5rem',
              fontWeight: 600,
              lineHeight: 1,
            }}
          >
            {mins}:{secs}
          </span>
          <span
            style={{
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              marginTop: '8px',
            }}
          >
            {isRunning
              ? isEn
                ? 'Breathe in slowly...'
                : 'Tarik napas pelan...'
              : remaining === 0
              ? isEn
                ? 'Rest complete'
                : 'Istirahat selesai'
              : isEn
              ? 'Ready to rest'
              : 'Siap beristirahat'}
          </span>
        </div>

        <p
          style={{
            maxWidth: '480px',
            fontSize: '0.98rem',
            color: 'var(--text-secondary)',
            fontStyle: 'italic',
          }}
        >
          &ldquo;{(isEn ? EN_REMINDERS : GENTLE_REMINDERS)[reminderIdx]}&rdquo;
        </p>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="btn btn-sage"
            onClick={() => {
              if (remaining === 0) setRemaining(selectedSeconds);
              setIsRunning(!isRunning);
            }}
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
            {isRunning
              ? isEn
                ? 'Pause'
                : 'Jeda'
              : isEn
              ? 'Start Rest'
              : 'Mulai Istirahat'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setIsRunning(false);
              setRemaining(selectedSeconds);
            }}
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>

        <div
          className="card-soft"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.86rem',
            color: 'var(--text-muted)',
          }}
        >
          <Coffee size={16} />
          {isEn ? 'Rest sessions completed' : 'Sesi istirahat selesai'}:{' '}
          {restStats?.sessions || 0}x ({restStats?.totalMinutes || 0}{' '}
          {isEn ? 'min' : 'menit'})
        </div>
      </div>
    </div>
  );
}
