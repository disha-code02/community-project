import { useMemo, useState } from 'react';
import { MapPin, Grid3X3, Map as MapIcon } from 'lucide-react';
import {
  Language,
  MetricKey,
  STATES_NUTRITION_DATA,
  StateNutritionRecord,
  NATIONAL_DATASETS
} from '../data/nutritionData';

interface IndiaNutritionMapProps {
  language: Language;
  activeMetric: MetricKey;
  onMetricChange: (metric: MetricKey) => void;
  selectedStateCode: string;
  onSelectState: (code: string) => void;
  onInspectState: (code: string) => void;
}

function getSeverityColor(value: number, metric: MetricKey): { fill: string; ring: string; level: 'low' | 'moderate' | 'high' } {
  // Thresholds calibrated against India NFHS-5 national averages:
  // Stunting avg 35.5, Wasting avg 19.3, Underweight avg 32.1
  const thresholds =
    metric === 'stunting'
      ? { low: 28, high: 36 }
      : metric === 'wasting'
      ? { low: 15, high: 21 }
      : { low: 24, high: 33 };

  if (value < thresholds.low) {
    return { fill: '#15803d', ring: '#bbf7d0', level: 'low' };
  }
  if (value <= thresholds.high) {
    return { fill: '#0284c7', ring: '#bae6fd', level: 'moderate' };
  }
  return { fill: '#ea580c', ring: '#fed7aa', level: 'high' };
}

