import { useState } from 'react';
import { RotateCw, Shuffle, Plus, Sparkles, Trash2 } from 'lucide-react';
import {
  FLIP_CARDS,
  FLIP_CATEGORIES,
  detectMythCategory,
  generateDynamicReality,
} from '../data/flipCardsData';

export default function FlipCards({
  lang = 'id',
  customFlipCards = [],
  setCustomFlipCards,
}) {
  const isEn = lang === 'en';
  const [flippedIds, setFlippedIds] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [shuffleOrder, setShuffleOrder] = useState([]);

  const [newMyth, setNewMyth] = useState('');
  const [newReality, setNewReality] = useState('');
  const [newCategory, setNewCategory] = useState('auto');
  const [formError, setFormError] = useState('');

  const toggleCard = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAutoReality = () => {
    if (!newMyth.trim()) {
      setFormError(
        isEn
          ? 'Please write a myth or belief first before generating a reality perspective.'
          : 'Tulis mitos atau anggapan yang ingin dibongkar terlebih dahulu ya.'
      );
      return;
    }
    setFormError('');
    const resolvedCat =
      newCategory === 'auto' ? detectMythCategory(newMyth) : newCategory;
    setNewReality(generateDynamicReality(newMyth, resolvedCat, lang));
  };

  const handleAddCustomCard = (e) => {
    e.preventDefault();
    if (!newMyth.trim()) {
      setFormError(
        isEn
          ? 'The myth field cannot be empty. Write one thought you want to challenge.'
          : 'Kolom mitos tidak boleh kosong. Tulis satu anggapan yang ingin kamu bongkar.'
      );
      return;
    }
    setFormError('');
    const resolvedCat =
      newCategory === 'auto' ? detectMythCategory(newMyth) : newCategory;
    const realityText =
      newReality.trim() || generateDynamicReality(newMyth, resolvedCat, lang);

    const created = {
      id: `custom-fc-${Date.now()}`,
      isCustom: true,
      category: resolvedCat,
      myth: newMyth.trim(),
      reality: realityText,
      enMyth: newMyth.trim(),
      enReality: realityText,
      createdAt: new Date().toISOString(),
    };

    setCustomFlipCards?.([created, ...customFlipCards]);
    setNewMyth('');
    setNewReality('');
    setNewCategory('auto');
  };

  const handleDeleteCustom = (e, id) => {
    e.stopPropagation();
    setCustomFlipCards?.(customFlipCards.filter((c) => c.id !== id));
  };

  const allCards = [...customFlipCards, ...FLIP_CARDS];

  const filteredCards =
    selectedCategory === 'all'
      ? allCards
      : allCards.filter((c) => c.category === selectedCategory);

  const orderedCards =
    shuffleOrder.length === 0
      ? filteredCards
      : [...filteredCards].sort((a, b) => {
          const ia = shuffleOrder.indexOf(a.id);
          const ib = shuffleOrder.indexOf(b.id);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });

  const handleShuffleDeck = () => {
    const ids = filteredCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffleOrder(ids);
    setFlippedIds({});
  };

  const getCategoryLabel = (catId) => {
    const found = FLIP_CATEGORIES.find((c) => c.id === catId);
    if (!found) return catId;
    return isEn ? found.enLabel : found.idLabel;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '14px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
            Myth vs. Reality Flip Cards
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
            {isEn
              ? 'Explore dynamic self-love cards by topic, shuffle the deck, or bust your own guilt-inducing myth into a grounded reality card.'
              : 'Jelajahi kartu berdasarkan topik, acak dek kartu, atau ubah mitos yang sering bikin kamu merasa bersalah menjadi kartu realita versi kamu sendiri.'}
          </p>
        </div>

        <button className="btn btn-secondary" onClick={handleShuffleDeck}>
          <Shuffle size={15} />
          {isEn ? 'Shuffle Deck' : 'Acak Kartu'}
        </button>
      </div>

      {/* Dynamic Custom Myth-Buster Builder */}
      <form
        onSubmit={handleAddCustomCard}
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.12rem' }}>
            {isEn ? 'Bust Your Own Myth (Dynamic Card)' : 'Bongkar Mitos Versi Kamu (Kartu Dinamis)'}
          </h3>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <input
            type="text"
            className="input privacy-sensitive"
            placeholder={
              isEn
                ? 'Write a myth or guilt belief (e.g. "If I rest today, I’m lazy")...'
                : 'Tulis mitos atau anggapan yang bikin bersalah (cth: "Kalau istirahat hari ini, aku malas")...'
            }
            value={newMyth}
            onChange={(e) => {
              setNewMyth(e.target.value);
              if (formError) setFormError('');
            }}
            style={{
              flex: '1 1 280px',
              borderColor: formError ? 'var(--accent-primary)' : undefined,
            }}
          />
          <select
            className="select"
            style={{ width: 'auto', minWidth: '180px' }}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          >
            <option value="auto">
              {isEn ? 'Auto-detect Topic' : 'Deteksi Topik Otomatis'}
            </option>
            {FLIP_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
              <option key={c.id} value={c.id}>
                {isEn ? c.enLabel : c.idLabel}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            className="input privacy-sensitive"
            style={{ flex: '1 1 280px' }}
            placeholder={
              isEn
                ? 'Grounded reality perspective (or click "Generate Reality" below)...'
                : 'Perspektif realita yang lebih sehat (atau klik "Bantu Susun Realita")...'
            }
            value={newReality}
            onChange={(e) => setNewReality(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleAutoReality}
          >
            {isEn ? 'Generate Reality' : 'Bantu Susun Realita'}
          </button>
          <button
            type="submit"
            className="btn btn-primary"
          >
            <Plus size={16} />
            {isEn ? 'Add Flip Card' : 'Buat Kartu'}
          </button>
        </div>

        {formError && (
          <p
            role="alert"
            style={{
              fontSize: '0.86rem',
              color: 'var(--accent-primary)',
              fontWeight: 500,
            }}
          >
            {formError}
          </p>
        )}
      </form>

      {/* Category Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
        {FLIP_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`pill ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {isEn ? cat.enLabel : cat.idLabel}
          </button>
        ))}
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
          {orderedCards.length} {isEn ? 'cards' : 'kartu'}
        </span>
      </div>

      {/* Flip Cards Grid */}
      <div className="grid-2">
        {orderedCards.map((card) => {
          const isFlipped = Boolean(flippedIds[card.id]);
          const mythText = isEn ? card.enMyth || card.myth : card.myth;
          const realityText = isEn ? card.enReality || card.reality : card.reality;

          return (
            <div
              key={card.id}
              className={`flip-card ${isFlipped ? 'flipped' : ''}`}
              onClick={() => toggleCard(card.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(card.id);
                }
              }}
            >
              <div className="flip-card-inner">
                <div className="flip-card-face flip-card-front">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <span
                        className="pill"
                        style={{
                          background: 'var(--accent-primary-soft)',
                          color: 'var(--accent-primary)',
                          fontSize: '0.73rem',
                        }}
                      >
                        {isEn ? 'MYTH' : 'MITOS'}
                      </span>
                      <span className="pill" style={{ fontSize: '0.7rem', padding: '4px 9px' }}>
                        {getCategoryLabel(card.category)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {card.isCustom && (
                        <button
                          className="btn-ghost"
                          style={{ padding: '4px' }}
                          onClick={(e) => handleDeleteCustom(e, card.id)}
                          aria-label="Delete custom card"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                      <RotateCw size={15} color="var(--text-muted)" />
                    </div>
                  </div>
                  <h3 className="privacy-sensitive" style={{ fontSize: '1.1rem', lineHeight: 1.45 }}>
                    &ldquo;{mythText}&rdquo;
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {isEn ? 'Click to see reality →' : 'Klik untuk melihat realitanya →'}
                  </span>
                </div>

                <div className="flip-card-face flip-card-back">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      className="pill"
                      style={{
                        background: 'var(--accent-sage-soft)',
                        color: 'var(--accent-sage)',
                        fontSize: '0.73rem',
                      }}
                    >
                      {isEn ? 'REALITY' : 'REALITA'}
                    </span>
                    <RotateCw size={15} color="var(--accent-sage)" />
                  </div>
                  <p className="privacy-sensitive" style={{ fontSize: '0.96rem', lineHeight: 1.55, fontWeight: 500 }}>
                    {realityText}
                  </p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {isEn ? 'Click again to flip back' : 'Klik lagi untuk kembali'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
