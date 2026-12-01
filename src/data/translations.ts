import { Language } from './nutritionData';

export type NavSectionId =
  | 'home'
  | 'national-dashboard'
  | 'state-comparison'
  | 'state-details'
  | 'nutrition-awareness'
  | 'food-guide'
  | 'diet-charts'
  | 'about';

export interface TranslationBundle {
  portalTitle: string;
  portalSubtitle: string;
  navGroups: {
    monitoring: string;
    awareness: string;
  };
  nav: Record<NavSectionId, string>;
  actions: {
    searchPlaceholder: string;
    downloadReport: string;
    printReport: string;
    exploreDashboard: string;
    awarenessGuide: string;
    viewStateDetails: string;
    compareStates: string;
    retakeQuiz: string;
    submitQuiz: string;
    nextQuestion: string;
    switchToKannada: string;
    switchToEnglish: string;
  };
  indicators: {
    stunting: string;
    stuntingDesc: string;
    wasting: string;
    wastingDesc: string;
    underweight: string;
    underweightDesc: string;
    severeWasting: string;
    anaemia: string;
    nationalAvg: string;
    statesRepresented: string;
  };
  statusLabels: {
    belowAvg: string;
    nearAvg: string;
    priority: string;
  };
  home: {
    heroHeadline: string;
    heroBody: string;
    quickStateJump: string;
    module1Title: string;
    module1Desc: string;
    module2Title: string;
    module2Desc: string;
    karnatakaSpotlight: string;
    karnatakaSpotlightDesc: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    datasetSelectLabel: string;
    sourceLabel: string;
    reportingYearLabel: string;
    lastUpdatedLabel: string;
    mapTitle: string;
    mapSubtitle: string;
    trendTitle: string;
    burdenChartTitle: string;
  };
  comparison: {
    title: string;
    subtitle: string;
    selectStatesHint: string;
    presetsLabel: string;
    allStatesTableTitle: string;
  };
  stateDetails: {
    title: string;
    subtitle: string;
    selectState: string;
    vsNational: string;
    historicalTitle: string;
    districtTitle: string;
    districtNote: string;
    demoOperationsTitle: string;
  };
  awareness: {
    title: string;
    subtitle: string;
    quizTitle: string;
    quizSubtitle: string;
  };
  foodGuide: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    karnatakaBannerTitle: string;
    karnatakaBannerDesc: string;
  };
  dietCharts: {
    title: string;
    subtitle: string;
    medicalDisclaimerTitle: string;
    medicalDisclaimerBody: string;
    mealScheduleTitle: string;
    dosTitle: string;
    cautionTitle: string;
  };
  about: {
    title: string;
    subtitle: string;
    objectiveTitle: string;
    sourcesTitle: string;
    vscodeTitle: string;
  };
  footer: {
    projectCredit: string;
    dataNotice: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    portalTitle: 'PoshanSetu India',
    portalSubtitle: 'National Child Nutrition Monitoring & Anganwadi Awareness Portal',
    navGroups: {
      monitoring: 'Monitoring & Analytics',
      awareness: 'Awareness & Guidance'
    },
    nav: {
      home: 'Home',
      'national-dashboard': 'National Dashboard',
      'state-comparison': 'State-wise Comparison',
      'state-details': 'State Details',
      'nutrition-awareness': 'Nutrition Awareness',
      'food-guide': 'Healthy Food Guide',
      'diet-charts': 'Diet Charts',
      about: 'About Project'
    },
    actions: {
      searchPlaceholder: 'Search any State or Union Territory...',
      downloadReport: 'Download Report',
      printReport: 'Print Summary',
      exploreDashboard: 'Explore National Dashboard',
      awarenessGuide: 'Nutrition Awareness Guide',
      viewStateDetails: 'View State Details',
      compareStates: 'Compare States',
      retakeQuiz: 'Retake Quiz',
      submitQuiz: 'Check Answer',
      nextQuestion: 'Next Question',
      switchToKannada: 'ಕನ್ನಡ',
      switchToEnglish: 'English'
    },
    indicators: {
      stunting: 'Stunting (Height-for-Age)',
      stuntingDesc: 'Chronic undernutrition indicator in children under 5 years',
      wasting: 'Wasting (Weight-for-Height)',
      wastingDesc: 'Acute undernutrition indicator reflecting recent weight loss',
      underweight: 'Underweight (Weight-for-Age)',
      underweightDesc: 'Composite indicator of chronic and acute undernutrition',
      severeWasting: 'Severe Wasting',
      anaemia: 'Childhood Anaemia (6–59m)',
      nationalAvg: 'India National Average',
      statesRepresented: 'States & UTs Covered'
    },
    statusLabels: {
      belowAvg: 'Below Nat. Avg',
      nearAvg: 'Near Nat. Avg',
      priority: 'High Priority'
    },
    home: {
      heroHeadline: 'National Child Nutrition Monitoring & Anganwadi Awareness Dashboard',
      heroBody:
        'A public-health analytics and community nutrition portal empowering parents, Anganwadi workers, students, and health educators with verified NFHS indicators, state comparisons, affordable Indian food guidance, and age-wise diet charts for children aged 0–6 years.',
      quickStateJump: 'Inspect Any State / Union Territory',
      module1Title: 'National & State Nutrition Monitoring',
      module1Desc:
        'Explore verified NFHS-5 (2019–21) and NFHS-4 (2015–16) stunting, wasting, and underweight indicators across all 36 States and Union Territories.',
      module2Title: 'Anganwadi Nutrition Awareness & Diet Charts',
      module2Desc:
        'Practical bilingual (English & Kannada) meal plans, Karnataka local superfoods like Ragi and Drumstick leaves, hygiene habits, and an interactive quiz.',
      karnatakaSpotlight: 'Karnataka & Regional Anganwadi Focus',
      karnatakaSpotlightDesc:
        'Karnataka recorded 35.4% stunting and 19.5% wasting in NFHS-5, improving wasting substantially from 26.1% in NFHS-4. Explore district disparities and local millet-rich feeding solutions.'
    },
    dashboard: {
      title: 'National Child Nutrition Monitoring Dashboard',
      subtitle: 'Interactive national overview of under-5 child nutrition indicators, historical survey trends, and state-wise spatial distribution.',
      datasetSelectLabel: 'Active Dataset',
      sourceLabel: 'Source',
      reportingYearLabel: 'Reporting Year',
      lastUpdatedLabel: 'Last Updated',
      mapTitle: 'India State & UT Nutrition Map',
      mapSubtitle: 'Click any state or union territory on the map to inspect its detailed dashboard.',
      trendTitle: 'Multi-Survey National Trend (NFHS-3 to NFHS-5)',
      burdenChartTitle: 'State Comparison vs National Average'
    },
    comparison: {
      title: 'State-wise Nutrition Comparison',
      subtitle: 'Select two or more Indian States or Union Territories to benchmark stunting, wasting, and underweight rates side by side.',
      selectStatesHint: 'Add or remove states below (up to 6 at once)',
      presetsLabel: 'Quick Regional Presets',
      allStatesTableTitle: 'All 36 States & Union Territories Data Matrix'
    },
    stateDetails: {
      title: 'State & Union Territory Nutrition Profile',
      subtitle: 'Detailed indicator breakdown, historical NFHS-4 vs NFHS-5 trajectory, and regional context.',
      selectState: 'Select State / UT',
      vsNational: 'vs India Average',
      historicalTitle: 'Historical Survey Progression (NFHS-4 vs NFHS-5)',
      districtTitle: 'District-Level Snapshot',
      districtNote: 'District figures reflect official NFHS-5 District Fact Sheets paired with illustrative Demo SNP coverage.',
      demoOperationsTitle: 'Anganwadi Operational Context (DEMO DATA)'
    },
    awareness: {
      title: 'Child Nutrition Awareness (0–6 Years)',
      subtitle: 'Simple, practical guidance for parents and Anganwadi workers on balanced diets, breastfeeding, hygiene, and early growth monitoring.',
      quizTitle: 'Interactive Nutrition Awareness Quiz',
      quizSubtitle: 'Test your knowledge of infant feeding, micronutrients, and NFHS child growth indicators.'
    },
    foodGuide: {
      title: 'Affordable Indian Healthy Food Guide',
      subtitle: 'Nutrient-rich, locally available everyday foods for growing Anganwadi children, including Karnataka traditional meals.',
      searchPlaceholder: 'Search foods (e.g., Ragi, Dal, Egg, Spinach)...',
      karnatakaBannerTitle: 'Karnataka Local Nutrition Spotlight',
      karnatakaBannerDesc:
        'Ragi Mudde, Hesaru Bele Kosambari, Nugge Soppu Sambar, and Jolada Rotti deliver high calcium, iron, and protein at low household cost.'
    },
    dietCharts: {
      title: 'Age-Wise Child Diet Charts (0–6 Years)',
      subtitle: 'Structured feeding schedules, texture progression, and portion guidance for infants, toddlers, and pre-school children.',
      medicalDisclaimerTitle: 'Important Medical & Professional Advisory',
      medicalDisclaimerBody:
        'This diet chart provides general public-health nutrition guidance. Individual feeding needs, food allergies, severe acute malnutrition (SAM), or medical conditions must always be assessed by a qualified pediatrician, doctor, or registered dietitian.',
      mealScheduleTitle: 'Recommended Daily Meal Structure',
      dosTitle: 'Recommended Feeding Practices',
      cautionTitle: 'Foods & Habits to Avoid'
    },
    about: {
      title: 'About This Community Development Project',
      subtitle: 'Architecture, verified data governance, bilingual accessibility, and local Visual Studio Code setup instructions.',
      objectiveTitle: 'Project Objective & Beneficiaries',
      sourcesTitle: 'Data Integrity & Official Sources',
      vscodeTitle: 'Developer Setup Guide (Visual Studio Code)'
    },
    footer: {
      projectCredit: 'National Child Nutrition Monitoring & Nutrition Awareness Dashboard for Anganwadi Children · Community Development Project',
      dataNotice: 'Verified NFHS-4 & NFHS-5 statistics (MoHFW, Govt. of India). Operational counts explicitly marked DEMO DATA.'
    }
  },
  kn: {
    portalTitle: 'ಪೋಷಣ್ ಸೇತು ಭಾರತ',
    portalSubtitle: 'ರಾಷ್ಟ್ರೀಯ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಅಂಗನವಾಡಿ ಜಾಗೃತಿ ವೇದಿಕೆ',
    navGroups: {
      monitoring: 'ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ವಿಶ್ಲೇಷಣೆ',
      awareness: 'ಜಾಗೃತಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ'
    },
    nav: {
      home: 'ಮುಖಪುಟ',
      'national-dashboard': 'ರಾಷ್ಟ್ರೀಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      'state-comparison': 'ರಾಜ್ಯವಾರು ಹೋಲಿಕೆ',
      'state-details': 'ರಾಜ್ಯದ ವಿವರಗಳು',
      'nutrition-awareness': 'ಪೌಷ್ಟಿಕಾಂಶ ಜಾಗೃತಿ',
      'food-guide': 'ಆರೋಗ್ಯಕರ ಆಹಾರ ಮಾರ್ಗದರ್ಶಿ',
      'diet-charts': 'ಆಹಾರ ಪಟ್ಟಿ (Diet Charts)',
      about: 'ಯೋಜನೆಯ ಬಗ್ಗೆ'
    },
    actions: {
      searchPlaceholder: 'ಯಾವುದೇ ರಾಜ್ಯ ಅಥವಾ ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ ಹುಡುಕಿ...',
      downloadReport: 'ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      printReport: 'ವರದಿ ಮುದ್ರಿಸಿ',
      exploreDashboard: 'ರಾಷ್ಟ್ರೀಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ',
      awarenessGuide: 'ಪೌಷ್ಟಿಕಾಂಶ ಜಾಗೃತಿ ಮಾರ್ಗದರ್ಶಿ',
      viewStateDetails: 'ರಾಜ್ಯದ ವಿವರ ನೋಡಿ',
      compareStates: 'ರಾಜ್ಯಗಳನ್ನು ಹೋಲಿಸಿ',
      retakeQuiz: 'ಮತ್ತೆ ರಸಪ್ರಶ್ನೆ ಆಡಿ',
      submitQuiz: 'ಉತ್ತರ ಪರಿಶೀಲಿಸಿ',
      nextQuestion: 'ಮುಂದಿನ ಪ್ರಶ್ನೆ',
      switchToKannada: 'ಕನ್ನಡ',
      switchToEnglish: 'English'
    },
    indicators: {
      stunting: 'ಕುಂಠಿತ ಬೆಳವಣಿಗೆ (Stunting)',
      stuntingDesc: '5 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಲ್ಲಿ ದೀರ್ಘಕಾಲದ ಪೌಷ್ಟಿಕಾಂಶ ಕೊರತೆ (ವಯಸ್ಸಿಗೆ ತಕ್ಕ ಎತ್ತರ ಕಡಿಮೆ)',
      wasting: 'ಕೃಶತೆ (Wasting)',
      wastingDesc: 'ಇತ್ತೀಚಿನ ತೂಕ ನಷ್ಟವನ್ನು ಸೂಚಿಸುವ ತೀವ್ರ ಅಪೌಷ್ಟಿಕತೆ (ಎತ್ತರಕ್ಕೆ ತಕ್ಕ ತೂಕ ಕಡಿಮೆ)',
      underweight: 'ತೂಕದ ಕೊರತೆ (Underweight)',
      underweightDesc: 'ವಯಸ್ಸಿಗೆ ತಕ್ಕ ತೂಕ ಕಡಿಮೆ ಇರುವ ಸಂಯೋಜಿತ ಸೂಚ್ಯಂಕ',
      severeWasting: 'ತೀವ್ರ ಕೃಶತೆ',
      anaemia: 'ಮಕ್ಕಳ ರಕ್ತಹೀನತೆ (6–59 ತಿಂಗಳು)',
      nationalAvg: 'ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಸರಾಸರಿ',
      statesRepresented: 'ಒಳಗೊಂಡಿರುವ ರಾಜ್ಯಗಳು ಮತ್ತು UTಗಳು'
    },
    statusLabels: {
      belowAvg: 'ರಾಷ್ಟ್ರೀಯ ಸರಾಸರಿಗಿಂತ ಉತ್ತಮ',
      nearAvg: 'ರಾಷ್ಟ್ರೀಯ ಸರಾಸರಿ ಹತ್ತಿರ',
      priority: 'ಹೆಚ್ಚಿನ ಆದ್ಯತೆ ಅಗತ್ಯ'
    },
    home: {
      heroHeadline: 'ರಾಷ್ಟ್ರೀಯ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಅಂಗನವಾಡಿ ಜಾಗೃತಿ ವೇದಿಕೆ',
      heroBody:
        'ಪೋಷಕರು, ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸಮುದಾಯ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರಿಗೆ ಅಧಿಕೃತ NFHS ದತ್ತಾಂಶ, ರಾಜ್ಯವಾರು ಹೋಲಿಕೆ, ಕೈಗೆಟುಕುವ ಭಾರತೀಯ ಆಹಾರ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು 0–6 ವರ್ಷದ ಮಕ್ಕಳ ಆಹಾರ ಪಟ್ಟಿಯನ್ನು ಒದಗಿಸುವ ಸಮಗ್ರ ಡಿಜಿಟಲ್ ವೇದಿಕೆ.',
      quickStateJump: 'ಯಾವುದೇ ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ ಆಯ್ಕೆಮಾಡಿ',
      module1Title: 'ರಾಷ್ಟ್ರೀಯ ಮತ್ತು ರಾಜ್ಯ ಪೌಷ್ಟಿಕಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ',
      module1Desc:
        'ಎಲ್ಲಾ 36 ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ NFHS-5 (2019–21) ಮತ್ತು NFHS-4 (2015–16) ಸ್ಟಂಟಿಂಗ್, ವೇಸ್ಟಿಂಗ್ ಮತ್ತು ತೂಕ ಕೊರತೆ ಅಂಕಿಅಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      module2Title: 'ಅಂಗನವಾಡಿ ಪೌಷ್ಟಿಕಾಂಶ ಜಾಗೃತಿ ಮತ್ತು ಆಹಾರ ಪಟ್ಟಿ',
      module2Desc:
        'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ವಯಸ್ಸಿಗೆ ತಕ್ಕ ಆಹಾರ ಪಟ್ಟಿ, ರಾಗಿ ಮತ್ತು ನುಗ್ಗೆ ಸೊಪ್ಪಿನಂತಹ ಕರ್ನಾಟಕದ ಸ್ಥಳೀಯ ಆಹಾರಗಳು, ಸ್ವಚ್ಛತಾ ಕ್ರಮಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆ.',
      karnatakaSpotlight: 'ಕರ್ನಾಟಕ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಅಂಗನವಾಡಿ ಗಮನ',
      karnatakaSpotlightDesc:
        'ಕರ್ನಾಟಕವು NFHS-5 ನಲ್ಲಿ 35.4% ಸ್ಟಂಟಿಂಗ್ ಮತ್ತು 19.5% ವೇಸ್ಟಿಂಗ್ ದಾಖಲಿಸಿದೆ (NFHS-4 ರ 26.1% ರಿಂದ ಗಮನಾರ್ಹ ಸುಧಾರಣೆ). ಜಿಲ್ಲಾವಾರು ವಿವರ ಮತ್ತು ಸ್ಥಳೀಯ ಆಹಾರ ಪರಿಹಾರಗಳನ್ನು ನೋಡಿ.'
    },
    dashboard: {
      title: 'ರಾಷ್ಟ್ರೀಯ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಮೇಲ್ವಿಚಾರಣಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      subtitle: '5 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಸೂಚ್ಯಂಕಗಳು, ಬಹು-ಸಮೀಕ್ಷಾ ಪ್ರವೃತ್ತಿ ಮತ್ತು ಭಾರತದ ನಕ್ಷೆಯ ಸಮಗ್ರ ನೋಟ.',
      datasetSelectLabel: 'ಸಕ್ರಿಯ ದತ್ತಾಂಶ',
      sourceLabel: 'ದತ್ತಾಂಶ ಮೂಲ',
      reportingYearLabel: 'ವರದಿ ವರ್ಷ',
      lastUpdatedLabel: 'ಕೊನೆಯ ನವೀಕರಣ',
      mapTitle: 'ಭಾರತ ರಾಜ್ಯ ಮತ್ತು UT ಪೌಷ್ಟಿಕಾಂಶ ನಕ್ಷೆ',
      mapSubtitle: 'ರಾಜ್ಯದ ವಿವರವಾದ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಲು ನಕ್ಷೆಯ ಮೇಲೆ ಯಾವುದೇ ರಾಜ್ಯವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.',
      trendTitle: 'ಬಹು-ಸಮೀಕ್ಷಾ ರಾಷ್ಟ್ರೀಯ ಪ್ರವೃತ್ತಿ (NFHS-3 ರಿಂದ NFHS-5)',
      burdenChartTitle: 'ರಾಷ್ಟ್ರೀಯ ಸರಾಸರಿಗೆ ಹೋಲಿಸಿದರೆ ರಾಜ್ಯಗಳ ಸ್ಥಿತಿ'
    },
    comparison: {
      title: 'ರಾಜ್ಯವಾರು ಪೌಷ್ಟಿಕಾಂಶ ಹೋಲಿಕೆ',
      subtitle: 'ಎರಡು ಅಥವಾ ಹೆಚ್ಚಿನ ಭಾರತೀಯ ರಾಜ್ಯಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ಸ್ಟಂಟಿಂಗ್, ವೇಸ್ಟಿಂಗ್ ಮತ್ತು ತೂಕ ಕೊರತೆಯನ್ನು ಹೋಲಿಸಿ.',
      selectStatesHint: 'ಕೆಳಗೆ ರಾಜ್ಯಗಳನ್ನು ಸೇರಿಸಿ ಅಥವಾ ತೆಗೆದುಹಾಕಿ (ಒಂದೇ ಬಾರಿಗೆ 6 ರಾಜ್ಯಗಳವರೆಗೆ)',
      presetsLabel: 'ತ್ವರಿತ ಪ್ರಾದೇಶಿಕ ಆಯ್ಕೆಗಳು',
      allStatesTableTitle: 'ಎಲ್ಲಾ 36 ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳ ಪಟ್ಟಿ'
    },
    stateDetails: {
      title: 'ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶದ ಪೌಷ್ಟಿಕಾಂಶ ವಿವರ',
      subtitle: 'ವಿವರವಾದ ಸೂಚ್ಯಂಕಗಳು, NFHS-4 ಮತ್ತು NFHS-5 ಹೋಲಿಕೆ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಮಾಹಿತಿ.',
      selectState: 'ರಾಜ್ಯ / UT ಆಯ್ಕೆಮಾಡಿ',
      vsNational: 'ಭಾರತದ ಸರಾಸರಿಗೆ ಹೋಲಿಸಿದರೆ',
      historicalTitle: 'ಹಿಂದಿನ ಸಮೀಕ್ಷೆ ಪ್ರಗತಿ (NFHS-4 vs NFHS-5)',
      districtTitle: 'ಜಿಲ್ಲಾವಾರು ಮಾಹಿತಿ ನೋಟ',
      districtNote: 'ಜಿಲ್ಲಾವಾರು ಅಂಕಿಅಂಶಗಳು ಅಧಿಕೃತ NFHS-5 ಜಿಲ್ಲಾ ವರದಿ ಮತ್ತು ಮಾದರಿ DEMO SNP ಕವರೇಜ್ ತೋರಿಸುತ್ತವೆ.',
      demoOperationsTitle: 'ಅಂಗನವಾಡಿ ಕಾರ್ಯಾಚರಣೆ ಮಾಹಿತಿ (DEMO DATA)'
    },
    awareness: {
      title: 'ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಜಾಗೃತಿ (0–6 ವರ್ಷಗಳು)',
      subtitle: 'ಪೋಷಕರು ಮತ್ತು ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯರಿಗೆ ಸಮತೋಲಿತ ಆಹಾರ, ತಾಯಿ ಹಾಲು, ಸ್ವಚ್ಛತೆ ಮತ್ತು ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆಯ ಸರಳ ಮಾರ್ಗದರ್ಶಿ.',
      quizTitle: 'ಪೌಷ್ಟಿಕಾಂಶ ಜಾಗೃತಿ ರಸಪ್ರಶ್ನೆ',
      quizSubtitle: 'ಶಿಶು ಆಹಾರ, ಪೋಷಕಾಂಶಗಳು ಮತ್ತು NFHS ಸೂಚ್ಯಂಕಗಳ ಕುರಿತು ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ.'
    },
    foodGuide: {
      title: 'ಕೈಗೆಟುಕುವ ಭಾರತೀಯ ಆರೋಗ್ಯಕರ ಆಹಾರ ಮಾರ್ಗದರ್ಶಿ',
      subtitle: 'ಅಂಗನವಾಡಿ ಮಕ್ಕಳಿಗೆ ಸ್ಥಳೀಯವಾಗಿ ಲಭ್ಯವಿರುವ ಪೌಷ್ಟಿಕ ಆಹಾರಗಳು ಮತ್ತು ಕರ್ನಾಟಕದ ವಿಶೇಷ ಆಹಾರಗಳು.',
      searchPlaceholder: 'ಆಹಾರಗಳನ್ನು ಹುಡುಕಿ (ಉದಾ: ರಾಗಿ, ಬೇಳೆ, ಮೊಟ್ಟೆ, ಸೊಪ್ಪು)...',
      karnatakaBannerTitle: 'ಕರ್ನಾಟಕದ ಸ್ಥಳೀಯ ಪೌಷ್ಟಿಕಾಂಶ ವಿಶೇಷತೆ',
      karnatakaBannerDesc:
        'ರಾಗಿ ಮುದ್ದೆ, ಹೆಸರುಬೇಳೆ ಕೋಸಂಬರಿ, ನುಗ್ಗೆ ಸೊಪ್ಪಿನ ಸಾಂಬಾರ್ ಮತ್ತು ಜೋಳದ ರೊಟ್ಟಿ ಕಡಿಮೆ ವೆಚ್ಚದಲ್ಲಿ ಹೆಚ್ಚಿನ ಕ್ಯಾಲ್ಸಿಯಂ, ಕಬ್ಬಿಣಾಂಶ ಮತ್ತು ಪ್ರೋಟೀನ್ ಒದಗಿಸುತ್ತವೆ.'
    },
    dietCharts: {
      title: 'ವಯಸ್ಸಿನ ಆಧಾರಿತ ಮಕ್ಕಳ ಆಹಾರ ಪಟ್ಟಿ (0–6 ವರ್ಷ)',
      subtitle: 'ಶಿಶುಗಳು ಮತ್ತು ಅಂಗನವಾಡಿ ಮಕ್ಕಳಿಗೆ ವಯಸ್ಸಿಗೆ ತಕ್ಕ ಆಹಾರ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಪ್ರಮಾಣದ ಮಾರ್ಗದರ್ಶಿ.',
      medicalDisclaimerTitle: 'ಪ್ರಮುಖ ವೈದ್ಯಕೀಯ ಸೂಚನೆ',
      medicalDisclaimerBody:
        'ಈ ಆಹಾರ ಪಟ್ಟಿಯು ಸಾಮಾನ್ಯ ಸಾರ್ವಜನಿಕ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನವಾಗಿದೆ. ಮಕ್ಕಳ ವೈಯಕ್ತಿಕ ಆಹಾರ ಅಗತ್ಯಗಳು, ಅಲರ್ಜಿ ಅಥವಾ ವೈದ್ಯಕೀಯ ಸಮಸ್ಯೆಗಳನ್ನು ಅರ್ಹ ವೈದ್ಯರು ಅಥವಾ ಆಹಾರ ತಜ್ಞರಿಂದ ಪರಿಶೀಲಿಸಬೇಕು.',
      mealScheduleTitle: 'ಶಿಫಾರಸು ಮಾಡಿದ ದೈನಂದಿನ ಆಹಾರ ವೇಳಾಪಟ್ಟಿ',
      dosTitle: 'ಅನುಸರಿಸಬೇಕಾದ ಉತ್ತಮ ಅಭ್ಯಾಸಗಳು',
      cautionTitle: 'ತಪ್ಪಿಸಬೇಕಾದ ಆಹಾರ ಮತ್ತು ಅಭ್ಯಾಸಗಳು'
    },
    about: {
      title: 'ಸಮುದಾಯ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಯ ಬಗ್ಗೆ',
      subtitle: 'ತಾಂತ್ರಿಕ ವಿನ್ಯಾಸ, ಅಧಿಕೃತ ದತ್ತಾಂಶ ನೀತಿ, ದ್ವಿಭಾಷಾ ಸೌಲಭ್ಯ ಮತ್ತು Visual Studio Code ನಲ್ಲಿ ರನ್ ಮಾಡುವ ವಿಧಾನ.',
      objectiveTitle: 'ಯೋಜನೆಯ ಉದ್ದೇಶ ಮತ್ತು ಫಲಾನುಭವಿಗಳು',
      sourcesTitle: 'ದತ್ತಾಂಶ ನಿಖರತೆ ಮತ್ತು ಅಧಿಕೃತ ಮೂಲಗಳು',
      vscodeTitle: 'ಡೆವಲಪರ್ ಸೆಟಪ್ ಮಾರ್ಗದರ್ಶಿ (Visual Studio Code)'
    },
    footer: {
      projectCredit: 'ರಾಷ್ಟ್ರೀಯ ಮಕ್ಕಳ ಪೌಷ್ಟಿಕಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಅಂಗನವಾಡಿ ಜಾಗೃತಿ ವೇದಿಕೆ · ಸಮುದಾಯ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆ',
      dataNotice: 'ಅಧಿಕೃತ NFHS-4 ಮತ್ತು NFHS-5 ಅಂಕಿಅಂಶಗಳು (ಭಾರತ ಸರ್ಕಾರ). ಕಾರ್ಯಾಚರಣೆ ಸಂಖ್ಯೆಗಳು DEMO DATA ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ.'
    }
  }
};