export function IndiaNutritionMap({
  language,
  activeMetric,
  onMetricChange,
  selectedStateCode,
  onSelectState,
  onInspectState
}: IndiaNutritionMapProps) {
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'grid'>('map');
  const [regionFilter, setRegionFilter] = useState<string>('All');

  const activeState = useMemo(() => {
    const targetCode = hoveredCode || selectedStateCode;
    return STATES_NUTRITION_DATA.find((s) => s.code === targetCode) || STATES_NUTRITION_DATA[0];
  }, [hoveredCode, selectedStateCode]);

  const nationalAvg = NATIONAL_DATASETS.nfhs5[activeMetric];

  const filteredStates = useMemo(() => {
    if (regionFilter === 'All') return STATES_NUTRITION_DATA;
    return STATES_NUTRITION_DATA.filter((s) => s.region === regionFilter);
  }, [regionFilter]);

  const metricLabel =
    activeMetric === 'stunting'
      ? language === 'kn'
        ? 'ಕುಂಠಿತ ಬೆಳವಣಿಗೆ (Stunting)'
        : 'Stunting'
      : activeMetric === 'wasting'
      ? language === 'kn'
        ? 'ಕೃಶತೆ (Wasting)'
        : 'Wasting'
      : language === 'kn'
      ? 'ತೂಕ ಕೊರತೆ (Underweight)'
      : 'Underweight';

  const regions = ['All', 'North', 'South', 'East', 'West', 'Central', 'Northeast', 'Islands'];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {language === 'kn' ? 'ಭಾರತ ರಾಜ್ಯ ಮತ್ತು UT ಪೌಷ್ಟಿಕಾಂಶ ನಕ್ಷೆ (NFHS-5)' : 'India State & UT Nutrition Map (NFHS-5)'}
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            {language === 'kn'
              ? 'ಸೂಚ್ಯಂಕ ಬದಲಾಯಿಸಿ ಮತ್ತು ವಿವರ ನೋಡಲು ಯಾವುದೇ ರಾಜ್ಯದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.'
              : 'Switch indicator below and click any State or Union Territory marker to inspect details.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            {(['stunting', 'wasting', 'underweight'] as MetricKey[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onMetricChange(m)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeMetric === m
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m === 'stunting'
                  ? language === 'kn'
                    ? 'ಸ್ಟಂಟಿಂಗ್'
                    : 'Stunting'
                  : m === 'wasting'
                  ? language === 'kn'
                    ? 'ವೇಸ್ಟಿಂಗ್'
                    : 'Wasting'
                  : language === 'kn'
                  ? 'ತೂಕ ಕೊರತೆ'
                  : 'Underweight'}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'map' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>{language === 'kn' ? 'ನಕ್ಷೆ' : 'Map'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'grid' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              <span>{language === 'kn' ? 'ಪಟ್ಟಿ' : '36 Tile Grid'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 items-start">
        <div className="lg:col-span-7">
          {viewMode === 'map' ? (
            <div className="relative bg-slate-50 border border-slate-200 rounded-xl p-3 overflow-hidden">
              <svg
                viewBox="80 20 630 660"
                className="w-full h-auto max-h-[500px] select-none"
                role="img"
                aria-label="Interactive Nutrition Map of India States and Union Territories"
              >
                {/* Clean geographic India silhouette backdrop */}
                <path
                  d="M210,55 L265,38 L318,52 L322,95 L298,132 L328,162 L372,202 L442,235 L496,240 L526,210 L562,212 L608,180 L672,175 L690,210 L666,246 L658,298 L636,348 L602,362 L578,325 L548,292 L505,296 L496,348 L468,382 L435,436 L372,492 L352,556 L328,628 L286,668 L254,662 L226,598 L194,504 L182,428 L138,396 L112,356 L144,322 L134,274 L168,225 L196,174 L194,116 Z"
                  fill="#eef2f6"
                  stroke="#cbd5e1"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {/* Andaman & Nicobar Islands outline */}
                <path
                  d="M582,565 L598,582 L595,622 L606,650"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Lakshadweep outline */}
                <circle cx="165" cy="635" r="14" fill="#eef2f6" stroke="#cbd5e1" strokeWidth="1.5" />

                {/* Interactive State & UT Nodes */}
                {STATES_NUTRITION_DATA.map((state) => {
                  const val = state.nfhs5[activeMetric];
                  const { fill, ring } = getSeverityColor(val, activeMetric);
                  const isSelected = state.code === selectedStateCode;
                  const isHovered = state.code === hoveredCode;
                  const radius = isSelected || isHovered ? 15 : 11.5;

                  return (
                    <g
                      key={state.code}
                      transform={`translate(${state.mapPos.x}, ${state.mapPos.y})`}
                      className="cursor-pointer transition-transform duration-150"
                      onMouseEnter={() => setHoveredCode(state.code)}
                      onMouseLeave={() => setHoveredCode(null)}
                      onClick={() => onSelectState(state.code)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectState(state.code);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`${state.name}: ${metricLabel} ${val}%`}
                    >
                      {(isSelected || isHovered) && (
                        <circle r={radius + 5} fill="none" stroke={fill} strokeWidth="2.5" opacity="0.55" />
                      )}
                      <circle r={radius} fill={fill} stroke="#ffffff" strokeWidth="2" />
                      <text
                        y="3.5"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="8.5"
                        fontWeight="700"
                        className="pointer-events-none font-mono"
                      >
                        {state.code}
                      </text>
                      {isHovered && (
                        <title>{`${state.name} (${state.nfhs5[activeMetric]}%)`}</title>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Map Legend (Explicit text labels + colors, never color alone) */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 mt-2 border-t border-slate-200 text-xs text-slate-700">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-emerald-700 inline-block" />
                    <span>{language === 'kn' ? 'ಕಡಿಮೆ ಹೊರೆ (ಉತ್ತಮ)' : 'Lower Burden (Favorable)'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-sky-600 inline-block" />
                    <span>{language === 'kn' ? 'ಮಧ್ಯಮ (ಸರಾಸರಿ ಹತ್ತಿರ)' : 'Moderate (Near Nat. Avg)'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-orange-600 inline-block" />
                    <span>{language === 'kn' ? 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆ ಅಗತ್ಯ' : 'Elevated (High Priority)'}</span>
                  </span>
                </div>
                <span className="font-mono text-slate-500 tabular-nums">
                  {language === 'kn' ? 'ರಾಷ್ಟ್ರೀಯ ಸರಾಸರಿ:' : 'India Avg:'} {nationalAvg}%
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {regions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                      regionFilter === r
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-[440px] overflow-y-auto pr-1">
                {filteredStates.map((s) => {
                  const val = s.nfhs5[activeMetric];
                  const { level } = getSeverityColor(val, activeMetric);
                  const isSelected = s.code === selectedStateCode;
                  const borderAccent = isSelected
                    ? 'border-sky-700 ring-2 ring-sky-200 bg-sky-50/40'
                    : 'border-slate-200 bg-white hover:border-slate-300';
                  const tagColor =
                    level === 'low'
                      ? 'text-emerald-700'
                      : level === 'moderate'
                      ? 'text-sky-700'
                      : 'text-orange-700';

                  return (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => onSelectState(s.code)}
                      className={`text-left p-2.5 rounded-lg border transition-all ${borderAccent}`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-mono font-semibold text-slate-500">{s.code}</span>
                        <span className={`text-xs font-mono font-bold tabular-nums ${tagColor}`}>{val}%</span>
                      </div>
                      <p className="text-xs font-medium text-slate-900 truncate mt-1">
                        {language === 'kn' ? s.nameKn : s.name}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Side State Inspection Card */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {activeState.type} · {activeState.region} India
              </p>
              <h4 className="text-xl font-bold text-slate-900 mt-0.5">
                {language === 'kn' ? activeState.nameKn : activeState.name}
              </h4>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-sky-800 bg-sky-100 px-2.5 py-1 rounded-md">
              <MapPin className="w-3.5 h-3.5" />
              {activeState.code}
            </span>
          </div>

          <div className="space-y-3">
            <IndicatorProgressRow
              label={language === 'kn' ? 'ಸ್ಟಂಟಿಂಗ್ (Stunting)' : 'Stunting (Height-for-Age)'}
              value={activeState.nfhs5.stunting}
              nationalAvg={NATIONAL_DATASETS.nfhs5.stunting}
              colorClass="bg-orange-600"
            />
            <IndicatorProgressRow
              label={language === 'kn' ? 'ವೇಸ್ಟಿಂಗ್ (Wasting)' : 'Wasting (Weight-for-Height)'}
              value={activeState.nfhs5.wasting}
              nationalAvg={NATIONAL_DATASETS.nfhs5.wasting}
              colorClass="bg-sky-600"
            />
            <IndicatorProgressRow
              label={language === 'kn' ? 'ತೂಕ ಕೊರತೆ (Underweight)' : 'Underweight (Weight-for-Age)'}
              value={activeState.nfhs5.underweight}
              nationalAvg={NATIONAL_DATASETS.nfhs5.underweight}
              colorClass="bg-emerald-700"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-500 block">
                {language === 'kn' ? 'ತೀವ್ರ ಕೃಶತೆ (NFHS-5)' : 'Severe Wasting (NFHS-5)'}
              </span>
              <span className="font-mono font-semibold text-slate-900 text-sm tabular-nums">
                {activeState.nfhs5.severeWasting}%
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">
                {language === 'kn' ? 'ರಕ್ತಹೀನತೆ 6–59ತಿಂ.' : 'Anaemia (6–59m)'}
              </span>
              <span className="font-mono font-semibold text-slate-900 text-sm tabular-nums">
                {activeState.nfhs5.anaemia6to59m}%
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onInspectState(activeState.code)}
            className="w-full py-2.5 px-4 bg-sky-700 hover:bg-sky-800 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
          >
            {language === 'kn'
              ? `${activeState.nameKn} ಪೂರ್ಣ ವಿವರ ತೆರೆಯಿರಿ`
              : `Open Full ${activeState.name} Profile`}
          </button>
        </div>
      </div>
    </div>
  );
}

function IndicatorProgressRow({
  label,
  value,
  nationalAvg,
  colorClass
}: {
  label: string;
  value: number;
  nationalAvg: number;
  colorClass: string;
}) {
  const diff = +(value - nationalAvg).toFixed(1);
  const diffText = diff > 0 ? `+${diff} pp vs India` : diff < 0 ? `${diff} pp vs India` : 'At India avg';

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-mono font-semibold text-slate-900 tabular-nums">
          {value}% <span className="text-slate-500 font-normal">({diffText})</span>
        </span>
      </div>
      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colorClass}`}
          style={{ width: `${Math.min(100, (value / 55) * 100)}%` }}
        />
      </div>
    </div>
  );
}
