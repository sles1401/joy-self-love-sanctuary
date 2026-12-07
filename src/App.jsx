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
} from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_GAME_STATS } from './data/scenarioGameData';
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

const NAV_GROUPS = [
  {
    label: 'Ringkasan',
    items: [
      { id: 'insights', label: 'Personal Insights', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Kejujuran & Perspektif',
    items: [
      { id: 'honesty', label: 'Ruang Jujur', icon: Heart },
      { id: 'articles', label: 'Artikel & Perspektif', icon: BookOpen },
      { id: 'reframer', label: 'Ubah Kritik Diri', icon: Feather },
      { id: 'comparison', label: 'Comparison Ripple', icon: GitBranch },
      { id: 'myths', label: 'Mitos vs Realita', icon: Layers },
    ],
  },
  {
    label: 'Bermain & Merawat Diri',
    items: [
      { id: 'game', label: 'Game: Memilih Diri', icon: Gamepad2 },
      { id: 'matcher', label: 'Pencocok Aktivitas', icon: BatteryCharging },
      { id: 'microjoy', label: 'Log Micro-Joy', icon: Sun },
      { id: 'rest', label: 'Mode Istirahat', icon: Coffee },
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage('sanctuary_active_tab', 'insights');
  const [theme, setTheme] = useLocalStorage('sanctuary_theme', 'light');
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

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const currentNavLabel =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === activeTab)?.label ||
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
              aria-label="Tutup menu"
            >
              <X size={18} />
            </button>
          </div>
          <p className="brand-subtitle">Joy &amp; Self-Love Space</p>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
          {NAV_GROUPS.map((group) => (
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
          Semua jurnal &amp; progres tersimpan aman di browser perangkatmu.
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu"
            >
              <Menu size={18} />
            </button>
            <h1 style={{ fontSize: '1.15rem' }}>{currentNavLabel}</h1>
          </div>

          <div className="topbar-actions">
            <button
              className={`btn ${privacyBlur ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setPrivacyBlur(!privacyBlur)}
              title="Samarkan teks sensitif"
            >
              {privacyBlur ? <Eye size={16} /> : <EyeOff size={16} />}
              <span style={{ fontSize: '0.84rem' }}>
                {privacyBlur ? 'Privasi Aktif' : 'Privasi'}
              </span>
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label="Ganti tema"
            >
              {theme === 'light' ? <Moon size={16} /> : <SunMedium size={16} />}
            </button>
          </div>
        </header>

        <main className="content-container">
          {activeTab === 'insights' && (
            <InsightsOverview
              honestyEntries={honestyEntries}
              microJoys={microJoys}
              savedArticles={savedArticles}
              articleNotes={articleNotes}
              reframes={reframes}
              comparisonHistory={comparisonHistory}
              restStats={restStats}
              gameState={gameState}
              onNavigate={handleNavigate}
              onImportBackup={handleImportBackup}
              onResetAllData={handleResetAllData}
            />
          )}
          {activeTab === 'honesty' && (
            <HonestySpace
              honestyEntries={honestyEntries}
              setHonestyEntries={setHonestyEntries}
              privacyBlur={privacyBlur}
              setPrivacyBlur={setPrivacyBlur}
            />
          )}
          {activeTab === 'articles' && (
            <ArticleHub
              savedArticles={savedArticles}
              setSavedArticles={setSavedArticles}
              articleNotes={articleNotes}
              setArticleNotes={setArticleNotes}
            />
          )}
          {activeTab === 'game' && (
            <ScenarioGame gameState={gameState} setGameState={setGameState} />
          )}
          {activeTab === 'matcher' && <ActivityMatcher />}
          {activeTab === 'reframer' && (
            <SelfCriticismReframer reframes={reframes} setReframes={setReframes} />
          )}
          {activeTab === 'comparison' && (
            <ComparisonConsequence
              comparisonHistory={comparisonHistory}
              setComparisonHistory={setComparisonHistory}
              onNavigate={handleNavigate}
            />
          )}
          {activeTab === 'microjoy' && (
            <MicroJoyLog microJoys={microJoys} setMicroJoys={setMicroJoys} />
          )}
          {activeTab === 'rest' && (
            <GuiltFreeRest restStats={restStats} setRestStats={setRestStats} />
          )}
          {activeTab === 'myths' && <FlipCards />}
        </main>
      </div>
    </div>
  );
}
