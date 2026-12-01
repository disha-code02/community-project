import { useMemo, useState } from 'react';
import { Leaf, Search, ShieldAlert } from 'lucide-react';
import { HEALTHY_FOODS_DATA, HealthyFoodItem, Language } from '../data/nutritionData';
import { TranslationBundle } from '../data/translations';

interface FoodGuidePageProps {
  language: Language;
  t: TranslationBundle;
}

type FoodCategoryFilter = 'all' | HealthyFoodItem['category'];

export function FoodGuidePage({ language, t }: FoodGuidePageProps) {
  const [category, setCategory] = useState<FoodCategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories: { id: FoodCategoryFilter; label: string; labelKn: string }[] = [
    { id: 'all', label: 'All Foods', labelKn: 'ಎಲ್ಲಾ ಆಹಾರಗಳು' },
    { id: 'millets', label: 'Cereals & Millets', labelKn: 'ಧಾನ್ಯ ಮತ್ತು ಸಿರಿಧಾನ್ಯ' },
    { id: 'proteins', label: 'Proteins & Pulses', labelKn: 'ಪ್ರೋಟೀನ್ ಮತ್ತು ಬೇಳೆಕಾಳು' },
    { id: 'vegetables', label: 'Vegetables & Fruits', labelKn: 'ತರಕಾರಿ ಮತ್ತು ಹಣ್ಣು' },
    { id: 'dairy', label: 'Milk & Curd', labelKn: 'ಹಾಲು ಮತ್ತು ಮೊಸರು' },
    { id: 'karnataka', label: 'Karnataka Specials', labelKn: 'ಕರ್ನಾಟಕ ವಿಶೇಷ' }
  ];

  const filteredFoods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HEALTHY_FOODS_DATA.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      const matchesText =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.nameKn.toLowerCase().includes(q) ||
        item.keyNutrients.toLowerCase().includes(q) ||
        item.benefits.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.foodGuide.title}</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">{t.foodGuide.subtitle}</p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.foodGuide.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              category === cat.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            {language === 'kn' ? cat.labelKn : cat.label}
          </button>
        ))}
      </div>

      {/* Karnataka Local Nutrition Highlight Banner */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[220px] bg-slate-100">
          {!failedImages['ka_banner'] ? (
            <img
              src="/src/assets/images/karnataka_local_nutrition_1796140575349.jpg"
              alt="Karnataka traditional nutritious foods including ragi laddu, moong sprouts kosambari, drumstick leaves sambar, boiled egg, and guava"
              referrerPolicy="no-referrer"
              onError={() => setFailedImages((prev) => ({ ...prev, ka_banner: true }))}
              className="w-full h-full lg:absolute lg:inset-0 object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-700">
              <Leaf className="w-10 h-10" />
            </div>
          )}
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-3">
          <p className="text-xs font-semibold text-emerald-700">
            {language === 'kn' ? 'ಸ್ಥಳೀಯ ಮತ್ತು ಕೈಗೆಟುಕುವ ಆಹಾರ' : 'Local & Affordable Superfoods · Karnataka'}
          </p>
          <h2 className="text-xl font-bold text-slate-900">{t.foodGuide.karnatakaBannerTitle}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t.foodGuide.karnatakaBannerDesc}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="font-semibold text-slate-900 block">
                {language === 'kn' ? 'ರಾಗಿ ಮುದ್ದೆ / ಸರಿ' : 'Ragi Mudde / Sari'}
              </span>
              <span className="text-slate-600">
                {language === 'kn' ? 'ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ಕಬ್ಬಿಣಾಂಶ' : 'Calcium & Iron rich'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="font-semibold text-slate-900 block">
                {language === 'kn' ? 'ನುಗ್ಗೆ ಸೊಪ್ಪು ಸಾಂಬಾರ್' : 'Nugge Soppu Sambar'}
              </span>
              <span className="text-slate-600">
                {language === 'kn' ? 'ವಿಟಮಿನ್ ಎ ಮತ್ತು ಕಬ್ಬಿಣಾಂಶ' : 'Vitamin A & Folate'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="font-semibold text-slate-900 block">
                {language === 'kn' ? 'ಹೆಸರುಬೇಳೆ ಕೋಸಂಬರಿ' : 'Hesaru Bele Kosambari'}
              </span>
              <span className="text-slate-600">
                {language === 'kn' ? 'ಸುಲಭ ಸಸ್ಯಜನ್ಯ ಪ್ರೋಟೀನ್' : 'Digestible plant protein'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Food Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredFoods.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            {item.imageUrl && !failedImages[item.id] && (
              <div className="h-44 w-full bg-slate-100 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-5 space-y-3 flex-1">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-medium text-sky-700">
                  {language === 'kn' ? item.categoryLabelKn : item.categoryLabel}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {language === 'kn' ? item.nameKn : item.name}
              </h3>

              <p className="text-xs font-medium text-slate-700">
                <span className="text-slate-500">
                  {language === 'kn' ? 'ಪ್ರಮುಖ ಪೋಷಕಾಂಶಗಳು: ' : 'Key Nutrients: '}
                </span>
                {language === 'kn' ? item.keyNutrientsKn : item.keyNutrients}
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                {language === 'kn' ? item.benefitsKn : item.benefits}
              </p>

              <div className="pt-2 border-t border-slate-100 text-xs text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900">
                  {language === 'kn' ? 'ಬಳಸುವ ವಿಧಾನ: ' : 'Preparation & Age Tip: '}
                </span>
                {language === 'kn' ? item.servingTipKn : item.servingTip}
              </div>

              {(item.karnatakaNote || item.karnatakaNoteKn) && (
                <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs text-emerald-900">
                  {language === 'kn' ? item.karnatakaNoteKn : item.karnatakaNote}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {filteredFoods.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
          {language === 'kn'
            ? 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಆಹಾರ ಕಂಡುಬಂದಿಲ್ಲ.'
            : 'No foods matched your search filter. Try clearing the search box.'}
        </div>
      )}

      {/* Choking & Cultural Sensitivity Note */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3 text-xs text-slate-700">
        <ShieldAlert className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {language === 'kn'
            ? 'ಸುರಕ್ಷತೆ ಮತ್ತು ಆಹಾರ ಪದ್ಧತಿ ಸೂಚನೆ: 4 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಇಡೀ ಬೀಜಗಳು ಅಥವಾ ಗಟ್ಟಿ ತುಂಡುಗಳನ್ನು ನೀಡಬೇಡಿ (ಪುಡಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ ನೀಡಿ). ಸಸ್ಯಾಹಾರಿ ಕುಟುಂಬಗಳು ಮೊಟ್ಟೆಯ ಬದಲಿಗೆ ಹೆಚ್ಚುವರಿ ಬೇಳೆ, ಹಾಲು, ಮೊಸರು, ಪನೀರ್ ಅಥವಾ ಮೊಳಕೆ ಕಾಳುಗಳನ್ನು ಬಳಸಬಹುದು.'
            : 'Safety & Cultural Note: Always mash, grate, or finely grind nuts and pulses for children under 4 to avoid choking hazards. Families following vegetarian diets can substitute eggs with extra dal, paneer, curd, or sprouted green gram.'}
        </p>
      </div>
    </div>
  );
}
