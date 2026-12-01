import { Code2, Database, FileCheck2, Globe, Terminal, Users } from 'lucide-react';
import { Language } from '../data/nutritionData';
import { TranslationBundle } from '../data/translations';

interface AboutProjectPageProps {
  language: Language;
  t: TranslationBundle;
}

export function AboutProjectPage({ language, t }: AboutProjectPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.about.title}</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">{t.about.subtitle}</p>
      </div>

      {/* Objective & Beneficiaries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-700">
            <Users className="w-5 h-5" />
            <h2 className="text-lg font-bold text-slate-900">{t.about.objectiveTitle}</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {language === 'kn'
              ? 'ರಾಷ್ಟ್ರೀಯ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಅಂಗನವಾಡಿ ಜಾಗೃತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಭಾರತದಾದ್ಯಂತ 0–6 ವರ್ಷದ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಸ್ಥಿತಿಗತಿ ಮತ್ತು ಆರೋಗ್ಯಕರ ಆಹಾರ ಅಭ್ಯಾಸಗಳನ್ನು ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ಒದಗಿಸುತ್ತದೆ.'
              : 'This community development platform combines verified Indian child nutrition surveillance analytics with practical, culturally grounded Anganwadi nutrition education. It is built for parents, Anganwadi workers, public-health students, and community health educators.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="font-bold text-slate-900 block">
                {language === 'kn' ? 'ಪೋಷಕರು ಮತ್ತು ಕುಟುಂಬಗಳು' : 'Parents & Caregivers'}
              </span>
              <span className="text-slate-600 mt-1 block">
                {language === 'kn'
                  ? '0–6 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ವಯಸ್ಸಿಗೆ ತಕ್ಕ ಆಹಾರ ಪಟ್ಟಿ ಮತ್ತು ಸ್ಥಳೀಯ ಪೌಷ್ಟಿಕ ಆಹಾರ ಮಾಹಿತಿ.'
                  : 'Clear age-wise diet charts, choking-safe nut preparation, and affordable home meal ideas.'}
              </span>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="font-bold text-slate-900 block">
                {language === 'kn' ? 'ಅಂಗನವಾಡಿ ಮತ್ತು ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರು' : 'Anganwadi & Health Workers'}
              </span>
              <span className="text-slate-600 mt-1 block">
                {language === 'kn'
                  ? 'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸಮುದಾಯ ಜಾಗೃತಿ, ರಸಪ್ರಶ್ನೆ ಮತ್ತು ಮುದ್ರಿಸಬಹುದಾದ ವರದಿ.'
                  : 'Bilingual English/Kannada guidance, interactive awareness quiz, and downloadable reports.'}
              </span>
            </div>
          </div>
        </section>

        {/* Data Governance & Official Sources */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-sky-700">
            <Database className="w-5 h-5" />
            <h2 className="text-lg font-bold text-slate-900">{t.about.sourcesTitle}</h2>
          </div>
          <ul className="space-y-3 text-xs text-slate-700 leading-relaxed">
            <li className="flex items-start gap-2">
              <FileCheck2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                <strong>NFHS-5 (2019–21) & NFHS-4 (2015–16):</strong> Ministry of Health and Family Welfare (MoHFW) & IIPS published state and national under-5 Stunting, Wasting, Underweight, and Anaemia benchmarks.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <FileCheck2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                <strong>WHO & MWCD / ICDS Guidelines:</strong> Exclusive breastfeeding (0–6m), complementary feeding progression (6–24m), and preschool dietary diversity (3–6y).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Globe className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" />
              <span>
                <strong>Strict Non-Mixing & DEMO DATA Policy:</strong> Survey years (NFHS-4 vs NFHS-5) are never silently blended. Illustrative Anganwadi operational metrics modeled on POSHAN Tracker are explicitly tagged <code>DEMO DATA</code>.
              </span>
            </li>
          </ul>
        </section>
      </div>

      {/* Visual Studio Code Setup & Project Structure Guide */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 text-slate-900">
          <Code2 className="w-5 h-5 text-sky-700" />
          <h2 className="text-lg font-bold">{t.about.vscodeTitle}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              {language === 'kn' ? '1. ಫೈಲ್ ರಚನೆ (Modular File Structure)' : '1. Organized Modular Architecture'}
            </h3>
            <pre className="p-4 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
{`├── index.html                  # Document entry & Google Fonts
├── package.json                # React, Vite, Tailwind, Chart.js
└── src/
    ├── index.css               # Global Tailwind v4 & print styles
    ├── App.tsx                 # Navigation shell & bilingual state
    ├── data/
    │   ├── nutritionData.ts    # NFHS-5/4 datasets, foods, diet charts
    │   └── translations.ts     # English & Kannada UI dictionary
    ├── components/
    │   ├── ChartCanvas.tsx     # Chart.js visualization wrapper
    │   └── IndiaNutritionMap.tsx # Interactive 36 State/UT India map
    ├── utils/
    │   └── reportGenerator.ts  # Downloadable bilingual report builder
    └── pages/                  # 8 dedicated modular portal views`}
            </pre>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              {language === 'kn'
                ? '2. Visual Studio Code ನಲ್ಲಿ ರನ್ ಮಾಡುವ ಹಂತಗಳು'
                : '2. How to Save & Run in Visual Studio Code'}
            </h3>
            <ol className="space-y-2.5 text-xs text-slate-700 leading-relaxed list-decimal list-inside">
              <li>
                Open the project folder in <strong>Visual Studio Code</strong> (<code>File → Open Folder</code>).
              </li>
              <li>
                Ensure <strong>Node.js (v18+)</strong> is installed, then open the VS Code Integrated Terminal (<code>Ctrl + `</code>).
              </li>
              <li>
                Install dependencies and start the local server on port 3000:
              </li>
            </ol>
            <div className="p-4 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400">
                <Terminal className="w-3.5 h-3.5" />
                <span># Install packages</span>
              </div>
              <div>npm install</div>
              <div className="flex items-center gap-2 text-emerald-400 pt-1">
                <Terminal className="w-3.5 h-3.5" />
                <span># Start local development server</span>
              </div>
              <div>npm run dev</div>
              <div className="flex items-center gap-2 text-emerald-400 pt-1">
                <Terminal className="w-3.5 h-3.5" />
                <span># Build production bundle</span>
              </div>
              <div>npm run build</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
