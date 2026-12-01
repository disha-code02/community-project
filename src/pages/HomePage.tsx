import { useMemo, useState } from 'react';
import { ArrowRight, BarChart3, BookOpen, MapPin, Search, ShieldCheck, Utensils } from 'lucide-react';
import {
  Language,
  NATIONAL_DATASETS,
  STATES_NUTRITION_DATA
} from '../data/nutritionData';
import { NavSectionId, TranslationBundle } from '../data/translations';

interface HomePageProps {
  language: Language;
  t: TranslationBundle;
  onNavigate: (section: NavSectionId) => void;
  onSelectStateAndNavigate: (code: string) => void;
}

export function HomePage({
  language,
  t,
  onNavigate,
  onSelectStateAndNavigate
}: HomePageProps) {
  const [quickQuery, setQuickQuery] = useState('');
  const [imgError, setImgError] = useState(false);

  const nfhs5 = NATIONAL_DATASETS.nfhs5;
  const karnataka = STATES_NUTRITION_DATA.find((s) => s.code === 'KA')!;

  const quickMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return STATES_NUTRITION_DATA.slice(0, 6);
    return STATES_NUTRITION_DATA.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.nameKn.toLowerCase().includes(q) ||
        s.code.toLowerCase() === q
    ).slice(0, 8);
  }, [quickQuery]);

  return (
    <div className="space-y-8">
      {/* Hero Split Section */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="text-emerald-700 font-semibold">
                  {language === 'kn' ? 'ಅಂಗನವಾಡಿ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ (0–6 ವರ್ಷ)' : 'Anganwadi Child Nutrition (0–6 Years)'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{language === 'kn' ? 'NFHS-5 (2019–21) ದತ್ತಾಂಶ ಆಧಾರಿತ' : 'Verified NFHS-5 (2019–21) Reference'}</span>
                <span aria-hidden="true">·</span>
                <span>{language === 'kn' ? 'ದ್ವಿಭಾಷಾ ವೇದಿಕೆ' : 'English & Kannada'}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-tight max-w-2xl">
                {t.home.heroHeadline}
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {t.home.heroBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('national-dashboard')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.actions.exploreDashboard}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('nutrition-awareness')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 text-sky-700" />
                <span>{t.actions.awarenessGuide}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-slate-100">
            {!imgError ? (
              <img
                src="/src/assets/images/hero_anganwadi_nutrition_1796140573931.jpg"
                alt="Anganwadi worker serving nutritious meals with ragi, dal, greens, and fruits to young Indian children"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full lg:absolute lg:inset-0 object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-emerald-50 via-sky-50 to-orange-50">
                <Utensils className="w-10 h-10 text-emerald-700 mb-3" />
                <p className="text-sm font-semibold text-slate-800">
                  {language === 'kn' ? 'ಅಂಗನವಾಡಿ ಪೌಷ್ಟಿಕ ಆಹಾರ ಸೇವೆ' : 'Anganwadi Community Nutrition'}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column National Key Indicators Strip */}
      <section aria-label="Key National Indicators">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">
              {t.indicators.stunting} · NFHS-5
            </p>
            <p className="text-3xl font-bold font-mono tabular-nums text-orange-700 mt-2">
              {nfhs5.stunting}%
            </p>
            <p className="text-xs text-slate-600 mt-1.5">
              {language === 'kn' ? 'NFHS-4 (38.4%) ನಿಂದ -2.9% ಇಳಿಕೆ' : 'Down 2.9 pp from NFHS-4 (38.4%)'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">
              {t.indicators.wasting} · NFHS-5
            </p>
            <p className="text-3xl font-bold font-mono tabular-nums text-sky-700 mt-2">
              {nfhs5.wasting}%
            </p>
            <p className="text-xs text-slate-600 mt-1.5">
              {language === 'kn' ? 'NFHS-4 (21.0%) ನಿಂದ -1.7% ಇಳಿಕೆ' : 'Down 1.7 pp from NFHS-4 (21.0%)'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">
              {t.indicators.underweight} · NFHS-5
            </p>
            <p className="text-3xl font-bold font-mono tabular-nums text-emerald-700 mt-2">
              {nfhs5.underweight}%
            </p>
            <p className="text-xs text-slate-600 mt-1.5">
              {language === 'kn' ? 'NFHS-4 (35.8%) ನಿಂದ -3.7% ಇಳಿಕೆ' : 'Down 3.7 pp from NFHS-4 (35.8%)'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">
              {t.indicators.statesRepresented}
            </p>
            <p className="text-3xl font-bold font-mono tabular-nums text-slate-900 mt-2">
              {nfhs5.statesCount}
            </p>
            <p className="text-xs text-slate-600 mt-1.5">
              {language === 'kn' ? '28 ರಾಜ್ಯಗಳು + 8 ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು' : '28 States + 8 Union Territories'}
            </p>
          </div>
        </div>
      </section>

      {/* Two Core Modules + Quick State Jump */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{t.home.module1Title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{t.home.module1Desc}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('national-dashboard')}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{t.nav['national-dashboard']}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('state-comparison')}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{t.nav['state-comparison']}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <Utensils className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{t.home.module2Title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{t.home.module2Desc}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('food-guide')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{t.nav['food-guide']}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('diet-charts')}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{t.nav['diet-charts']}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick State / UT Lookup Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">{t.home.quickStateJump}</h2>
              <span className="text-xs font-mono text-slate-500">NFHS-5</span>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder={t.actions.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
              />
            </div>

            <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
              {quickMatches.map((state) => (
                <button
                  key={state.code}
                  type="button"
                  onClick={() => onSelectStateAndNavigate(state.code)}
                  className="w-full py-2 px-1 flex items-center justify-between gap-3 text-left hover:bg-slate-50 rounded transition-colors"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-sm font-medium text-slate-800 truncate">
                      {language === 'kn' ? state.nameKn : state.name}
                    </span>
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-600 shrink-0">
                    {state.nfhs5.stunting}% / {state.nfhs5.wasting}%
                  </span>
                </button>
              ))}
              {quickMatches.length === 0 && (
                <p className="py-4 text-xs text-slate-500 text-center">
                  {language === 'kn' ? 'ಯಾವುದೇ ರಾಜ್ಯ ಕಂಡುಬಂದಿಲ್ಲ' : 'No matching State or UT found.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Karnataka Spotlight & Data Transparency Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>{language === 'kn' ? 'ಕರ್ನಾಟಕ ಪ್ರಾದೇಶಿಕ ಗಮನ' : 'Regional Spotlight · Karnataka'}</span>
            <span aria-hidden="true">·</span>
            <span>NFHS-5 (2019–21)</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">{t.home.karnatakaSpotlight}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{t.home.karnatakaSpotlightDesc}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-center">
            <span className="block text-xs text-slate-500">{language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್' : 'Stunting'}</span>
            <span className="font-mono font-bold text-lg text-slate-900 tabular-nums">{karnataka.nfhs5.stunting}%</span>
          </div>
          <div className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-center">
            <span className="block text-xs text-slate-500">{language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್' : 'Wasting'}</span>
            <span className="font-mono font-bold text-lg text-emerald-700 tabular-nums">{karnataka.nfhs5.wasting}%</span>
          </div>
          <button
            type="button"
            onClick={() => onSelectStateAndNavigate('KA')}
            className="px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {language === 'kn' ? 'ಕರ್ನಾಟಕ ವಿವರ ನೋಡಿ' : 'Inspect Karnataka'}
          </button>
        </div>
      </section>
    </div>
  );
}
