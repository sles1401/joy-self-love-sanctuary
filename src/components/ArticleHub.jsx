import { useState, useEffect } from 'react';
import {
  Search,
  Bookmark,
  BookmarkCheck,
  Clock,
  ExternalLink,
  RefreshCw,
  BookOpen,
  X,
  MessageSquare,
} from 'lucide-react';
import { FALLBACK_ARTICLES } from '../data/fallbackArticles';

const TOPIC_TAGS = [
  { id: 'all', label: 'Semua Topik' },
  { id: 'mentalhealth', label: 'Mental Health' },
  { id: 'mindfulness', label: 'Mindfulness' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'selfcare', label: 'Self-Care' },
];

const READ_TIME_FILTERS = [
  { id: 'all', label: 'Semua Durasi' },
  { id: 'short', label: 'Cepat (≤ 4 mnt)' },
  { id: 'medium', label: 'Sedang (5–8 mnt)' },
  { id: 'long', label: 'Mendalam (> 8 mnt)' },
];

function mapDevToArticle(item, fallbackTag) {
  return {
    id: `devto-${item.id}`,
    devtoId: item.id,
    title: item.title,
    author: item.user?.name || 'Kontributor DEV.to',
    source: 'DEV.to Community',
    lang: item.language?.toUpperCase() || 'EN',
    tag: item.tag_list?.[0] || fallbackTag,
    readingTime: item.reading_time_minutes || 4,
    publishedAt: item.published_at?.slice(0, 10) || '',
    url: item.url,
    summary: item.description || 'Baca perspektif lengkapnya di sini.',
    content: null,
  };
}

