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

export default function HonestySpace({
  honestyEntries,
  setHonestyEntries,
  privacyBlur,
  setPrivacyBlur,
}) {
  const [selectedMood, setSelectedMood] = useState('all');
  const [promptIndex, setPromptIndex] = useState(0);
  const [noteText, setNoteText] = useState('');
  const [validationMsg, setValidationMsg] = useState('');
  const [isBurning, setIsBurning] = useState(false);
  const [archiveSearch, setArchiveSearch] = useState('');
  const [archiveMoodFilter, setArchiveMoodFilter] = useState('all');

  const filteredPrompts =
    selectedMood === 'all'
      ? HONESTY_PROMPTS
      : HONESTY_PROMPTS.filter((p) => p.mood === selectedMood);

  const currentPrompt =
    filteredPrompts[promptIndex % filteredPrompts.length] || HONESTY_PROMPTS[0];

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
    const idx = Math.floor(Math.random() * GROUNDED_VALIDATIONS.length);
    return GROUNDED_VALIDATIONS[idx];
  };

  const handleSaveEntry = () => {
    if (!noteText.trim()) return;
    const newEntry = {
      id: Date.now().toString(),
      text: noteText.trim(),
      prompt: currentPrompt.question,
      mood:
        HONESTY_MOODS.find((m) => m.id === currentPrompt.mood)?.label ||
        'Jujur',
      createdAt: new Date().toISOString(),
    };
    setHonestyEntries([newEntry, ...honestyEntries]);
    setValidationMsg(pickValidation());
    setNoteText('');
  };

  const handleBurnNote = () => {
    if (!noteText.trim()) return;
    setIsBurning(true);
    setTimeout(() => {
      setIsBurning(false);
      setNoteText('');
      setValidationMsg(
        'Catatanmu sudah dilepaskan perlahan. Kamu tidak harus terus memikul pikiran itu sendirian.'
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
      {/* Header & Privacy Toggle */}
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
            Ruang &ldquo;Jujur Aja&rdquo;
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
            Tempat aman untuk mengakui apa yang terasa berat, membingungkan,
            atau keinginan yang selama ini kamu pendam—tanpa paksaan untuk
            langsung berpikir positif.
          </p>
        </div>
        <button
          className="btn btn-secondary"
          onClick={() => setPrivacyBlur(!privacyBlur)}
          title="Samarkan teks sensitif di layar"
        >
          {privacyBlur ? <Eye size={17} /> : <EyeOff size={17} />}
          {privacyBlur ? 'Tampilkan Teks' : 'Mode Privasi (Blur)'}
        </button>
      </div>

      {/* Mood Filter + Honesty Prompt Deck */}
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
            Kartu Kejujuran Harian · Pilih Suasana Hati
          </span>
          <button className="btn btn-secondary" onClick={handleShufflePrompt}>
            <Shuffle size={15} />
            Acak Kartu
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '20px',
          }}
        >
          <button
            className={`pill ${selectedMood === 'all' ? 'active' : ''}`}
            onClick={() => handleMoodChange('all')}
          >
            Semua Suasana
          </button>
          {HONESTY_MOODS.map((m) => (
            <button
              key={m.id}
              className={`pill ${selectedMood === m.id ? 'active' : ''}`}
              onClick={() => handleMoodChange(m.id)}
            >
              {m.label}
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
            {
              HONESTY_MOODS.find((m) => m.id === currentPrompt.mood)?.label
            }
          </span>
          <h3 style={{ fontSize: '1.25rem', lineHeight: 1.45 }}>
            {currentPrompt.question}
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {currentPrompt.hint}
          </p>
        </div>
      </div>

      {/* Unfiltered Honesty Card */}
      <div className={`card ${isBurning ? 'burning-note' : ''}`}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          <Sparkles size={18} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.15rem' }}>Unfiltered Honesty Card</h3>
        </div>
        <p
          style={{
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            marginBottom: '14px',
          }}
        >
          Tulis apa adanya. Tidak perlu rapi, tidak perlu bijak, tidak perlu
          mencari hikmah.
        </p>

        <textarea
          className="textarea privacy-sensitive"
          placeholder="Sebenarnya hari ini aku merasa..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          rows={5}
        />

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
            Tersimpan lokal di perangkatmu sendiri.
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              className="btn btn-secondary"
              onClick={handleBurnNote}
              disabled={!noteText.trim() || isBurning}
              title="Lepaskan pikiran yang tidak ingin disimpan"
            >
              <Flame size={16} color="var(--accent-primary)" />
              Lepaskan / Burn Note
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSaveEntry}
              disabled={!noteText.trim() || isBurning}
            >
              <BookmarkCheck size={16} />
              Simpan ke Arsip Jujur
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

      {/* Archive */}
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
            Arsip Kejujuran ({honestyEntries.length})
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
                  placeholder="Cari arsip..."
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
                <option value="all">Semua Mood</option>
                {HONESTY_MOODS.map((m) => (
                  <option key={m.id} value={m.label}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {honestyEntries.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Belum ada catatan yang disimpan. Kamu bisa menyimpan pengakuanmu
            atau melepaskannya lewat Burn Note.
          </p>
        ) : filteredArchive.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Tidak ada catatan yang cocok dengan filter arsip.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {filteredArchive.map((entry) => (
              <div
                key={entry.id}
                className="card-soft"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="pill active" style={{ fontSize: '0.75rem' }}>
                      {entry.mood}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {new Date(entry.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <button
                    className="btn-ghost"
                    onClick={() => handleDeleteEntry(entry.id)}
                    aria-label="Hapus catatan"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <p
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                    fontStyle: 'italic',
                  }}
                >
                  &ldquo;{entry.prompt}&rdquo;
                </p>
                <p
                  className="privacy-sensitive"
                  style={{ fontSize: '0.95rem', whiteSpace: 'pre-wrap' }}
                >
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
