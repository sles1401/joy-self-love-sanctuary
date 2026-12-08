import { useState } from 'react';
import {
  Shuffle,
  Flame,
  BookmarkCheck,
  Eye,
  EyeOff,
  Trash2,
  Sparkles,
  HeartHandshake,
  Search,
} from 'lucide-react';
import {
  HONESTY_MOODS,
  HONESTY_PROMPTS,
  GROUNDED_VALIDATIONS,
} from '../data/honestyData';

const EN_MOOD_LABELS = {
  lelah: 'Tired',
  ragu: 'Doubtful',
  overthinking: 'Overthinking',
  'ingin-tenang': 'Need Calm',
  'butuh-kejelasan': 'Need Clarity',
};

const EN_PROMPTS = {
  p1: {
    question: 'Which part of today actually drained you the most—that you haven’t admitted yet?',
    hint: 'You don’t need a solution right now. Just name what feels heavy.',
  },
  p2: {
    question: 'If you could drop one expectation from others today without guilt, which one would you let go?',
    hint: 'Write honestly, even if it feels selfish.',
  },
  p3: {
    question: 'When was the last time you rested without secretly counting what you still “should” be doing?',
    hint: 'What makes it hard to truly pause?',
  },
  p4: {
    question: 'What decision are you delaying because you’re afraid of disappointing someone?',
    hint: 'What would you choose if no one were judging?',
  },
  p5: {
    question: 'Whose voice sounds loudest in your head when you doubt yourself?',
    hint: 'Is it truly your voice, or a standard you borrowed from outside?',
  },
  p6: {
    question: 'What thought keeps looping in your head right now, even though it hasn’t happened?',
    hint: 'Put it on the screen so your mind gets a little breathing room.',
  },
  p7: {
    question: 'What are you trying desperately to control, even though it’s outside your reach?',
    hint: 'How would it feel to only tend to what you can actually touch today?',
  },
  p8: {
    question: 'What is one simple thing your body and mind need in the next 30 minutes?',
    hint: 'It can be as simple as warm water, silence without your phone, or dropping your shoulders.',
  },
  p9: {
    question: 'What feeling have you been covering up with busyness?',
    hint: 'Sometimes staying busy is the neatest way to avoid loneliness or anxiety.',
  },
  p10: {
    question: 'If you stopped pretending to be “fine” for five minutes, what honest sentence would you say?',
    hint: 'Start with: "Honestly, I feel..."',
  },
  p11: {
    question: 'What small desire do you often dismiss as “unrealistic” or “trivial”, even though it quietly brings you joy?',
    hint: 'Admitting what you want is the first step to authentic self-care.',
  },
};

const EN_VALIDATIONS = [
  'Thank you for writing that down without censoring yourself. You don’t have to feel better right this second—admitting what feels heavy is already a relieving act of honesty.',
  'What you feel makes sense. Being human comes with tiredness and confusion, and not every day has to look resilient.',
  'Your words are safe here. Caring for yourself doesn’t mean forcing positive thoughts—it means giving your real feelings room to be heard.',
  'You just did something we rarely allow ourselves: you stopped pretending to be strong. Take a slow breath; you’re allowed to rest from demands.',
  'It’s okay if there are no neat answers today. Sometimes the simplest honesty—"this is heavy" or "I need a pause"—is enough to make your chest feel a little lighter.',
];

