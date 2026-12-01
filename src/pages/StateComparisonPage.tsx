import { useMemo, useState } from 'react';
import { ArrowUpDown, Plus, Search, X } from 'lucide-react';
import { ChartConfiguration } from 'chart.js/auto';
import {
  Language,
  NATIONAL_DATASETS,
  STATES_NUTRITION_DATA
} from '../data/nutritionData';
import { TranslationBundle } from '../data/translations';
import { ChartCanvas } from '../components/ChartCanvas';

interface StateComparisonPageProps {
  language: Language;
  t: TranslationBundle;
  onInspectState: (code: string) => void;
}

type SortColumn = 'name' | 'stunting' | 'wasting' | 'underweight' | 'anaemia';

export function StateComparisonPage({
  language,
  t,
  onInspectState
}: StateComparisonPageProps) {
  const [selectedCodes, setSelectedCodes] = useState<string[]>(['KA', 'KL', 'MH', 'BR', 'TN']);
  const [surveyYear, setSurveyYear] = useState<'nfhs5' | 'nfhs4'>('nfhs5');
  const [addCode, setAddCode] = useState<string>('UP');
  const [tableQuery, setTableQuery] = useState<string>('');
  const [sortCol, setSortCol] = useState<SortColumn>('stunting');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  const selectedStates = useMemo(
    () =>
      selectedCodes
        .map((c) => STATES_NUTRITION_DATA.find((s) => s.code === c))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [selectedCodes]
  );

  const handleAddState = (code: string) => {
    if (!code || selectedCodes.includes(code) || selectedCodes.length >= 6) return;
    setSelectedCodes([...selectedCodes, code]);
  };

  const handleRemoveState = (code: string) => {
    if (selectedCodes.length <= 2) return;
    setSelectedCodes(selectedCodes.filter((c) => c !== code));
  };

  const applyPreset = (codes: string[]) => {
    setSelectedCodes(codes);
  };

  const natRef = surveyYear === 'nfhs5' ? NATIONAL_DATASETS.nfhs5 : NATIONAL_DATASETS.nfhs4;

  const comparisonChartConfig = useMemo<ChartConfiguration<'bar'>>(() => {
    return {
      type: 'bar',
      data: {
        labels: [
          ...selectedStates.map((s) => (language === 'kn' ? s.nameKn : s.name)),
          language === 'kn' ? 'ಭಾರತ ಸರಾಸರಿ' : 'India National Avg'
        ],
        datasets: [
          {
            label: language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್ (%)' : 'Stunting (%)',
            data: [
              ...selectedStates.map((s) => s[surveyYear].stunting),
              natRef.stunting
            ],
            backgroundColor: '#ea580c',
            borderRadius: 4
          },
          {
            label: language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್ (%)' : 'Wasting (%)',
            data: [
              ...selectedStates.map((s) => s[surveyYear].wasting),
              natRef.wasting
            ],
            backgroundColor: '#0284c7',
            borderRadius: 4
          },
          {
            label: language === 'kn' ? 'ತೂಕ ಕೊರತೆ (%)' : 'Underweight (%)',
            data: [
              ...selectedStates.map((s) => s[surveyYear].underweight),
              natRef.underweight
            ],
            backgroundColor: '#15803d',
            borderRadius: 4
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
            ticks: { callback: (v) => `${v}%` },
            grid: { color: '#f1f5f9' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    };
  }, [language, natRef, selectedStates, surveyYear]);

  const sortedFilteredStates = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    const list = STATES_NUTRITION_DATA.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.nameKn.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q)
    );

    return [...list].sort((a, b) => {
      let diff = 0;
      if (sortCol === 'name') {
        diff = a.name.localeCompare(b.name);
      } else if (sortCol === 'anaemia') {
        diff = a.nfhs5.anaemia6to59m - b.nfhs5.anaemia6to59m;
      } else {
        diff = a[surveyYear][sortCol] - b[surveyYear][sortCol];
      }
      return sortAsc ? diff : -diff;
    });
  }, [sortAsc, sortCol, surveyYear, tableQuery]);

  const toggleSort = (col: SortColumn) => {
    if (sortCol === col) {
      setSortAsc(!sortAsc);
    } else {
      setSortCol(col);
      setSortAsc(col === 'name');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.comparison.title}</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">{t.comparison.subtitle}</p>
        </div>

        <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setSurveyYear('nfhs5')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              surveyYear === 'nfhs5' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-700'
            }`}
          >
            NFHS-5 (2019–21)
          </button>
          <button
            type="button"
            onClick={() => setSurveyYear('nfhs4')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              surveyYear === 'nfhs4' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-700'
            }`}
          >
            NFHS-4 (2015–16)
          </button>
        </div>
      </div>

      {/* Interactive Multi-State Selector Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-slate-900">{t.comparison.selectStatesHint}</h2>
            <p className="text-xs text-slate-500">
              {language === 'kn'
                ? 'ಕನಿಷ್ಠ 2 ಮತ್ತು ಗರಿಷ್ಠ 6 ರಾಜ್ಯಗಳನ್ನು ಹೋಲಿಸಬಹುದು.'
                : 'Select between 2 and 6 States/UTs to plot together against the India national average.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={addCode}
              onChange={(e) => setAddCode(e.target.value)}
              aria-label="Choose state to add to comparison"
              className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
            >
              {STATES_NUTRITION_DATA.map((s) => (
                <option key={s.code} value={s.code} disabled={selectedCodes.includes(s.code)}>
                  {language === 'kn' ? `${s.nameKn} (${s.name})` : s.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => handleAddState(addCode)}
              disabled={selectedCodes.includes(addCode) || selectedCodes.length >= 6}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'kn' ? 'ಸೇರಿಸಿ' : 'Add State'}</span>
            </button>
          </div>
        </div>

        {/* Active State Filter Controls + Presets */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {selectedStates.map((state) => (
              <button
                key={state.code}
                type="button"
                onClick={() => handleRemoveState(state.code)}
                disabled={selectedStates.length <= 2}
                title={selectedStates.length <= 2 ? 'Minimum 2 states required' : 'Click to remove'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium rounded-lg border border-slate-200 transition-colors whitespace-nowrap shrink-0 disabled:opacity-75"
              >
                <span>{language === 'kn' ? state.nameKn : state.name}</span>
                {selectedStates.length > 2 && <X className="w-3.5 h-3.5 text-slate-500" />}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 mr-1">{t.comparison.presetsLabel}:</span>
            <button
              type="button"
              onClick={() => applyPreset(['KA', 'KL', 'TN', 'AP', 'TS'])}
              className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 rounded-md text-slate-700 font-medium whitespace-nowrap"
            >
              {language === 'kn' ? 'ದಕ್ಷಿಣ ರಾಜ್ಯಗಳು' : 'South India'}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(['KA', 'BR', 'UP', 'MP', 'GJ'])}
              className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 rounded-md text-slate-700 font-medium whitespace-nowrap"
            >
              {language === 'kn' ? 'ಪ್ರಮುಖ ರಾಜ್ಯಗಳು' : 'Major States'}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(['AS', 'ML', 'SK', 'MN', 'MZ'])}
              className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 rounded-md text-slate-700 font-medium whitespace-nowrap"
            >
              {language === 'kn' ? 'ಈಶಾನ್ಯ ಭಾರತ' : 'Northeast'}
            </button>
          </div>
        </div>

        {/* Grouped Bar Chart */}
        <div className="pt-2">
          <ChartCanvas
            config={comparisonChartConfig}
            heightClass="h-80"
            ariaLabel="Multi-state child nutrition comparison bar chart"
          />
        </div>
      </div>

      {/* Selected States Side-by-Side Comparison Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {selectedStates.map((state) => {
          const data = state[surveyYear];
          const stuntingDiff = +(data.stunting - natRef.stunting).toFixed(1);
          return (
            <div key={state.code} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-slate-500">{state.type} · {state.region}</p>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    {language === 'kn' ? state.nameKn : state.name}
                  </h3>
                </div>
                <span
                  className={`text-xs font-medium ${
                    stuntingDiff <= -2
                      ? 'text-emerald-700'
                      : stuntingDiff <= 2
                      ? 'text-sky-700'
                      : 'text-orange-700'
                  }`}
                >
                  {stuntingDiff > 0 ? `+${stuntingDiff} pp` : `${stuntingDiff} pp`} vs India
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
                <div>
                  <span className="block text-xs text-slate-500">{language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್' : 'Stunting'}</span>
                  <span className="font-mono font-bold text-base text-orange-700 tabular-nums">{data.stunting}%</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">{language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್' : 'Wasting'}</span>
                  <span className="font-mono font-bold text-base text-sky-700 tabular-nums">{data.wasting}%</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">{language === 'kn' ? 'ತೂಕ ಕೊರತೆ' : 'Underwt.'}</span>
                  <span className="font-mono font-bold text-base text-emerald-700 tabular-nums">{data.underweight}%</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onInspectState(state.code)}
                className="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 rounded-lg transition-colors"
              >
                {t.actions.viewStateDetails}
              </button>
            </div>
          );
        })}
      </div>

      {/* Complete 36 States & UTs Sortable Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {t.comparison.allStatesTableTitle} ({surveyYear.toUpperCase()})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'kn'
                ? 'ಸಂಖ್ಯೆಗಳನ್ನು ವಿಂಗಡಿಸಲು ಕಾಲಮ್ ಶೀರ್ಷಿಕೆಗಳ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.'
                : 'Click column headers to sort by indicator prevalence.'}
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={tableQuery}
              onChange={(e) => setTableQuery(e.target.value)}
              placeholder={t.actions.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => toggleSort('name')}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    <span>{language === 'kn' ? 'ರಾಜ್ಯ / UT' : 'State / UT'}</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('stunting')}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    <span>{language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್' : 'Stunting'}</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('wasting')}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    <span>{language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್' : 'Wasting'}</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleSort('underweight')}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    <span>{language === 'kn' ? 'ತೂಕ ಕೊರತೆ' : 'Underweight'}</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3 px-4 text-right hidden md:table-cell">
                  <button
                    type="button"
                    onClick={() => toggleSort('anaemia')}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    <span>{language === 'kn' ? 'ರಕ್ತಹೀನತೆ' : 'Anaemia (NFHS-5)'}</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3 px-4 hidden sm:table-cell">{language === 'kn' ? 'ಸ್ಥಿತಿ' : 'Benchmark'}</th>
                <th className="py-3 px-4 text-right">{language === 'kn' ? 'ಕ್ರಿಯೆ' : 'Profile'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedFilteredStates.map((state) => {
                const rowData = state[surveyYear];
                const isBetter = rowData.stunting < natRef.stunting - 2;
                const isPriority = rowData.stunting > natRef.stunting + 2;

                return (
                  <tr key={state.code} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">
                        {language === 'kn' ? state.nameKn : state.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {state.type} · {state.region}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {rowData.stunting}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                      {rowData.wasting}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                      {rowData.underweight}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600 hidden md:table-cell">
                      {state.nfhs5.anaemia6to59m}%
                    </td>
                    <td className="py-3 px-4 text-xs font-medium hidden sm:table-cell">
                      {isBetter ? (
                        <span className="text-emerald-700">{t.statusLabels.belowAvg}</span>
                      ) : isPriority ? (
                        <span className="text-orange-700">{t.statusLabels.priority}</span>
                      ) : (
                        <span className="text-sky-700">{t.statusLabels.nearAvg}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onInspectState(state.code)}
                        className="text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
                      >
                        {language === 'kn' ? 'ನೋಡಿ →' : 'Inspect →'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
