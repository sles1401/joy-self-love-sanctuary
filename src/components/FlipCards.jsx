import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { FLIP_CARDS } from '../data/flipCardsData';

const EN_CARDS = {
  fc1: {
    myth: 'Self-love means you must always feel happy, positive, and upbeat.',
    reality: 'Self-love is needed most when you feel tired, sad, or doubtful. Honestly acknowledging uncomfortable feelings is part of loving yourself.',
  },
  fc2: {
    myth: 'Self-care has to be expensive—like staycations, shopping, or luxury spa days.',
    reality: 'The most impactful self-care is often free: enough sleep, saying "no" to draining demands, and stopping harsh self-judgment.',
  },
  fc3: {
    myth: 'Resting while there is still work to do means you are lazy and undisciplined.',
    reality: 'Humans are not machines. Rest is recovery so you can live and create sustainably—not a reward you only earn after burning out.',
  },
  fc4: {
    myth: 'Prioritizing your own needs is selfish.',
    reality: 'Protecting your capacity lets you show up more warmly and genuinely for others—without hidden resentment.',
  },
  fc5: {
    myth: 'If you truly love yourself, you will never feel insecure.',
    reality: 'Doubt and insecurity can show up anytime. Self-love is not the absence of doubt, but how gently you hold yourself when it arrives.',
  },
  fc6: {
    myth: 'Self-love requires a rigid, picture-perfect morning routine.',
    reality: 'Self-care routines should adapt to your energy today—not add another perfectionist checklist that stresses you out.',
  },
};

export default function FlipCards({ lang = 'id' }) {
  const isEn = lang === 'en';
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
          {isEn
            ? 'Many misconceptions about self-love end up making us feel guilty. Click any card below to flip it and see a more grounded reality.'
            : 'Banyak anggapan keliru tentang self-love yang justru membuat kita merasa bersalah. Klik kartu di bawah ini untuk membaliknya dan melihat perspektif yang lebih realistis.'}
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
                      {isEn ? 'MYTH' : 'MITOS'}
                    </span>
                    <RotateCw size={15} color="var(--text-muted)" />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', lineHeight: 1.45 }}>
                    &ldquo;{isEn ? EN_CARDS[card.id]?.myth || card.myth : card.myth}&rdquo;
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
                        fontSize: '0.75rem',
                      }}
                    >
                      {isEn ? 'REALITY' : 'REALITA'}
                    </span>
                    <RotateCw size={15} color="var(--accent-sage)" />
                  </div>
                  <p style={{ fontSize: '0.97rem', lineHeight: 1.55, fontWeight: 500 }}>
                    {isEn ? EN_CARDS[card.id]?.reality || card.reality : card.reality}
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
