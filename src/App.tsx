import { useState } from 'react';
import {
  Apple,
  BarChart3,
  BookOpen,
  CalendarClock,
  Download,
  GitCompare,
  Home,
  Info,
  Languages,
  MapPin,
  Menu,
  X
} from 'lucide-react';
import { Language, STATES_NUTRITION_DATA } from './data/nutritionData';
import { NavSectionId, TRANSLATIONS } from './data/translations';
import { downloadNutritionReport } from './utils/reportGenerator';
import { HomePage } from './pages/HomePage';
import { NationalDashboardPage } from './pages/NationalDashboardPage';
import { StateComparisonPage } from './pages/StateComparisonPage';
import { StateDetailsPage } from './pages/StateDetailsPage';
import { NutritionAwarenessPage } from './pages/NutritionAwarenessPage';
import { FoodGuidePage } from './pages/FoodGuidePage';
import { DietChartsPage } from './pages/DietChartsPage';
import { AboutProjectPage } from './pages/AboutProjectPage';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [selectedStateCode, setSelectedStateCode] = useState<string>('KA');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const t = TRANSLATIONS[language];

  const handleNavigate = (section: NavSectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectState = (code: string) => {
    setSelectedStateCode(code);
    handleNavigate('state-details');
  };

  const handleDownloadReport = () => {
    downloadNutritionReport(language, selectedStateCode);
  };

  const monitoringItems: { id: NavSectionId; icon: typeof Home }[] = [
    { id: 'home', icon: Home },
    { id: 'national-dashboard', icon: BarChart3 },
    { id: 'state-comparison', icon: GitCompare },
    { id: 'state-details', icon: MapPin }
  ];

  const awarenessItems: { id: NavSectionId; icon: typeof BookOpen }[] = [
    { id: 'nutrition-awareness', icon: BookOpen },
    { id: 'food-guide', icon: Apple },
    { id: 'diet-charts', icon: CalendarClock },
    { id: 'about', icon: Info }
  ];

  const currentStateName =
    STATES_NUTRITION_DATA.find((s) => s.code === selectedStateCode)?.name || 'Karnataka';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200 z-30">
        <div className="h-16 px-5 flex items-center border-b border-slate-200">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
          >
            <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap block">
              {t.portalTitle}
            </span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6" aria-label="Main Navigation">
          <div>
            <p className="px-3 mb-2 text-xs font-semibold text-slate-400">
              {t.navGroups.monitoring}
            </p>
            <div className="space-y-1">
              {monitoringItems.map(({ id, icon: Icon }) => {
                const active = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-emerald-50 text-emerald-800 font-semibold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-700' : 'text-slate-400'}`} />
                    <span className="truncate">{t.nav[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="px-3 mb-2 text-xs font-semibold text-slate-400">
              {t.navGroups.awareness}
            </p>
            <div className="space-y-1">
              {awarenessItems.map(({ id, icon: Icon }) => {
                const active = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-emerald-50 text-emerald-800 font-semibold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-700' : 'text-slate-400'}`} />
                    <span className="truncate">{t.nav[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-2.5">
          <button
            type="button"
            onClick={handleDownloadReport}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.actions.downloadReport}</span>
          </button>
          <p className="text-[11px] text-slate-500 text-center">
            {language === 'kn' ? 'ಸಕ್ರಿಯ ರಾಜ್ಯ:' : 'Active Profile:'} {currentStateName}
          </p>
        </div>
      </aside>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full border-r border-slate-200 flex flex-col z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-slate-200">
              <span className="text-base font-bold text-slate-900">{t.portalTitle}</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-5" aria-label="Mobile Navigation">
              <div>
                <p className="px-3 mb-1.5 text-xs font-semibold text-slate-400">
                  {t.navGroups.monitoring}
                </p>
                <div className="space-y-1">
                  {monitoringItems.map(({ id, icon: Icon }) => {
                    const active = activeSection === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleNavigate(id)}
                        className={`w-full flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-lg ${
                          active
                            ? 'bg-emerald-50 text-emerald-800 font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{t.nav[id]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="px-3 mb-1.5 text-xs font-semibold text-slate-400">
                  {t.navGroups.awareness}
                </p>
                <div className="space-y-1">
                  {awarenessItems.map(({ id, icon: Icon }) => {
                    const active = activeSection === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleNavigate(id)}
                        className={`w-full flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-lg ${
                          active
                            ? 'bg-emerald-50 text-emerald-800 font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{t.nav[id]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </nav>

            <div className="p-4 border-t border-slate-200">
              <button
                type="button"
                onClick={handleDownloadReport}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-xs font-semibold rounded-lg"
              >
                <Download className="w-4 h-4" />
                <span>{t.actions.downloadReport}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Compact Single-Row Top Bar (<= 15% mobile height) */}
        <header className="sticky top-0 z-20 h-14 sm:h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-lg shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="font-semibold text-slate-500 hidden sm:inline whitespace-nowrap">
                {t.portalTitle}
              </span>
              <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-bold text-slate-900 truncate">
                {t.nav[activeSection]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage((prev) => (prev === 'en' ? 'kn' : 'en'))}
              aria-label="Toggle language between English and Kannada"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Languages className="w-3.5 h-3.5 text-sky-700" />
              <span>{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>
          </div>
        </header>

        {/* Active Page Viewport */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeSection === 'home' && (
            <HomePage
              language={language}
              t={t}
              onNavigate={handleNavigate}
              onSelectStateAndNavigate={handleInspectState}
            />
          )}

          {activeSection === 'national-dashboard' && (
            <NationalDashboardPage
              language={language}
              t={t}
              selectedStateCode={selectedStateCode}
              onSelectState={setSelectedStateCode}
              onInspectState={handleInspectState}
            />
          )}

          {activeSection === 'state-comparison' && (
            <StateComparisonPage
              language={language}
              t={t}
              onInspectState={handleInspectState}
            />
          )}

          {activeSection === 'state-details' && (
            <StateDetailsPage
              language={language}
              t={t}
              selectedStateCode={selectedStateCode}
              onSelectState={setSelectedStateCode}
            />
          )}

          {activeSection === 'nutrition-awareness' && (
            <NutritionAwarenessPage language={language} t={t} />
          )}

          {activeSection === 'food-guide' && <FoodGuidePage language={language} t={t} />}

          {activeSection === 'diet-charts' && (
            <DietChartsPage
              language={language}
              t={t}
              onDownloadReport={handleDownloadReport}
            />
          )}

          {activeSection === 'about' && <AboutProjectPage language={language} t={t} />}
        </main>

        {/* Clean Institutional Footer */}
        <footer className="bg-white border-t border-slate-200 px-4 sm:px-6 lg:px-8 py-6 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-500">
            <div className="space-y-1">
              <p className="font-semibold text-slate-700">{t.footer.projectCredit}</p>
              <p>{t.footer.dataNotice}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => handleNavigate('national-dashboard')}
                className="hover:text-slate-900 font-medium"
              >
                {t.nav['national-dashboard']}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('diet-charts')}
                className="hover:text-slate-900 font-medium"
              >
                {t.nav['diet-charts']}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('about')}
                className="hover:text-slate-900 font-medium"
              >
                {t.nav.about}
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
