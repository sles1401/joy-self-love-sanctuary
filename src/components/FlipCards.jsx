import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { FLIP_CARDS } from '../data/flipCardsData';

export default function FlipCards() {
  const [flippedIds, setFlippedIds] = useState({});

  const toggleCard = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
          Myth vs. Reality Flip Cards
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
          Banyak anggapan keliru tentang self-love yang justru membuat kita
          merasa bersalah. Klik kartu di bawah ini untuk membaliknya dan melihat
          perspektif yang lebih realistis.
        </p>
      </div>

      <div className="grid-2">
        {FLIP_CARDS.map((card) => {
          const isFlipped = Boolean(flippedIds[card.id]);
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      className="pill"
                      style={{
                        background: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary)',
                        fontSize: '0.75rem',
                      }}
                    >
                      MITOS
                    </span>
                    <RotateCw size={15} color="var(--text-muted)" />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', lineHeight: 1.45 }}>
                    &ldquo;{card.myth}&rdquo;
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Klik untuk melihat realitanya →
                  </span>
                </div>

                <div className="flip-card-face flip-card-back">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      className="pill"
                      style={{
                        background: 'var(--accent-sage-soft)',
                        color: 'var(--accent-sage)',
                        fontSize: '0.75rem',
                      }}
                    >
                      REALITA
                    </span>
                    <RotateCw size={15} color="var(--accent-sage)" />
                  </div>
                  <p style={{ fontSize: '0.97rem', lineHeight: 1.55, fontWeight: 500 }}>
                    {card.reality}
                  </p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Klik lagi untuk kembali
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
