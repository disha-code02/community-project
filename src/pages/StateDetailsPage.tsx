import { useMemo, useState } from 'react';
import { AlertCircle, MapPin, Search } from 'lucide-react';
import { ChartConfiguration } from 'chart.js/auto';
import {
  KARNATAKA_DISTRICTS_DATA,
  Language,
  NATIONAL_DATASETS,
  STATES_NUTRITION_DATA
} from '../data/nutritionData';
import { TranslationBundle } from '../data/translations';
import { ChartCanvas } from '../components/ChartCanvas';

interface StateDetailsPageProps {
  language: Language;
  t: TranslationBundle;
  selectedStateCode: string;
  onSelectState: (code: string) => void;
}

export function StateDetailsPage({
  language,
  t,
  selectedStateCode,
  onSelectState
}: StateDetailsPageProps) {
  const [searchFilter, setSearchFilter] = useState('');

  const state = useMemo(
    () => STATES_NUTRITION_DATA.find((s) => s.code === selectedStateCode) || STATES_NUTRITION_DATA[0],
    [selectedStateCode]
  );

  const filteredDropdownStates = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    if (!q) return STATES_NUTRITION_DATA;
    return STATES_NUTRITION_DATA.filter(
      (s) => s.name.toLowerCase().includes(q) || s.nameKn.toLowerCase().includes(q)
    );
  }, [searchFilter]);

  const nat5 = NATIONAL_DATASETS.nfhs5;

  const historicalChartConfig = useMemo<ChartConfiguration<'bar'>>(
    () => ({
      type: 'bar',
      data: {
        labels: [
          language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್' : 'Stunting',
          language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್' : 'Wasting',
          language === 'kn' ? 'ತೂಕ ಕೊರತೆ' : 'Underweight'
        ],
        datasets: [
          {
            label: `${state.name} NFHS-4 (2015–16)`,
            data: [state.nfhs4.stunting, state.nfhs4.wasting, state.nfhs4.underweight],
            backgroundColor: '#94a3b8',
            borderRadius: 4
          },
          {
            label: `${state.name} NFHS-5 (2019–21)`,
            data: [state.nfhs5.stunting, state.nfhs5.wasting, state.nfhs5.underweight],
            backgroundColor: '#0284c7',
            borderRadius: 4
          },
          {
            label: `${t.indicators.nationalAvg} (NFHS-5)`,
            data: [nat5.stunting, nat5.wasting, nat5.underweight],
            backgroundColor: '#ea580c',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 55,
            ticks: { callback: (v) => `${v}%` },
            grid: { color: '#f1f5f9' }
          },
          x: { grid: { display: false } }
        }
      }
    }),
    [language, nat5, state, t.indicators.nationalAvg]
  );

  const karnatakaDistrictChartConfig = useMemo<ChartConfiguration<'bar'>>(
    () => ({
      type: 'bar',
      data: {
        labels: KARNATAKA_DISTRICTS_DATA.map((d) => (language === 'kn' ? d.districtKn : d.district)),
        datasets: [
          {
            label: language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್ (%)' : 'Stunting (%)',
            data: KARNATAKA_DISTRICTS_DATA.map((d) => d.stunting),
            backgroundColor: '#ea580c',
            borderRadius: 4
          },
          {
            label: language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್ (%)' : 'Wasting (%)',
            data: KARNATAKA_DISTRICTS_DATA.map((d) => d.wasting),
            backgroundColor: '#0284c7',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 55,
            ticks: { callback: (v) => `${v}%` },
            grid: { color: '#f1f5f9' }
          },
          x: { grid: { display: false } }
        }
      }
    }),
    [language]
  );

  const deltaStunting = +(state.nfhs5.stunting - state.nfhs4.stunting).toFixed(1);
  const deltaWasting = +(state.nfhs5.wasting - state.nfhs4.wasting).toFixed(1);
  const deltaUnderweight = +(state.nfhs5.underweight - state.nfhs4.underweight).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Page Title & Searchable State Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.stateDetails.title}</h1>
          <p className="text-sm text-slate-600 mt-1">{t.stateDetails.subtitle}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={language === 'kn' ? 'ರಾಜ್ಯ ಫಿಲ್ಟರ್ ಮಾಡಿ...' : 'Filter list...'}
              className="w-full sm:w-44 pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>
          <select
            value={state.code}
            onChange={(e) => onSelectState(e.target.value)}
            aria-label={t.stateDetails.selectState}
            className="px-3 py-2 text-sm font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
          >
            {filteredDropdownStates.map((s) => (
              <option key={s.code} value={s.code}>
                {language === 'kn' ? `${s.nameKn} (${s.name})` : s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* State Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 font-medium text-sky-700">
                <MapPin className="w-3.5 h-3.5" />
                {state.type}
              </span>
              <span aria-hidden="true">·</span>
              <span>{state.region} Region</span>
              <span aria-hidden="true">·</span>
              <span>Source: MoHFW NFHS-5 (2019–21)</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">
              {language === 'kn' ? `${state.nameKn} (${state.name})` : state.name}
            </h2>
          </div>

          <div className="text-xs text-slate-600 font-mono">
            NFHS-5 Anaemia (6–59m): <strong className="text-slate-900">{state.nfhs5.anaemia6to59m}%</strong>
          </div>
        </div>

        {/* 4 State Metric Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StateMetricBox
            title={t.indicators.stunting}
            value={state.nfhs5.stunting}
            natAvg={nat5.stunting}
            nfhs4Delta={deltaStunting}
            accentText="text-orange-700"
            vsLabel={t.stateDetails.vsNational}
          />
          <StateMetricBox
            title={t.indicators.wasting}
            value={state.nfhs5.wasting}
            natAvg={nat5.wasting}
            nfhs4Delta={deltaWasting}
            accentText="text-sky-700"
            vsLabel={t.stateDetails.vsNational}
          />
          <StateMetricBox
            title={t.indicators.underweight}
            value={state.nfhs5.underweight}
            natAvg={nat5.underweight}
            nfhs4Delta={deltaUnderweight}
            accentText="text-emerald-700"
            vsLabel={t.stateDetails.vsNational}
          />
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-medium text-slate-500">{t.indicators.severeWasting}</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1.5">
              {state.nfhs5.severeWasting}%
            </p>
            <p className="text-xs text-slate-600 mt-1">
              India Avg: <span className="font-mono">7.7%</span> (NFHS-5)
            </p>
          </div>
        </div>
      </div>

      {/* Historical Chart & Demo Operational Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 md:p-6">
          <h3 className="text-base font-bold text-slate-900">{t.stateDetails.historicalTitle}</h3>
          <p className="text-xs text-slate-500 mt-0.5 mb-4">
            {language === 'kn'
              ? 'NFHS-4 (2015–16), NFHS-5 (2019–21) ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಸರಾಸರಿ ಹೋಲಿಕೆ'
              : 'Direct comparison of NFHS-4 (2015–16) and NFHS-5 (2019–21) indicators with India National Average'}
          </p>
          <ChartCanvas
            config={historicalChartConfig}
            heightClass="h-72"
            ariaLabel={`${state.name} historical nutrition trend chart`}
          />
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 md:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">{t.stateDetails.demoOperationsTitle}</h3>
              <span className="text-xs font-mono font-semibold text-orange-700">DEMO DATA</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'kn'
                ? 'ಕೆಳಗಿನ ಅಂಗನವಾಡಿ ಕೇಂದ್ರ ಮತ್ತು ಫಲಾನುಭವಿ ಸಂಖ್ಯೆಗಳು POSHAN ಟ್ರ್ಯಾಕರ್ ಮಾದರಿಯನ್ನು ತೋರಿಸುವ DEMO DATA ಆಗಿವೆ.'
                : 'Illustrative operational metrics modeled on ICDS/POSHAN Tracker reporting structure. Kept distinct from NFHS survey percentages.'}
            </p>

            <div className="divide-y divide-slate-100 text-sm pt-2">
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-600">
                  {language === 'kn' ? 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು (DEMO)' : 'Sample Anganwadi Centres'}
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {state.demoOperational.anganwadiCentres.toLocaleString()}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-600">
                  {language === 'kn' ? 'ನೋಂದಾಯಿತ ಮಕ್ಕಳು 0–6ವ (DEMO)' : 'Sample Registered Children (0–6y)'}
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {state.demoOperational.childrenRegistered0to6y.toLocaleString()}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-600">
                  {language === 'kn' ? 'ಪೂರಕ ಪೌಷ್ಟಿಕಾಂಶ SNP ಕವರೇಜ್ (DEMO)' : 'Sample SNP Coverage'}
                </span>
                <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                  {state.demoOperational.snpCoveragePct}%
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-600">
                  {language === 'kn' ? 'ಬೆಳವಣಿಗೆ ಮಾಪನ ಕವರೇಜ್ (DEMO)' : 'Sample Growth Monitoring'}
                </span>
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  {state.demoOperational.growthMonitoringPct}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* District-Level Statistics */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {t.stateDetails.districtTitle} · {language === 'kn' ? state.nameKn : state.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.stateDetails.districtNote}</p>
          </div>
          {state.code !== 'KA' && (
            <button
              type="button"
              onClick={() => onSelectState('KA')}
              className="text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap self-start"
            >
              {language === 'kn' ? 'ಕರ್ನಾಟಕ ಜಿಲ್ಲಾ ವರದಿ ನೋಡಿ →' : 'View Karnataka District Breakdown →'}
            </button>
          )}
        </div>

        {state.code === 'KA' ? (
          <div className="space-y-6">
            <ChartCanvas
              config={karnatakaDistrictChartConfig}
              heightClass="h-72"
              ariaLabel="Karnataka district-wise stunting and wasting bar chart"
            />
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2.5 px-4">{language === 'kn' ? 'ಜಿಲ್ಲೆ' : 'District'}</th>
                    <th className="py-2.5 px-4 text-right">{language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್ (NFHS-5)' : 'Stunting (NFHS-5)'}</th>
                    <th className="py-2.5 px-4 text-right">{language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್ (NFHS-5)' : 'Wasting (NFHS-5)'}</th>
                    <th className="py-2.5 px-4 text-right">{language === 'kn' ? 'ತೂಕ ಕೊರತೆ (NFHS-5)' : 'Underweight (NFHS-5)'}</th>
                    <th className="py-2.5 px-4 text-right">{language === 'kn' ? 'SNP ಕವರೇಜ್ (DEMO)' : 'SNP Coverage (DEMO)'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {KARNATAKA_DISTRICTS_DATA.map((d) => (
                    <tr key={d.district} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-medium text-slate-900">
                        {language === 'kn' ? d.districtKn : d.district}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-orange-700 font-semibold">
                        {d.stunting}%
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-sky-700">
                        {d.wasting}%
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-slate-700">
                        {d.underweight}%
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-emerald-700">
                        {d.snpCoverageDemo}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                {language === 'kn'
                  ? `${state.nameKn} ಜಿಲ್ಲಾವಾರು ಮೈಕ್ರೋ-ಡೇಟಾ ಏಕೀಕರಣಕ್ಕೆ ಸಿದ್ಧವಾಗಿದೆ`
                  : `District-level Fact Sheet integration ready for ${state.name}`}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'kn'
                  ? 'ಪ್ರಸ್ತುತ ಈ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕರ್ನಾಟಕದ 10 ಪ್ರಮುಖ ಜಿಲ್ಲೆಗಳ NFHS-5 ಜಿಲ್ಲಾ ವರದಿಗಳನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಸಂಯೋಜಿಸಲಾಗಿದೆ. ಇತರ ರಾಜ್ಯಗಳ ಜಿಲ್ಲಾವಾರು ವಿವರಗಳನ್ನು ಅಧಿಕೃತ NFHS-5 ಅಥವಾ POSHAN ಟ್ರ್ಯಾಕರ್ API ಮೂಲಕ ಸುಲಭವಾಗಿ ಸೇರಿಸಬಹುದು.'
                  : 'To uphold strict data accuracy without fabricating district statistics, full NFHS-5 district tables are currently embedded for Karnataka (10 major districts). Additional state district datasets can be connected directly via verified MoHFW / POSHAN Tracker JSON endpoints.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StateMetricBox({
  title,
  value,
  natAvg,
  nfhs4Delta,
  accentText,
  vsLabel
}: {
  title: string;
  value: number;
  natAvg: number;
  nfhs4Delta: number;
  accentText: string;
  vsLabel: string;
}) {
  const diffNat = +(value - natAvg).toFixed(1);
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
      <p className="text-xs font-medium text-slate-500">{title}</p>
      <p className={`text-2xl font-bold font-mono tabular-nums mt-1.5 ${accentText}`}>{value}%</p>
      <div className="text-xs text-slate-600 mt-1 space-y-0.5">
        <p className="font-mono tabular-nums">
          {diffNat > 0 ? `+${diffNat} pp` : `${diffNat} pp`} {vsLabel}
        </p>
        <p className="text-slate-500 font-mono tabular-nums">
          NFHS-4→5: {nfhs4Delta > 0 ? `+${nfhs4Delta}` : nfhs4Delta} pp
        </p>
      </div>
    </div>
  );
}
