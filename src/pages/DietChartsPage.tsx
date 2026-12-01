import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, Printer, ShieldAlert, Utensils } from 'lucide-react';
import { DIET_CHARTS_DATA, DietChartAgeGroup, Language } from '../data/nutritionData';
import { TranslationBundle } from '../data/translations';

interface DietChartsPageProps {
  language: Language;
  t: TranslationBundle;
  onDownloadReport: () => void;
}

export function DietChartsPage({ language, t, onDownloadReport }: DietChartsPageProps) {
  const [selectedAgeId, setSelectedAgeId] = useState<DietChartAgeGroup['id']>('1-3y');
  const [imgError, setImgError] = useState(false);

  const activeChart = DIET_CHARTS_DATA.find((d) => d.id === selectedAgeId) || DIET_CHARTS_DATA[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.dietCharts.title}</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">{t.dietCharts.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={onDownloadReport}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{t.actions.downloadReport}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            <span>{t.actions.printReport}</span>
          </button>
        </div>
      </div>

      {/* Age Group Selector Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit no-print">
        {DIET_CHARTS_DATA.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setSelectedAgeId(group.id)}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedAgeId === group.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {language === 'kn' ? group.ageLabelKn : group.ageLabel}
          </button>
        ))}
      </div>

      {/* Age Group Hero Overview + Balanced Thali Visual */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-sky-700">
              {language === 'kn' ? activeChart.ageLabelKn : activeChart.ageLabel} ·{' '}
              {language === 'kn' ? 'ಅಂಗನವಾಡಿ ಆಹಾರ ಮಾರ್ಗಸೂಚಿ' : 'Anganwadi Nutrition Schedule'}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {language === 'kn' ? activeChart.focusTitleKn : activeChart.focusTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="block text-xs font-medium text-slate-500">
                {language === 'kn' ? 'ಆಹಾರ ನೀಡುವ ಆವರ್ತನ' : 'Feeding Frequency'}
              </span>
              <span className="text-sm font-semibold text-slate-900 mt-1 block">
                {language === 'kn' ? activeChart.frequencyKn : activeChart.frequency}
              </span>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="block text-xs font-medium text-slate-500">
                {language === 'kn' ? 'ಪ್ರಮಾಣದ ಮಾರ್ಗದರ್ಶಿ' : 'Portion & Texture Guide'}
              </span>
              <span className="text-sm font-semibold text-slate-900 mt-1 block">
                {language === 'kn' ? activeChart.portionGuideKn : activeChart.portionGuide}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] bg-slate-100">
          {!imgError ? (
            <img
              src="/src/assets/images/food_balanced_thali_1796140573459.jpg"
              alt="Balanced Indian child nutrition plate with steamed rice, yellow moong dal, leafy spinach, fresh curd, papaya and banana"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full lg:absolute lg:inset-0 object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-orange-50 text-orange-700">
              <Utensils className="w-10 h-10" />
            </div>
          )}
        </div>
      </section>

      {/* Meal Schedule Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">
            {t.dietCharts.mealScheduleTitle} ({language === 'kn' ? activeChart.ageLabelKn : activeChart.ageLabel})
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {activeChart.meals.map((meal, idx) => (
            <div key={idx} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
              <div className="md:col-span-3">
                <span className="text-xs font-semibold text-sky-700 block">
                  {language === 'kn' ? meal.timeKn : meal.time}
                </span>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm font-bold text-slate-900">
                  {language === 'kn' ? meal.itemKn : meal.item}
                </p>
              </div>
              <div className="md:col-span-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {language === 'kn' ? meal.nutrientNoteKn : meal.nutrientNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Do's and Cautions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900">{t.dietCharts.dosTitle}</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {(language === 'kn' ? activeChart.dosAndDonts.goodKn : activeChart.dosAndDonts.good).map(
              (item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-orange-700">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900">{t.dietCharts.cautionTitle}</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {(language === 'kn' ? activeChart.dosAndDonts.cautionKn : activeChart.dosAndDonts.caution).map(
              (item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-orange-700 font-bold mt-0.5">!</span>
                  <span>{item}</span>
                </li>
              )
            )}
          </ul>
        </div>
      </div>

      {/* Mandatory Clinical & Medical Disclaimer */}
      <div className="bg-orange-50/70 border border-orange-200 rounded-xl p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-orange-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-orange-950">{t.dietCharts.medicalDisclaimerTitle}</h4>
          <p className="text-xs text-orange-900 leading-relaxed">{t.dietCharts.medicalDisclaimerBody}</p>
        </div>
      </div>
    </div>
  );
}
