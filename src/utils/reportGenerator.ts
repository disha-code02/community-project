import {
  DIET_CHARTS_DATA,
  Language,
  NATIONAL_DATASETS,
  STATES_NUTRITION_DATA
} from '../data/nutritionData';

export function downloadNutritionReport(language: Language, stateCode: string) {
  const national = NATIONAL_DATASETS.nfhs5;
  const state = STATES_NUTRITION_DATA.find((s) => s.code === stateCode) || STATES_NUTRITION_DATA[0];

  const lines: string[] = [];

  if (language === 'kn') {
    lines.push('====================================================================');
    lines.push('ರಾಷ್ಟ್ರೀಯ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಅಂಗನವಾಡಿ ಜಾಗೃತಿ ವರದಿ');
    lines.push('====================================================================');
    lines.push(`ದತ್ತಾಂಶ ಮೂಲ: ${national.sourceKn}`);
    lines.push(`ವರದಿ ವರ್ಷ: ${national.reportingYear} | ಸ್ಥಿತಿ: ಪರಿಶೀಲಿತ ಸರ್ಕಾರಿ ಸಮೀಕ್ಷಾ ದತ್ತಾಂಶ`);
    lines.push('');
    lines.push('1. ಭಾರತ ರಾಷ್ಟ್ರೀಯ ಸಾರಾಂಶ (NFHS-5, 5 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳು)');
    lines.push(`- ಕುಂಠಿತ ಬೆಳವಣಿಗೆ (Stunting): ${national.stunting}%`);
    lines.push(`- ಕೃಶತೆ (Wasting): ${national.wasting}%`);
    lines.push(`- ತೂಕ ಕೊರತೆ (Underweight): ${national.underweight}%`);
    lines.push(`- ರಕ್ತಹೀನತೆ (6–59 ತಿಂಗಳು): ${national.coverageValue}`);
    lines.push('');
    lines.push(`2. ಆಯ್ದ ರಾಜ್ಯ ವಿವರ: ${state.nameKn} (${state.name})`);
    lines.push(`- ಸ್ಟಂಟಿಂಗ್ (NFHS-5): ${state.nfhs5.stunting}% (NFHS-4: ${state.nfhs4.stunting}%)`);
    lines.push(`- ವೇಸ್ಟಿಂಗ್ (NFHS-5): ${state.nfhs5.wasting}% (NFHS-4: ${state.nfhs4.wasting}%)`);
    lines.push(`- ತೂಕ ಕೊರತೆ (NFHS-5): ${state.nfhs5.underweight}% (NFHS-4: ${state.nfhs4.underweight}%)`);
    lines.push(`- [DEMO DATA] ಮಾದರಿ ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು: ${state.demoOperational.anganwadiCentres.toLocaleString()}`);
    lines.push('');
    lines.push('3. ವಯಸ್ಸಿನ ಆಧಾರಿತ ಅಂಗನವಾಡಿ ಆಹಾರ ಸಲಹೆ (0–6 ವರ್ಷ)');
    DIET_CHARTS_DATA.forEach((group) => {
      lines.push(`* ${group.ageLabelKn}: ${group.focusTitleKn}`);
      lines.push(`  ಆವರ್ತನ: ${group.frequencyKn}`);
      lines.push(`  ಪ್ರಮಾಣ: ${group.portionGuideKn}`);
    });
    lines.push('');
    lines.push('ವೈದ್ಯಕೀಯ ಸೂಚನೆ: ಈ ವರದಿಯು ಸಾಮಾನ್ಯ ಜಾಗೃತಿಗಾಗಿ ಮಾತ್ರ. ವೈಯಕ್ತಿಕ ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆಗಾಗಿ ಅರ್ಹ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.');
  } else {
    lines.push('====================================================================');
    lines.push('NATIONAL CHILD NUTRITION MONITORING & ANGANWADI AWARENESS REPORT');
    lines.push('====================================================================');
    lines.push(`Primary Reference Source: ${national.source}`);
    lines.push(`Reporting Year: ${national.reportingYear} | Last Updated: ${national.lastUpdated}`);
    lines.push('');
    lines.push('1. INDIA NATIONAL SNAPSHOT (Children Under 5 Years - NFHS-5)');
    lines.push(`- Stunting (Height-for-Age):    ${national.stunting}%`);
    lines.push(`- Wasting (Weight-for-Height):  ${national.wasting}%`);
    lines.push(`- Underweight (Weight-for-Age): ${national.underweight}%`);
    lines.push(`- Childhood Anaemia (6–59m):    ${national.coverageValue}`);
    lines.push(`- States & UTs Represented:     ${national.statesCount}`);
    lines.push('');
    lines.push(`2. SELECTED STATE PROFILE: ${state.name} (${state.type})`);
    lines.push(`- Stunting:    ${state.nfhs5.stunting}% (NFHS-4: ${state.nfhs4.stunting}%)`);
    lines.push(`- Wasting:     ${state.nfhs5.wasting}% (NFHS-4: ${state.nfhs4.wasting}%)`);
    lines.push(`- Underweight: ${state.nfhs5.underweight}% (NFHS-4: ${state.nfhs4.underweight}%)`);
    lines.push(`- Severe Wasting (NFHS-5): ${state.nfhs5.severeWasting}% | Anaemia: ${state.nfhs5.anaemia6to59m}%`);
    lines.push(`- [DEMO DATA] Sample Anganwadi Centres: ${state.demoOperational.anganwadiCentres.toLocaleString()} | Sample SNP Coverage: ${state.demoOperational.snpCoveragePct}%`);
    lines.push('');
    lines.push('3. AGE-WISE ANGANWADI NUTRITION SUMMARY (0–6 YEARS)');
    DIET_CHARTS_DATA.forEach((group) => {
      lines.push(`* ${group.ageLabel}: ${group.focusTitle}`);
      lines.push(`  Frequency: ${group.frequency}`);
      lines.push(`  Portion:   ${group.portionGuide}`);
    });
    lines.push('');
    lines.push('MEDICAL DISCLAIMER: For educational and community awareness use only. Individual feeding needs and medical conditions must be assessed by qualified health professionals.');
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Child_Nutrition_Report_${state.code}_${language.toUpperCase()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
