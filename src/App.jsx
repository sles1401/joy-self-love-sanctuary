import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Heart,
  BookOpen,
  Gamepad2,
  BatteryCharging,
  Feather,
  Sun,
  Coffee,
  Layers,
  Moon,
  SunMedium,
  Eye,
  EyeOff,
  Menu,
  X,
  GitBranch,
  Globe,
} from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_GAME_STATS } from './data/scenarioGameData';
import { UI_TEXT } from './i18n/translations';
import InsightsOverview from './components/InsightsOverview';
import HonestySpace from './components/HonestySpace';
import ArticleHub from './components/ArticleHub';
import ScenarioGame from './components/ScenarioGame';
import ActivityMatcher from './components/ActivityMatcher';
import SelfCriticismReframer from './components/SelfCriticismReframer';
import MicroJoyLog from './components/MicroJoyLog';
import GuiltFreeRest from './components/GuiltFreeRest';
import FlipCards from './components/FlipCards';
import ComparisonConsequence from './components/ComparisonConsequence';

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage('sanctuary_active_tab', 'insights');
  const [theme, setTheme] = useLocalStorage('sanctuary_theme', 'light');
  const [lang, setLang] = useLocalStorage('sanctuary_lang', 'id');
  const [privacyBlur, setPrivacyBlur] = useLocalStorage('sanctuary_privacy_blur', false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [honestyEntries, setHonestyEntries] = useLocalStorage('sanctuary_honesty_entries', []);
  const [savedArticles, setSavedArticles] = useLocalStorage('sanctuary_saved_articles', []);
  const [articleNotes, setArticleNotes] = useLocalStorage('sanctuary_article_notes', {});
  const [microJoys, setMicroJoys] = useLocalStorage('sanctuary_micro_joys', []);
  const [reframes, setReframes] = useLocalStorage('sanctuary_reframes', []);
  const [comparisonHistory, setComparisonHistory] = useLocalStorage(
    'sanctuary_comparison_history',
    []
  );
  const [customFlipCards, setCustomFlipCards] = useLocalStorage(
    'sanctuary_custom_flip_cards',
    []
  );
  const [restStats, setRestStats] = useLocalStorage('sanctuary_rest_stats', {
    sessions: 0,
    totalMinutes: 0,
  });
  const [gameState, setGameState] = useLocalStorage('sanctuary_game_state', {
    currentIndex: 0,
    stats: INITIAL_GAME_STATS,
    completedSessions: 0,
    history: [],
  });

  const t = UI_TEXT[lang] || UI_TEXT.id;

  const navGroups = [
    {
      label: t.navGroups.overview,
      items: [{ id: 'insights', label: t.nav.insights, icon: LayoutDashboard }],
    },
    {
      label: t.navGroups.honesty,
      items: [
        { id: 'honesty', label: t.nav.honesty, icon: Heart },
        { id: 'articles', label: t.nav.articles, icon: BookOpen },
        { id: 'reframer', label: t.nav.reframer, icon: Feather },
        { id: 'comparison', label: t.nav.comparison, icon: GitBranch },
        { id: 'myths', label: t.nav.myths, icon: Layers },
      ],
    },
    {
      label: t.navGroups.play,
      items: [
        { id: 'game', label: t.nav.game, icon: Gamepad2 },
        { id: 'matcher', label: t.nav.matcher, icon: BatteryCharging },
        { id: 'microjoy', label: t.nav.microjoy, icon: Sun },
        { id: 'rest', label: t.nav.rest, icon: Coffee },
      ],
    },
  ];

  const handleImportBackup = (data) => {
    if (Array.isArray(data.honestyEntries)) setHonestyEntries(data.honestyEntries);
    if (Array.isArray(data.savedArticles)) setSavedArticles(data.savedArticles);
    if (data.articleNotes && typeof data.articleNotes === 'object') {
      setArticleNotes(data.articleNotes);
    }
    if (Array.isArray(data.microJoys)) setMicroJoys(data.microJoys);
    if (Array.isArray(data.reframes)) setReframes(data.reframes);
    if (Array.isArray(data.comparisonHistory)) {
      setComparisonHistory(data.comparisonHistory);
    }
    if (Array.isArray(data.customFlipCards)) {
      setCustomFlipCards(data.customFlipCards);
    }
    if (data.restStats && typeof data.restStats === 'object') {
      setRestStats(data.restStats);
    }
    if (data.gameState && typeof data.gameState === 'object') {
      setGameState(data.gameState);
    }
  };

  const handleResetAllData = () => {
    setHonestyEntries([]);
    setSavedArticles([]);
    setArticleNotes({});
    setMicroJoys([]);
    setReframes([]);
    setComparisonHistory([]);
    setCustomFlipCards([]);
    setRestStats({ sessions: 0, totalMinutes: 0 });
    setGameState({
      currentIndex: 0,
      stats: INITIAL_GAME_STATS,
      completedSessions: 0,
      history: [],
    });
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const currentNavLabel =
    navGroups.flatMap((g) => g.items).find((i) => i.id === activeTab)?.label ||
    'Sanctuary';

  return (
    <div className={`app-shell ${privacyBlur ? 'privacy-blur' : ''}`}>
      {mobileMenuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="brand-box">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div className="brand-title">
              <Heart size={20} color="var(--accent-primary)" fill="var(--accent-primary)" />
              <span>Sanctuary</span>
            </div>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <p className="brand-subtitle">{t.brandSubtitle}</p>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
          {navGroups.map((group) => (
            <div key={group.label} className="nav-group">
              <span className="nav-group-label">{group.label}</span>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => handleNavigate(item.id)}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div
          className="card-soft"
          style={{ padding: '14px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}
        >
          {t.topbar.localNote}
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <h1 style={{ fontSize: '1.15rem' }}>{currentNavLabel}</h1>
          </div>

          <div className="topbar-actions">
            <button
              className="btn btn-secondary"
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              title="Switch Language (ID / EN)"
              aria-label="Switch language"
            >
              <Globe size={15} />
              <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                {lang === 'id' ? 'ID' : 'EN'}
              </span>
            </button>

            <button
              className={`btn ${privacyBlur ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setPrivacyBlur(!privacyBlur)}
              title="Blur sensitive text"
            >
              {privacyBlur ? <Eye size={16} /> : <EyeOff size={16} />}
              <span style={{ fontSize: '0.84rem' }}>
                {privacyBlur ? t.topbar.privacyActive : t.topbar.privacy}
              </span>
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <SunMedium size={16} />}
            </button>
          </div>
        </header>

        <main className="content-container">
          {activeTab === 'insights' && (
            <InsightsOverview
              lang={lang}
              honestyEntries={honestyEntries}
              microJoys={microJoys}
              savedArticles={savedArticles}
              articleNotes={articleNotes}
              reframes={reframes}
              comparisonHistory={comparisonHistory}
              customFlipCards={customFlipCards}
              restStats={restStats}
              gameState={gameState}
              onNavigate={handleNavigate}
              onImportBackup={handleImportBackup}
              onResetAllData={handleResetAllData}
            />
          )}
          {activeTab === 'honesty' && (
            <HonestySpace
              lang={lang}
              honestyEntries={honestyEntries}
              setHonestyEntries={setHonestyEntries}
              privacyBlur={privacyBlur}
              setPrivacyBlur={setPrivacyBlur}
            />
          )}
          {activeTab === 'articles' && (
            <ArticleHub
              lang={lang}
              savedArticles={savedArticles}
              setSavedArticles={setSavedArticles}
              articleNotes={articleNotes}
              setArticleNotes={setArticleNotes}
            />
          )}
          {activeTab === 'game' && (
            <ScenarioGame lang={lang} gameState={gameState} setGameState={setGameState} />
          )}
          {activeTab === 'matcher' && <ActivityMatcher lang={lang} />}
          {activeTab === 'reframer' && (
            <SelfCriticismReframer lang={lang} reframes={reframes} setReframes={setReframes} />
          )}
          {activeTab === 'comparison' && (
            <ComparisonConsequence
              lang={lang}
              comparisonHistory={comparisonHistory}
              setComparisonHistory={setComparisonHistory}
              onNavigate={handleNavigate}
            />
          )}
          {activeTab === 'microjoy' && (
            <MicroJoyLog lang={lang} microJoys={microJoys} setMicroJoys={setMicroJoys} />
          )}
          {activeTab === 'rest' && (
            <GuiltFreeRest lang={lang} restStats={restStats} setRestStats={setRestStats} />
          )}
          {activeTab === 'myths' && (
            <FlipCards
              lang={lang}
              customFlipCards={customFlipCards}
              setCustomFlipCards={setCustomFlipCards}
            />
          )}
        </main>
      </div>
    </div>
  );
}