function parseMarkdownBlocks(rawText, fallbackSummary) {
  if (!rawText) return [{ type: 'p', text: fallbackSummary }];
  const stripped = rawText
    .replace(/^---[\s\S]*?---/, '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*`>]/g, '');

  const blocks = stripped
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block.length > 12)
    .slice(0, 16)
    .map((block) => {
      if (block.startsWith('#')) {
        return { type: 'h3', text: block.replace(/^#+\s*/, '') };
      }
      return { type: 'p', text: block };
    });

  return blocks.length > 0 ? blocks : [{ type: 'p', text: fallbackSummary }];
}

export default function ArticleHub({
  lang = 'id',
  savedArticles,
  setSavedArticles,
  articleNotes,
  setArticleNotes,
}) {
  const isEn = lang === 'en';
  const [articles, setArticles] = useState(FALLBACK_ARTICLES);
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState('loading'); // 'live' | 'fallback' | 'loading'
  const [selectedTag, setSelectedTag] = useState('all');
  const [refreshTick, setRefreshTick] = useState(0);
  const [readTimeFilter, setReadTimeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewSavedOnly, setViewSavedOnly] = useState(false);
  const [activeArticle, setActiveArticle] = useState(null);
  const [articleBlocks, setArticleBlocks] = useState(null);
  const [loadingBody, setLoadingBody] = useState(false);

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5500);

    async function load() {
      setLoading(true);
      setApiStatus('loading');
      try {
        const tagsToFetch =
          selectedTag === 'all' ? ['mentalhealth', 'mindfulness'] : [selectedTag];

        const responses = await Promise.all(
          tagsToFetch.map((t) =>
            fetch(
              `https://dev.to/api/articles?tag=${encodeURIComponent(t)}&per_page=${
                selectedTag === 'all' ? 5 : 10
              }`,
              { signal: controller.signal }
            )
          )
        );

        const validResponses = responses.filter((r) => r.ok);
        if (validResponses.length === 0) throw new Error('API Error');

        const arrays = await Promise.all(validResponses.map((r) => r.json()));
        const seen = new Set();
        const mapped = [];
        arrays.forEach((arr, idx) => {
          if (!Array.isArray(arr)) return;
          arr.forEach((item) => {
            if (!seen.has(item.id)) {
              seen.add(item.id);
              mapped.push(mapDevToArticle(item, tagsToFetch[idx] || 'mentalhealth'));
            }
          });
        });

        if (mapped.length === 0) throw new Error('Empty API result');
        if (!ignore) {
          setArticles([...mapped, ...FALLBACK_ARTICLES]);
          setApiStatus('live');
        }
      } catch {
        if (!ignore) {
          setArticles(FALLBACK_ARTICLES);
          setApiStatus('fallback');
        }
      } finally {
        clearTimeout(timeout);
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [selectedTag, refreshTick]);

  // Close modal on Escape key
  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  const openArticleReader = async (article) => {
    setActiveArticle(article);
    if (article.content) {
      setArticleBlocks(article.content.map((p) => ({ type: 'p', text: p })));
      return;
    }

    setArticleBlocks(null);
    if (article.devtoId) {
      setLoadingBody(true);
      try {
        const res = await fetch(
          `https://dev.to/api/articles/${article.devtoId}`
        );
        if (res.ok) {
          const detail = await res.json();
          setArticleBlocks(
            parseMarkdownBlocks(detail.body_markdown, article.summary)
          );
        } else {
          setArticleBlocks([{ type: 'p', text: article.summary }]);
        }
      } catch {
        setArticleBlocks([{ type: 'p', text: article.summary }]);
      } finally {
        setLoadingBody(false);
      }
    }
  };

  const isSaved = (id) => savedArticles.some((a) => a.id === id);

  const toggleSave = (article) => {
    if (isSaved(article.id)) {
      setSavedArticles(savedArticles.filter((a) => a.id !== article.id));
    } else {
      setSavedArticles([article, ...savedArticles]);
    }
  };

  const handleNoteChange = (articleId, value) => {
    setArticleNotes({
      ...articleNotes,
      [articleId]: value,
    });
  };

  const sourcePool = viewSavedOnly ? savedArticles : articles;

  const filteredArticles = sourcePool.filter((art) => {
    if (selectedTag !== 'all' && !art.id.startsWith('devto-')) {
      if (art.tag !== selectedTag) return false;
    }
    if (readTimeFilter === 'short' && art.readingTime > 4) return false;
    if (
      readTimeFilter === 'medium' &&
      (art.readingTime < 5 || art.readingTime > 8)
    )
      return false;
    if (readTimeFilter === 'long' && art.readingTime <= 8) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = art.title.toLowerCase().includes(q);
      const matchSummary = art.summary.toLowerCase().includes(q);
      const matchAuthor = art.author.toLowerCase().includes(q);
      if (!matchTitle && !matchSummary && !matchAuthor) return false;
    }
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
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
            Article &amp; Perspective Hub
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px' }}>
            {isEn
              ? 'Thoughtful reads on mental health, mindfulness, and healthy pacing—connected to the DEV.to API with local fallback articles.'
              : 'Bacaan ringan dan bermakna tentang kesehatan mental, kesadaran diri, dan ritme hidup yang sehat—terhubung ke DEV.to API dengan data cadangan lokal.'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            className="pill"
            style={{
              background:
                apiStatus === 'live'
                  ? 'var(--accent-sage-soft)'
                  : 'var(--accent-amber-soft)',
              color:
                apiStatus === 'live'
                  ? 'var(--accent-sage)'
                  : 'var(--accent-amber)',
            }}
          >
            {apiStatus === 'loading'
              ? isEn
                ? 'Loading API...'
                : 'Memuat API...'
              : apiStatus === 'live'
              ? isEn
                ? 'DEV.to API Live + Local'
                : 'DEV.to API Aktif + Lokal'
              : isEn
              ? 'Local Fallback Mode'
              : 'Mode Cadangan Lokal'}
          </span>
          <button
            className="btn btn-secondary"
            onClick={() => setRefreshTick((t) => t + 1)}
            disabled={loading}
          >
            <RefreshCw size={15} />
            {isEn ? 'Refresh' : 'Segarkan'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              className="input"
              style={{ paddingLeft: '40px' }}
              placeholder={
                isEn
                  ? 'Search title, keyword, or author...'
                  : 'Cari judul, kata kunci, atau penulis...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className="select"
            style={{ width: 'auto', minWidth: '185px' }}
            value={readTimeFilter}
            onChange={(e) => setReadTimeFilter(e.target.value)}
          >
            {READ_TIME_FILTERS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>

          <button
            className={`btn ${viewSavedOnly ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewSavedOnly(!viewSavedOnly)}
          >
            <BookmarkCheck size={16} />
            Reading List ({savedArticles.length})
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {TOPIC_TAGS.map((t) => (
            <button
              key={t.id}
              className={`pill ${selectedTag === t.id ? 'active' : ''}`}
              onClick={() => {
                setViewSavedOnly(false);
                setSelectedTag(t.id);
              }}
            >
              #{t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: 'var(--text-muted)' }}>
            Tidak ada artikel yang cocok dengan filter saat ini.
          </p>
        </div>
      ) : (
        <div className="grid-2">
          {filteredArticles.map((art) => {
            const saved = isSaved(art.id);
            const hasNote = Boolean(articleNotes[art.id]?.trim());
            const langBadge = art.lang || (art.id.startsWith('local-') ? 'ID' : 'EN');
            return (
              <article
                key={art.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <span className="pill" style={{ fontSize: '0.75rem' }}>
                        #{art.tag}
                      </span>
                      <span className="pill" style={{ fontSize: '0.7rem', padding: '4px 8px' }}>
                        {langBadge}
                      </span>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Clock size={13} />
                      {art.readingTime} {isEn ? 'min read' : 'menit baca'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.18rem', lineHeight: 1.38 }}>
                    {art.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {art.summary}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span>
                      {art.author} · {art.source}
                    </span>
                    {hasNote && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: 'var(--accent-sage)',
                          fontWeight: 600,
                        }}
                      >
                        <MessageSquare size={13} /> Ada catatan
                      </span>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                      onClick={() => openArticleReader(art)}
                    >
                      <BookOpen size={15} />
                      {isEn ? 'Read & Reflect' : 'Baca & Refleksi'}
                    </button>
                    <button
                      className={`btn ${saved ? 'btn-sage' : 'btn-secondary'}`}
                      onClick={() => toggleSave(art)}
                      title={saved ? 'Hapus dari Reading List' : 'Save to Reading List'}
                    >
                      {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Clean Reader Modal */}
      {activeArticle && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '16px',
                marginBottom: '18px',
              }}
            >
              <div>
                <span className="pill active" style={{ marginBottom: '10px' }}>
                  #{activeArticle.tag} · {activeArticle.readingTime} menit baca
                </span>
                <h2 style={{ fontSize: '1.55rem', lineHeight: 1.3 }}>
                  {activeArticle.title}
                </h2>
                <p
                  style={{
                    fontSize: '0.86rem',
                    color: 'var(--text-muted)',
                    marginTop: '6px',
                  }}
                >
                  Ditulis oleh {activeArticle.author} ({activeArticle.source}) · Tekan Esc untuk tutup
                </p>
              </div>
              <button
                className="btn-ghost"
                onClick={() => setActiveArticle(null)}
                aria-label="Tutup pembaca"
              >
                <X size={20} />
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                marginBottom: '24px',
                fontSize: '1rem',
                lineHeight: 1.75,
                color: 'var(--text-primary)',
              }}
            >
              {loadingBody ? (
                <p style={{ color: 'var(--text-muted)' }}>
                  Memuat isi artikel...
                </p>
              ) : (
                (articleBlocks || [{ type: 'p', text: activeArticle.summary }]).map(
                  (block, idx) =>
                    block.type === 'h3' ? (
                      <h3 key={idx} style={{ fontSize: '1.2rem', marginTop: '8px' }}>
                        {block.text}
                      </h3>
                    ) : (
                      <p key={idx}>{block.text}</p>
                    )
                )
              )}

              {activeArticle.url && (
                <a
                  href={activeArticle.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ alignSelf: 'flex-start', textDecoration: 'none' }}
                >
                  <ExternalLink size={15} />
                  Buka Artikel Asli
                </a>
              )}
            </div>

            {/* Personal Reflection Note */}
            <div className="card-soft">
              <label
                style={{
                  display: 'block',
                  fontWeight: 600,
                  fontSize: '0.92rem',
                  marginBottom: '8px',
                }}
              >
                {isEn
                  ? 'Personal Reflection Note for This Article'
                  : 'Catatan Refleksi Pribadi untuk Artikel Ini'}
              </label>
              <textarea
                className="textarea"
                rows={3}
                placeholder={
                  isEn
                    ? 'What is one idea or sentence that resonates with you right now?'
                    : 'Apa satu kalimat atau ide yang paling relevan dengan kondisimu saat ini?'
                }
                value={articleNotes[activeArticle.id] || ''}
                onChange={(e) =>
                  handleNoteChange(activeArticle.id, e.target.value)
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
