import { useMemo, useState } from 'react';
import { Info, AlertTriangle } from 'lucide-react';
import { ChartConfiguration } from 'chart.js/auto';
import {
  Language,
  MetricKey,
  NATIONAL_DATASETS,
  NATIONAL_HISTORICAL_TREND,
  STATES_NUTRITION_DATA,
  SurveyDatasetId
} from '../data/nutritionData';
import { TranslationBundle } from '../data/translations';
import { ChartCanvas } from '../components/ChartCanvas';
import { IndiaNutritionMap } from '../components/IndiaNutritionMap';

interface NationalDashboardPageProps {
  language: Language;
  t: TranslationBundle;
  selectedStateCode: string;
  onSelectState: (code: string) => void;
  onInspectState: (code: string) => void;
}

export function NationalDashboardPage({
  language,
  t,
  selectedStateCode,
  onSelectState,
  onInspectState
}: NationalDashboardPageProps) {
  const [datasetId, setDatasetId] = useState<SurveyDatasetId>('nfhs5');
  const [mapMetric, setMapMetric] = useState<MetricKey>('stunting');
  const [chartMetric, setChartMetric] = useState<MetricKey>('stunting');
  const [chartMode, setChartMode] = useState<'highest' | 'lowest'>('highest');

  const dataset = NATIONAL_DATASETS[datasetId];

  // Year-wise National Trend Chart (NFHS-3 to NFHS-5)
  const trendChartConfig = useMemo<ChartConfiguration<'line'>>(
    () => ({
      type: 'line',
      data: {
        labels: NATIONAL_HISTORICAL_TREND.map((d) => d.survey),
        datasets: [
          {
            label: language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್ (%)' : 'Stunting (%)',
            data: NATIONAL_HISTORICAL_TREND.map((d) => d.stunting),
            borderColor: '#ea580c',
            backgroundColor: 'rgba(234, 88, 12, 0.12)',
            borderWidth: 2.5,
            tension: 0.25,
            pointRadius: 5,
            pointBackgroundColor: '#ea580c'
          },
          {
            label: language === 'kn' ? 'ತೂಕ ಕೊರತೆ (%)' : 'Underweight (%)',
            data: NATIONAL_HISTORICAL_TREND.map((d) => d.underweight),
            borderColor: '#0284c7',
            backgroundColor: 'rgba(2, 132, 199, 0.12)',
            borderWidth: 2.5,
            tension: 0.25,
            pointRadius: 5,
            pointBackgroundColor: '#0284c7'
          },
          {
            label: language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್ (%)' : 'Wasting (%)',
            data: NATIONAL_HISTORICAL_TREND.map((d) => d.wasting),
            borderColor: '#15803d',
            backgroundColor: 'rgba(21, 128, 61, 0.12)',
            borderWidth: 2.5,
            tension: 0.25,
            pointRadius: 5,
            pointBackgroundColor: '#15803d'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 55,
            ticks: { callback: (val) => `${val}%` },
            grid: { color: '#f1f5f9' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    }),
    [language]
  );

  // State Comparison vs National Average Chart
  const stateRankingConfig = useMemo<ChartConfiguration<'bar'>>(() => {
    const useNfhs4 = datasetId === 'nfhs4';
    const natVal = useNfhs4 ? NATIONAL_DATASETS.nfhs4[chartMetric] : NATIONAL_DATASETS.nfhs5[chartMetric];

    const sorted = [...STATES_NUTRITION_DATA].sort((a, b) => {
      const valA = useNfhs4 ? a.nfhs4[chartMetric] : a.nfhs5[chartMetric];
      const valB = useNfhs4 ? b.nfhs4[chartMetric] : b.nfhs5[chartMetric];
      return chartMode === 'highest' ? valB - valA : valA - valB;
    });

    const top10 = sorted.slice(0, 10);

    return {
      type: 'bar',
      data: {
        labels: top10.map((s) => (language === 'kn' ? s.nameKn : s.name)),
        datasets: [
          {
            label: `${chartMetric.charAt(0).toUpperCase() + chartMetric.slice(1)} (%)`,
            data: top10.map((s) => (useNfhs4 ? s.nfhs4[chartMetric] : s.nfhs5[chartMetric])),
            backgroundColor: chartMode === 'highest' ? '#ea580c' : '#15803d',
            borderRadius: 4,
            barThickness: 18
          },
          {
            label: `${t.indicators.nationalAvg} (${natVal}%)`,
            data: top10.map(() => natVal),
            backgroundColor: '#cbd5e1',
            borderRadius: 4,
            barThickness: 8
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } }
        },
        scales: {
          x: {
            beginAtZero: true,
            max: 55,
            ticks: { callback: (val) => `${val}%` },
            grid: { color: '#f1f5f9' }
          },
          y: {
            grid: { display: false }
          }
        }
      }
    };
  }, [chartMetric, chartMode, datasetId, language, t.indicators.nationalAvg]);

  return (
    <div className="space-y-6">
      {/* Header + Dataset Selector */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.dashboard.title}</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">{t.dashboard.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          {(['nfhs5', 'nfhs4', 'demo_operational'] as SurveyDatasetId[]).map((id) => {
            const meta = NATIONAL_DATASETS[id];
            const active = datasetId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setDatasetId(id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? meta.isDemo
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {language === 'kn' ? meta.labelKn : meta.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Data Provenance & Transparency Bar */}
      <div
        className={`rounded-xl border p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs ${
          dataset.isDemo
            ? 'bg-orange-50/70 border-orange-200 text-orange-950'
            : 'bg-sky-50/60 border-sky-200 text-slate-800'
        }`}
      >
        <div className="flex items-start gap-2.5">
          {dataset.isDemo ? (
            <AlertTriangle className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" />
          ) : (
            <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <p className="font-semibold">
              {t.dashboard.sourceLabel}: {language === 'kn' ? dataset.sourceKn : dataset.source}
            </p>
            <p className="text-slate-600">
              {language === 'kn' ? dataset.methodologyNoteKn : dataset.methodologyNote}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-slate-700">
          <span>
            {t.dashboard.reportingYearLabel}: <strong>{dataset.reportingYear}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {t.dashboard.lastUpdatedLabel}: <strong>{dataset.lastUpdated}</strong>
          </span>
        </div>
      </div>

      {/* 6 National KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{dataset.totalChildrenLabel}</p>
          <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 mt-2">
            {dataset.totalChildrenValue}
          </p>
          <p className="text-xs text-slate-500 mt-1.5">
            {dataset.isDemo ? 'DEMO DATA · Illustrative 0–6y ICDS Scope' : `Reporting Year: ${dataset.reportingYear}`}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.indicators.stunting}</p>
          <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-orange-700 mt-2">
            {dataset.stunting}%
          </p>
          <p className="text-xs text-slate-600 mt-1.5">{t.indicators.stuntingDesc}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.indicators.wasting}</p>
          <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-sky-700 mt-2">
            {dataset.wasting}%
          </p>
          <p className="text-xs text-slate-600 mt-1.5">{t.indicators.wastingDesc}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.indicators.underweight}</p>
          <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-700 mt-2">
            {dataset.underweight}%
          </p>
          <p className="text-xs text-slate-600 mt-1.5">{t.indicators.underweightDesc}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{dataset.coverageLabel}</p>
          <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 mt-2">
            {dataset.coverageValue}
          </p>
          <p className="text-xs text-slate-600 mt-1.5">
            {dataset.isDemo
              ? 'Structured Demo SNP Coverage across 13.9L+ centres'
              : 'NFHS Under-5 Anaemia (<11.0 g/dL) benchmark'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">{t.indicators.statesRepresented}</p>
          <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 mt-2">
            {dataset.statesCount}
          </p>
          <p className="text-xs text-slate-600 mt-1.5">
            {language === 'kn' ? '28 ರಾಜ್ಯಗಳು + 8 ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು' : 'All 28 States & 8 Union Territories'}
          </p>
        </div>
      </div>

      {/* Interactive India Map */}
      <IndiaNutritionMap
        language={language}
        activeMetric={mapMetric}
        onMetricChange={setMapMetric}
        selectedStateCode={selectedStateCode}
        onSelectState={onSelectState}
        onInspectState={onInspectState}
      />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 md:p-6">
          <div className="mb-4">
            <h3 className="text-base font-bold text-slate-900">{t.dashboard.trendTitle}</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'kn'
                ? 'NFHS-3 (2005–06), NFHS-4 (2015–16) ಮತ್ತು NFHS-5 (2019–21) ರಾಷ್ಟ್ರೀಯ ಪ್ರಗತಿ'
                : 'Verified MoHFW multi-round survey progression for children under 5 years'}
            </p>
          </div>
          <ChartCanvas
            config={trendChartConfig}
            heightClass="h-80"
            ariaLabel="Year-wise national child nutrition trends chart"
          />
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {t.dashboard.burdenChartTitle} ({datasetId === 'nfhs4' ? 'NFHS-4' : 'NFHS-5'})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'kn'
                  ? 'ರಾಷ್ಟ್ರೀಯ ಸರಾಸರಿಯೊಂದಿಗೆ ಅತ್ಯಧಿಕ ಅಥವಾ ಕನಿಷ್ಠ ಪ್ರಮಾಣದ 10 ರಾಜ್ಯಗಳು'
                  : 'Top 10 states compared directly against the India national average'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={chartMetric}
                onChange={(e) => setChartMetric(e.target.value as MetricKey)}
                aria-label="Select chart metric"
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
              >
                <option value="stunting">Stunting</option>
                <option value="wasting">Wasting</option>
                <option value="underweight">Underweight</option>
              </select>
              <div className="inline-flex p-0.5 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setChartMode('highest')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                    chartMode === 'highest' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {language === 'kn' ? 'ಗರಿಷ್ಠ 10' : 'Highest 10'}
                </button>
                <button
                  type="button"
                  onClick={() => setChartMode('lowest')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                    chartMode === 'lowest' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {language === 'kn' ? 'ಕನಿಷ್ಠ 10' : 'Lowest 10'}
                </button>
              </div>
            </div>
          </div>

          <ChartCanvas
            config={stateRankingConfig}
            heightClass="h-80"
            ariaLabel="State comparison against national average bar chart"
          />
        </div>
      </div>
    </div>
  );
}