export default function HonestySpace({
  lang = 'id',
  honestyEntries,
  setHonestyEntries,
  privacyBlur,
  setPrivacyBlur,
}) {
  const isEn = lang === 'en';
  const [selectedMood, setSelectedMood] = useState('all');
  const [promptIndex, setPromptIndex] = useState(0);
  const [noteText, setNoteText] = useState('');
  const [validationMsg, setValidationMsg] = useState('');
  const [formError, setFormError] = useState('');
  const [isBurning, setIsBurning] = useState(false);
  const [archiveSearch, setArchiveSearch] = useState('');
  const [archiveMoodFilter, setArchiveMoodFilter] = useState('all');

  const filteredPrompts =
    selectedMood === 'all'
      ? HONESTY_PROMPTS
      : HONESTY_PROMPTS.filter((p) => p.mood === selectedMood);

  const currentPrompt =
    filteredPrompts[promptIndex % filteredPrompts.length] || HONESTY_PROMPTS[0];

  const getMoodLabel = (moodId) => {
    if (isEn) return EN_MOOD_LABELS[moodId] || moodId;
    return HONESTY_MOODS.find((m) => m.id === moodId)?.label || moodId;
  };

  const displayQuestion = isEn
    ? EN_PROMPTS[currentPrompt.id]?.question || currentPrompt.question
    : currentPrompt.question;
  const displayHint = isEn
    ? EN_PROMPTS[currentPrompt.id]?.hint || currentPrompt.hint
    : currentPrompt.hint;

  const handleShufflePrompt = () => {
    if (filteredPrompts.length <= 1) return;
    let nextIdx = Math.floor(Math.random() * filteredPrompts.length);
    if (nextIdx === promptIndex % filteredPrompts.length) {
      nextIdx = (nextIdx + 1) % filteredPrompts.length;
    }
    setPromptIndex(nextIdx);
  };

  const handleMoodChange = (moodId) => {
    setSelectedMood(moodId);
    setPromptIndex(0);
  };

  const pickValidation = () => {
    const pool = isEn ? EN_VALIDATIONS : GROUNDED_VALIDATIONS;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const handleSaveEntry = () => {
    if (!noteText.trim()) {
      setFormError(
        isEn
          ? 'Write at least a few words first before saving or releasing.'
          : 'Tulis dulu sedikit isi pikiranmu sebelum menyimpan atau melepaskannya.'
      );
      return;
    }
    setFormError('');
    const newEntry = {
      id: Date.now().toString(),
      text: noteText.trim(),
      prompt: displayQuestion,
      mood: getMoodLabel(currentPrompt.mood),
      createdAt: new Date().toISOString(),
    };
    setHonestyEntries([newEntry, ...honestyEntries]);
    setValidationMsg(pickValidation());
    setNoteText('');
  };

  const handleBurnNote = () => {
    if (!noteText.trim()) {
      setFormError(
        isEn
          ? 'Write out what you want to release first.'
          : 'Tulis dulu pikiran yang ingin kamu lepaskan.'
      );
      return;
    }
    setFormError('');
    setIsBurning(true);
    setTimeout(() => {
      setIsBurning(false);
      setNoteText('');
      setValidationMsg(
        isEn
          ? 'Your note has been gently released. You don’t have to carry that thought alone.'
          : 'Catatanmu sudah dilepaskan perlahan. Kamu tidak harus terus memikul pikiran itu sendirian.'
      );
    }, 1050);
  };

  const handleDeleteEntry = (id) => {
    setHonestyEntries(honestyEntries.filter((item) => item.id !== id));
  };

  const filteredArchive = honestyEntries.filter((entry) => {
    if (archiveMoodFilter !== 'all' && entry.mood !== archiveMoodFilter) {
      return false;
    }
    if (archiveSearch.trim()) {
      const q = archiveSearch.toLowerCase();
      return (
        entry.text.toLowerCase().includes(q) ||
        entry.prompt.toLowerCase().includes(q)
      );
    }
    return true;
  });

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
            {isEn ? 'Honesty Space ("Just Be Honest")' : 'Ruang "Jujur Aja"'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
            {isEn
              ? 'A safe space to admit what feels heavy, confusing, or unspoken—without any pressure to force positive thinking.'
              : 'Tempat aman untuk mengakui apa yang terasa berat, membingungkan, atau keinginan yang selama ini kamu pendam—tanpa paksaan untuk langsung berpikir positif.'}
          </p>
        </div>
        <button
          className="btn btn-secondary"
          onClick={() => setPrivacyBlur(!privacyBlur)}
        >
          {privacyBlur ? <Eye size={17} /> : <EyeOff size={17} />}
          {privacyBlur
            ? isEn
              ? 'Show Text'
              : 'Tampilkan Teks'
            : isEn
            ? 'Privacy Mode (Blur)'
            : 'Mode Privasi (Blur)'}
        </button>
      </div>

      <div className="card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '18px',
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
            {isEn
              ? 'Daily Honesty Prompt Deck · Choose Your Mood'
              : 'Kartu Kejujuran Harian · Pilih Suasana Hati'}
          </span>
          <button className="btn btn-secondary" onClick={handleShufflePrompt}>
            <Shuffle size={15} />
            {isEn ? 'Shuffle Card' : 'Acak Kartu'}
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          <button
            className={`pill ${selectedMood === 'all' ? 'active' : ''}`}
            onClick={() => handleMoodChange('all')}
          >
            {isEn ? 'All Moods' : 'Semua Suasana'}
          </button>
          {HONESTY_MOODS.map((m) => (
            <button
              key={m.id}
              className={`pill ${selectedMood === m.id ? 'active' : ''}`}
              onClick={() => handleMoodChange(m.id)}
            >
              {getMoodLabel(m.id)}
            </button>
          ))}
        </div>

        <div
          className="card-soft"
          style={{
            borderLeft: '4px solid var(--accent-primary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--accent-primary)',
            }}
          >
            {getMoodLabel(currentPrompt.mood)}
          </span>
          <h3 style={{ fontSize: '1.25rem', lineHeight: 1.45 }}>
            {displayQuestion}
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {displayHint}
          </p>
        </div>
      </div>

      <div className={`card ${isBurning ? 'burning-note' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Sparkles size={18} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.15rem' }}>Unfiltered Honesty Card</h3>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
          {isEn
            ? 'Write as it is. It doesn’t need to be neat, wise, or positive.'
            : 'Tulis apa adanya. Tidak perlu rapi, tidak perlu bijak, tidak perlu mencari hikmah.'}
        </p>

        <textarea
          className="textarea privacy-sensitive"
          placeholder={
            isEn ? 'Honestly, today I feel...' : 'Sebenarnya hari ini aku merasa...'
          }
          value={noteText}
          onChange={(e) => {
            setNoteText(e.target.value);
            if (formError) setFormError('');
          }}
          style={{
            borderColor: formError ? 'var(--accent-primary)' : undefined,
          }}
          rows={5}
        />

        {formError && (
          <p
            role="alert"
            style={{
              fontSize: '0.86rem',
              color: 'var(--accent-primary)',
              fontWeight: 500,
              marginTop: '8px',
            }}
          >
            {formError}
          </p>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginTop: '16px',
          }}
        >
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {isEn ? 'Stored locally on your device.' : 'Tersimpan lokal di perangkatmu sendiri.'}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              className="btn btn-secondary"
              onClick={handleBurnNote}
              disabled={isBurning}
            >
              <Flame size={16} color="var(--accent-primary)" />
              {isEn ? 'Release / Burn Note' : 'Lepaskan / Burn Note'}
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSaveEntry}
              disabled={isBurning}
            >
              <BookmarkCheck size={16} />
              {isEn ? 'Save to Honesty Archive' : 'Simpan ke Arsip Jujur'}
            </button>
          </div>
        </div>

        {validationMsg && (
          <div
            className="card-soft"
            style={{
              marginTop: '18px',
              borderLeft: '4px solid var(--accent-sage)',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
            }}
          >
            <HeartHandshake
              size={20}
              color="var(--accent-sage)"
              style={{ flexShrink: 0, marginTop: '2px' }}
            />
            <p style={{ fontSize: '0.93rem', color: 'var(--text-primary)' }}>
              {validationMsg}
            </p>
          </div>
        )}
      </div>

      <div className="card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <h3 style={{ fontSize: '1.15rem' }}>
            {isEn ? 'Honesty Archive' : 'Arsip Kejujuran'} ({honestyEntries.length})
          </h3>
          {honestyEntries.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <Search
                  size={14}
                  style={{
                    position: 'absolute',
                    left: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  type="text"
                  className="input"
                  style={{ padding: '7px 12px 7px 30px', fontSize: '0.84rem', width: '190px' }}
                  placeholder={isEn ? 'Search archive...' : 'Cari arsip...'}
                  value={archiveSearch}
                  onChange={(e) => setArchiveSearch(e.target.value)}
                />
              </div>
              <select
                className="select"
                style={{ width: 'auto', padding: '7px 12px', fontSize: '0.84rem' }}
                value={archiveMoodFilter}
                onChange={(e) => setArchiveMoodFilter(e.target.value)}
              >
                <option value="all">{isEn ? 'All Moods' : 'Semua Mood'}</option>
                {HONESTY_MOODS.map((m) => {
                  const lbl = getMoodLabel(m.id);
                  return (
                    <option key={m.id} value={lbl}>
                      {lbl}
                    </option>
                  );
                })}
              </select>
            </div>
          )}
        </div>

        {honestyEntries.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            {isEn
              ? 'No saved notes yet. You can save your reflections or release them with Burn Note.'
              : 'Belum ada catatan yang disimpan. Kamu bisa menyimpan pengakuanmu atau melepaskannya lewat Burn Note.'}
          </p>
        ) : filteredArchive.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            {isEn ? 'No notes match your current filter.' : 'Tidak ada catatan yang cocok dengan filter arsip.'}
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {filteredArchive.map((entry) => (
              <div
                key={entry.id}
                className="card-soft"
                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="pill active" style={{ fontSize: '0.75rem' }}>
                      {entry.mood}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {new Date(entry.createdAt).toLocaleDateString(
                        isEn ? 'en-US' : 'id-ID',
                        { day: 'numeric', month: 'short', year: 'numeric' }
                      )}
                    </span>
                  </div>
                  <button
                    className="btn-ghost"
                    onClick={() => handleDeleteEntry(entry.id)}
                    aria-label="Delete note"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  &ldquo;{entry.prompt}&rdquo;
                </p>
                <p className="privacy-sensitive" style={{ fontSize: '0.95rem', whiteSpace: 'pre-wrap' }}>
                  {entry.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
