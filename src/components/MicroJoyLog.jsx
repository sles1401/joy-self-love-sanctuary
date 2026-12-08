import { useState } from 'react';
import { Sun, Plus, Trash2, Search } from 'lucide-react';

const JOY_CATEGORIES = [
  'Ketenangan',
  'Makanan & Minuman',
  'Alam & Udara',
  'Koneksi Hangat',
  'Me Time',
  'Progres Kecil',
];

export default function MicroJoyLog({ lang = 'id', microJoys, setMicroJoys }) {
  const isEn = lang === 'en';
  const [text, setText] = useState('');
  const [category, setCategory] = useState(JOY_CATEGORIES[0]);
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [formError, setFormError] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setFormError(
        isEn
          ? 'Please write at least one small moment before saving.'
          : 'Tulis dulu satu momen kecil yang ingin kamu catat ya.'
      );
      return;
    }
    setFormError('');
    setMicroJoys([
      {
        id: Date.now().toString(),
        text: text.trim(),
        category,
        createdAt: new Date().toISOString(),
      },
      ...microJoys,
    ]);
    setText('');
  };

  const filteredJoys = microJoys.filter((joy) => {
    if (filterCategory !== 'all' && joy.category !== filterCategory) {
      return false;
    }
    if (searchTerm.trim()) {
      return joy.text.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>
          Micro-Joy &amp; Gratitude Log
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
          {isEn
            ? 'You don’t need a huge milestone to feel warm inside. Capture small moments that brought calm, relief, or a smile today.'
            : 'Tidak perlu menunggu pencapaian besar untuk merasa hangat. Catat hal-hal kecil yang bikin kamu lega, tenang, atau tersenyum hari ini.'}
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {JOY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="input"
          placeholder={
            isEn
              ? 'Example: Warm afternoon sunlight by the window, or my first cup of tea...'
              : 'Contoh: Cahaya matahari sore masuk lewat jendela kamar, atau teh hangat pertama pagi ini...'
          }
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (formError) setFormError('');
          }}
          style={{ borderColor: formError ? 'var(--accent-primary)' : undefined }}
        />

        {formError && (
          <p role="alert" style={{ fontSize: '0.86rem', color: 'var(--accent-primary)', fontWeight: 500 }}>
            {formError}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          style={{ alignSelf: 'flex-end' }}
        >
          <Plus size={16} />
          {isEn ? 'Log Small Moment' : 'Catat Momen Kecil'}
        </button>
      </form>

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
            {isEn ? 'Joyful Moments Collection' : 'Koleksi Momen Menyenangkan'} ({microJoys.length})
          </h3>
          {microJoys.length > 0 && (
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
                  style={{ padding: '7px 12px 7px 30px', fontSize: '0.84rem', width: '185px' }}
                  placeholder="Cari momen..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select
                className="select"
                style={{ width: 'auto', padding: '7px 12px', fontSize: '0.84rem' }}
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">Semua Kategori</option>
                {JOY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {microJoys.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Belum ada momen yang dicatat. Mulai dari satu hal kecil hari ini!
          </p>
        ) : filteredJoys.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Tidak ada momen yang cocok dengan filter saat ini.
          </p>
        ) : (
          <div className="grid-2">
            {filteredJoys.map((joy) => (
              <div
                key={joy.id}
                className="card-soft"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span className="pill active" style={{ fontSize: '0.75rem' }}>
                    <Sun size={12} /> {joy.category}
                  </span>
                  <button
                    className="btn-ghost"
                    onClick={() =>
                      setMicroJoys(microJoys.filter((j) => j.id !== joy.id))
                    }
                    aria-label="Hapus momen"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <p style={{ fontSize: '0.96rem' }}>{joy.text}</p>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {new Date(joy.createdAt).toLocaleDateString('id-ID', {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
