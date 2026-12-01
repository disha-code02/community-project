import { useState } from 'react';
import {
  Baby,
  CheckCircle2,
  Droplets,
  HeartPulse,
  RotateCcw,
  Sparkles,
  UtensilsCrossed,
  XCircle
} from 'lucide-react';
import { Language, NUTRITION_QUIZ_DATA } from '../data/nutritionData';
import { TranslationBundle } from '../data/translations';

interface NutritionAwarenessPageProps {
  language: Language;
  t: TranslationBundle;
}

export function NutritionAwarenessPage({ language, t }: NutritionAwarenessPageProps) {
  const [imgError, setImgError] = useState(false);

  // Quiz state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = NUTRITION_QUIZ_DATA[currentIdx];

  const handleCheckAnswer = () => {
    if (selectedOption === null || answered) return;
    setAnswered(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < NUTRITION_QUIZ_DATA.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  const topics = [
    {
      icon: UtensilsCrossed,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      title: language === 'kn' ? 'ಸಮತೋಲಿತ ಆಹಾರದ ಮಹತ್ವ (Balanced Diet)' : 'Importance of a Balanced Diet',
      body:
        language === 'kn'
          ? '0–6 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಪ್ರತಿ ದಿನ ಧಾನ್ಯಗಳು (ರಾಗಿ/ಅಕ್ಕಿ), ಪ್ರೋಟೀನ್ (ಬೇಳೆ/ಮೊಟ್ಟೆ/ಹಾಲು), ಹಸಿರು ಸೊಪ್ಪು ಮತ್ತು ತಾಜಾ ಹಣ್ಣುಗಳನ್ನು ಒಳಗೊಂಡ ಆಹಾರ ಅಗತ್ಯ. ಒಂದೇ ರೀತಿಯ ಆಹಾರ ನೀಡುವುದರಿಂದ ಪೋಷಕಾಂಶ ಕೊರತೆ ಉಂಟಾಗುತ್ತದೆ.'
          : 'Children aged 0–6 grow faster than at any other time in life. Combining energy grains, body-building pulses, and colourful vegetables every day prevents stunting, anaemia, and frequent illness.'
    },
    {
      icon: Sparkles,
      color: 'text-orange-700 bg-orange-50 border-orange-200',
      title:
        language === 'kn'
          ? 'ಪ್ರೋಟೀನ್, ಕಾರ್ಬೋಹೈಡ್ರೇಟ್, ವಿಟಮಿನ್ ಮತ್ತು ಖನಿಜಗಳು'
          : 'Proteins, Carbohydrates, Vitamins & Minerals',
      body:
        language === 'kn'
          ? 'ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ (ರಾಗಿ, ಅಕ್ಕಿ) ಆಟ ಮತ್ತು ಕಲಿಕೆಗೆ ಶಕ್ತಿ ನೀಡುತ್ತದೆ. ಪ್ರೋಟೀನ್ (ಬೇಳೆ, ಹಾಲು, ಮೊಟ್ಟೆ) ಸ್ನಾಯು ಮತ್ತು ಎತ್ತರ ಬೆಳೆಸುತ್ತದೆ. ವಿಟಮಿನ್ ಎ, ಸಿ ಹಾಗೂ ಕಬ್ಬಿಣಾಂಶ ರೋಗನಿರೋಧಕ ಶಕ್ತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.'
          : 'Carbohydrates (rice, ragi, jowar) give daily energy; Proteins (dal, curd, eggs, nuts) build muscles and height; Vitamins & Minerals (iron, calcium, Vitamin A & C) protect eyesight, blood haemoglobin, and immunity.'
    },
    {
      icon: Baby,
      color: 'text-sky-700 bg-sky-50 border-sky-200',
      title:
        language === 'kn'
          ? 'ತಾಯಿ ಹಾಲು ಮತ್ತು 6 ತಿಂಗಳ ನಂತರದ ಪೂರಕ ಆಹಾರ'
          : 'Breastfeeding & Complementary Feeding',
      body:
        language === 'kn'
          ? 'ಮೊದಲ 6 ತಿಂಗಳು ಕೇವಲ ತಾಯಿ ಹಾಲು ಮಾತ್ರ ನೀಡಿ. 6 ತಿಂಗಳು ಪೂರ್ಣಗೊಂಡ ತಕ್ಷಣ ಮೃದುವಾಗಿ ಹಿಸುಕಿದ ರಾಗಿ ಸರಿ, ಬೇಳೆ-ಅನ್ನದ ಕಿಚಡಿ ಮತ್ತು ಹಣ್ಣುಗಳನ್ನು ಪ್ರಾರಂಭಿಸಿ ಹಾಗೂ 2 ವರ್ಷದವರೆಗೆ ತಾಯಿ ಹಾಲು ಮುಂದುವರಿಸಿ.'
          : 'Give only breast milk for the first 6 months (no water or honey). At 6 months, introduce thick, mashed home foods alongside continued breastfeeding up to 2 years and beyond.'
    },
    {
      icon: Droplets,
      color: 'text-sky-700 bg-sky-50 border-sky-200',
      title:
        language === 'kn'
          ? 'ಆಹಾರ ಸ್ವಚ್ಛತೆ ಮತ್ತು ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು'
          : 'Food Hygiene & Safe Drinking Water',
      body:
        language === 'kn'
          ? 'ಅಡುಗೆ ಮಾಡುವ ಮತ್ತು ಮಗುವಿಗೆ ತಿನ್ನಿಸುವ ಮೊದಲು ಕೈಗಳನ್ನು ಸೋಪಿನಿಂದ ತೊಳೆಯಿರಿ. ಮಕ್ಕಳಿಗೆ ಕುದಿಸಿ ಆರಿಸಿದ ಅಥವಾ ಶುದ್ಧೀಕರಿಸಿದ ನೀರನ್ನು ಮಾತ್ರ ಕುಡಿಸಿ; ಆಹಾರವನ್ನು ಮುಚ್ಚಿಡಿ.'
          : 'Wash hands with soap before cooking, before feeding, and after toilet use. Serve freshly cooked covered meals and boiled or safe filtered drinking water to prevent diarrhoea.'
    },
    {
      icon: HeartPulse,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      title:
        language === 'kn'
          ? 'ಆರೋಗ್ಯಕರ ಆಹಾರ ಅಭ್ಯಾಸಗಳು ಮತ್ತು ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆ'
          : 'Healthy Habits & Anganwadi Growth Monitoring',
      body:
        language === 'kn'
          ? 'ಮಕ್ಕಳಿಗೆ ಪ್ಯಾಕೆಟ್ ಚಿಪ್ಸ್ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯಗಳ ಬದಲು ಹಣ್ಣು ಮತ್ತು ರಾಗಿ ಲಡ್ಡು ನೀಡಿ. ಪ್ರತಿ ತಿಂಗಳು ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ಮಗುವಿನ ತೂಕ ಮತ್ತು ಎತ್ತರವನ್ನು ದಾಖಲಿಸಿ.'
          : 'Replace packaged snacks and sugary drinks with seasonal fruits and homemade laddus. Weigh and measure children monthly at the Anganwadi centre to detect growth faltering early.'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.awareness.title}</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">{t.awareness.subtitle}</p>
      </div>

      {/* Feature Illustration + 4 Pillars Summary */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[260px] bg-slate-100">
          {!imgError ? (
            <img
              src="/src/assets/images/awareness_growth_monitoring_1796140574709.jpg"
              alt="Mother and Anganwadi health worker measuring a toddler height beside a WHO child growth chart"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full lg:absolute lg:inset-0 object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-sky-50">
              <HeartPulse className="w-10 h-10 text-sky-700 mb-2" />
              <p className="text-sm font-semibold text-slate-800">Anganwadi Growth Monitoring</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-4">
          <p className="text-xs font-semibold text-emerald-700">
            {language === 'kn' ? 'ಮೊದಲ 1,000 ದಿನಗಳು ಮತ್ತು ಅಂಗನವಾಡಿ ಆರೈಕೆ' : 'First 1,000 Days & Early Childhood (0–6 Years)'}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {language === 'kn'
              ? 'ಸರಿಯಾದ ಪೋಷಣೆ = ಬಲವಾದ ಮೆದುಳು, ಆರೋಗ್ಯಕರ ಎತ್ತರ ಮತ್ತು ಸಕ್ರಿಯ ಬಾಲ್ಯ'
              : 'Right Nutrition Builds Brain Growth, Healthy Height & Lifelong Immunity'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {language === 'kn'
              ? 'ಗರ್ಭಾವಸ್ಥೆಯಿಂದ 2 ವರ್ಷದವರೆಗಿನ ಮೊದಲ 1,000 ದಿನಗಳು ಮಗುವಿನ ಮೆದುಳು ಮತ್ತು ದೇಹದ ಬೆಳವಣಿಗೆಗೆ ಅತ್ಯಂತ ನಿರ್ಣಾಯಕ. 3–6 ವರ್ಷಗಳ ಅಂಗನವಾಡಿ ಹಂತದಲ್ಲಿ ವೈವಿಧ್ಯಮಯ ಮನೆ ಆಹಾರ ಮತ್ತು ಬಿಸಿ ಊಟ ಬೆಳವಣಿಗೆಯನ್ನು ಕಾಯ್ದುಕೊಳ್ಳುತ್ತದೆ.'
              : 'The window from conception through age two shapes 80% of early brain development, while balanced meals through age six sustain healthy weight, school readiness, and infection resistance.'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="block text-xs text-slate-500">{language === 'kn' ? 'ಪ್ರೋಟೀನ್' : 'Proteins'}</span>
              <span className="text-xs font-semibold text-slate-900">
                {language === 'kn' ? 'ದೈಹಿಕ ಬೆಳವಣಿಗೆ' : 'Growth & Repair'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="block text-xs text-slate-500">{language === 'kn' ? 'ಕಾರ್ಬೋಹೈಡ್ರೇಟ್' : 'Carbohydrates'}</span>
              <span className="text-xs font-semibold text-slate-900">
                {language === 'kn' ? 'ದೈನಂದಿನ ಶಕ್ತಿ' : 'Active Energy'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="block text-xs text-slate-500">{language === 'kn' ? 'ವಿಟಮಿನ್‌ಗಳು' : 'Vitamins'}</span>
              <span className="text-xs font-semibold text-slate-900">
                {language === 'kn' ? 'ರೋಗನಿರೋಧಕ ಶಕ್ತಿ' : 'Immunity & Eyes'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="block text-xs text-slate-500">{language === 'kn' ? 'ಖನಿಜಾಂಶಗಳು' : 'Minerals'}</span>
              <span className="text-xs font-semibold text-slate-900">
                {language === 'kn' ? 'ಮೂಳೆ ಮತ್ತು ರಕ್ತ' : 'Bones & Blood'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Educational Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {topics.map((topic, idx) => {
          const Icon = topic.icon;
          return (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${topic.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">{topic.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{topic.body}</p>
            </div>
          );
        })}
      </section>

      {/* Interactive Nutrition Awareness Quiz */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{t.awareness.quizTitle}</h2>
            <p className="text-sm text-slate-600 mt-0.5">{t.awareness.quizSubtitle}</p>
          </div>
          <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums">
            {quizFinished
              ? `${language === 'kn' ? 'ಅಂಕ' : 'Final Score'}: ${score} / ${NUTRITION_QUIZ_DATA.length}`
              : `${language === 'kn' ? 'ಪ್ರಶ್ನೆ' : 'Question'} ${currentIdx + 1} / ${NUTRITION_QUIZ_DATA.length}`}
          </span>
        </div>

        {!quizFinished ? (
          <div className="space-y-5 max-w-3xl">
            <h3 className="text-lg font-semibold text-slate-900">
              {language === 'kn' ? currentQuestion.questionKn : currentQuestion.question}
            </h3>

            <div className="space-y-2.5">
              {(language === 'kn' ? currentQuestion.optionsKn : currentQuestion.options).map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                if (answered) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-orange-50 border-orange-500 text-orange-950';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-sky-50 border-sky-600 text-sky-950 font-semibold';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                    {answered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-orange-700 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900">
                  {selectedOption === currentQuestion.correctIndex
                    ? language === 'kn'
                      ? 'ಸರಿ ಉತ್ತರ! '
                      : 'Correct! '
                    : language === 'kn'
                    ? 'ವಿವರಣೆ: '
                    : 'Explanation: '}
                </span>
                {language === 'kn' ? currentQuestion.explanationKn : currentQuestion.explanation}
              </div>
            )}

            <div className="flex items-center gap-3 pt-1">
              {!answered ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleCheckAnswer}
                  className="px-5 py-2.5 bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  {t.actions.submitQuiz}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  {currentIdx + 1 < NUTRITION_QUIZ_DATA.length
                    ? t.actions.nextQuestion
                    : language === 'kn'
                    ? 'ಫಲಿತಾಂಶ ನೋಡಿ'
                    : 'View Final Score'}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="py-4 space-y-4 max-w-xl">
            <p className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              {score} / {NUTRITION_QUIZ_DATA.length} {language === 'kn' ? 'ಸರಿ ಉತ್ತರಗಳು' : 'Correct Answers'}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {score >= 5
                ? language === 'kn'
                  ? 'ಅದ್ಭುತ! ನಿಮಗೆ ಅಂಗನವಾಡಿ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಮತ್ತು NFHS ಸೂಚ್ಯಂಕಗಳ ಬಗ್ಗೆ ಉತ್ತಮ ಅರಿವು ಇದೆ.'
                  : 'Excellent work! You have a strong grasp of Anganwadi child nutrition practices and Indian growth indicators.'
                : language === 'kn'
                ? 'ಉತ್ತಮ ಪ್ರಯತ್ನ! ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಪೌಷ್ಟಿಕಾಂಶ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಆಹಾರ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
                : 'Good effort! Review the awareness modules and age-wise diet charts, then retake the quiz anytime.'}
            </p>
            <button
              type="button"
              onClick={handleRetakeQuiz}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.actions.retakeQuiz}</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
