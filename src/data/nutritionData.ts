export type Language = 'en' | 'kn';

export type SurveyDatasetId = 'nfhs5' | 'nfhs4' | 'demo_operational';

export type MetricKey = 'stunting' | 'wasting' | 'underweight';

export interface StateNutritionRecord {
  code: string;
  name: string;
  nameKn: string;
  type: 'State' | 'Union Territory';
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast' | 'Islands';
  nfhs5: {
    stunting: number;
    wasting: number;
    underweight: number;
    severeWasting: number;
    anaemia6to59m: number;
  };
  nfhs4: {
    stunting: number;
    wasting: number;
    underweight: number;
  };
  demoOperational: {
    anganwadiCentres: number;
    childrenRegistered0to6y: number;
    snpCoveragePct: number;
    growthMonitoringPct: number;
  };
  /** Rough grid/map coordinates for interactive schematic & geographic map rendering */
  mapPos: { x: number; y: number };
}

export interface DistrictSampleRecord {
  district: string;
  districtKn: string;
  stunting: number;
  wasting: number;
  underweight: number;
  snpCoverageDemo: number;
  sourceLabel: string;
}

export interface DatasetMetadata {
  id: SurveyDatasetId;
  label: string;
  labelKn: string;
  source: string;
  sourceKn: string;
  reportingYear: string;
  lastUpdated: string;
  isDemo: boolean;
  totalChildrenLabel: string;
  totalChildrenValue: string;
  stunting: number;
  wasting: number;
  underweight: number;
  coverageLabel: string;
  coverageValue: string;
  statesCount: number;
  methodologyNote: string;
  methodologyNoteKn: string;
}

export const NATIONAL_DATASETS: Record<SurveyDatasetId, DatasetMetadata> = {
  nfhs5: {
    id: 'nfhs5',
    label: 'NFHS-5 (Verified Survey)',
    labelKn: 'NFHS-5 (ಅಧಿಕೃತ ಸಮೀಕ್ಷೆ)',
    source: 'National Family Health Survey-5 (MoHFW & IIPS, Govt. of India)',
    sourceKn: 'ರಾಷ್ಟ್ರೀಯ ಕುಟುಂಬ ಆರೋಗ್ಯ ಸಮೀಕ್ಷೆ-5 (ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ)',
    reportingYear: '2019–2021',
    lastUpdated: '2022 Official Compendium Release',
    isDemo: false,
    totalChildrenLabel: 'NFHS-5 Sampled Households / Under-5 Population Context',
    totalChildrenValue: '636,699 Households',
    stunting: 35.5,
    wasting: 19.3,
    underweight: 32.1,
    coverageLabel: 'Anaemia Prevalence (6–59 Months, NFHS-5)',
    coverageValue: '67.1%',
    statesCount: 36,
    methodologyNote:
      'Verified national prevalence indicators for children under 5 years from NFHS-5 (2019–21). Do not mix directly with administrative monthly POSHAN Tracker counts due to differing survey methodology.',
    methodologyNoteKn:
      'NFHS-5 (2019–21) ಅಡಿಯಲ್ಲಿ 5 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಪೌಷ್ಟಿಕಾಂಶ ದತ್ತಾಂಶ. ಸಮೀಕ್ಷಾ ವಿಧಾನಗಳು ವಿಭಿನ್ನವಾಗಿರುವುದರಿಂದ ಮಾಸಿಕ ಆಡಳಿತಾತ್ಮಕ ದತ್ತಾಂಶದೊಂದಿಗೆ ನೇರವಾಗಿ ಮಿಶ್ರಣ ಮಾಡಬೇಡಿ.'
  },
  nfhs4: {
    id: 'nfhs4',
    label: 'NFHS-4 (Historical Baseline)',
    labelKn: 'NFHS-4 (ಹಿಂದಿನ ಸಮೀಕ್ಷೆ)',
    source: 'National Family Health Survey-4 (MoHFW & IIPS, Govt. of India)',
    sourceKn: 'ರಾಷ್ಟ್ರೀಯ ಕುಟುಂಬ ಆರೋಗ್ಯ ಸಮೀಕ್ಷೆ-4 (ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ)',
    reportingYear: '2015–2016',
    lastUpdated: '2017 Official Final Report',
    isDemo: false,
    totalChildrenLabel: 'NFHS-4 Sampled Households',
    totalChildrenValue: '601,509 Households',
    stunting: 38.4,
    wasting: 21.0,
    underweight: 35.8,
    coverageLabel: 'Anaemia Prevalence (6–59 Months, NFHS-4)',
    coverageValue: '58.6%',
    statesCount: 36,
    methodologyNote:
      'Verified historical national benchmark from NFHS-4 (2015–16), used to track multi-year improvements in stunting (-2.9 pp), wasting (-1.7 pp), and underweight (-3.7 pp) by NFHS-5.',
    methodologyNoteKn:
      'NFHS-4 (2015–16) ರ ಅಧಿಕೃತ ಐತಿಹಾಸಿಕ ಮಾನದಂಡ. NFHS-5 ರವರೆಗಿನ ಕುಂಠಿತ ಬೆಳವಣಿಗೆ (-2.9%) ಮತ್ತು ತೂಕ ಕೊರತೆ (-3.7%) ಸುಧಾರಣೆಯನ್ನು ಅಳೆಯಲು ಬಳಸಲಾಗುತ್ತದೆ.'
  },
  demo_operational: {
    id: 'demo_operational',
    label: 'Anganwadi Operational Sample (DEMO DATA)',
    labelKn: 'ಅಂಗನವಾಡಿ ಕಾರ್ಯಾಚರಣೆ ಮಾದರಿ (DEMO DATA)',
    source: 'DEMO DATA · Structured Sample Modeled on ICDS / POSHAN Tracker Framework',
    sourceKn: 'DEMO DATA · ICDS / ಪೋಷಣ್ ಟ್ರ್ಯಾಕರ್ ಮಾದರಿಯ ರಚನಾತ್ಮಕ ಮಾದರಿ ದತ್ತಾಂಶ',
    reportingYear: 'Sample Cycle (Illustrative)',
    lastUpdated: 'Demo Schema v1 · API Ready',
    isDemo: true,
    totalChildrenLabel: 'Children Covered in Sample Dataset (0–6 Years)',
    totalChildrenValue: '7,42,85,000',
    stunting: 34.2,
    wasting: 18.6,
    underweight: 30.8,
    coverageLabel: 'Supplementary Nutrition (SNP) Coverage (DEMO)',
    coverageValue: '81.4%',
    statesCount: 36,
    methodologyNote:
      'DEMO DATA NOTICE: Live POSHAN Tracker APIs are not publicly open for unauthenticated client queries. Values in this view represent a structured sample dataset ready to swap with verified government API feeds.',
    methodologyNoteKn:
      'DEMO DATA ಸೂಚನೆ: ನೇರ ಸರ್ಕಾರಿ ಪೋಷಣ್ ಟ್ರ್ಯಾಕರ್ API ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ, ಈ ವಿಭಾಗವು ರಚನಾತ್ಮಕ ಮಾದರಿ ದತ್ತಾಂಶವನ್ನು ತೋರಿಸುತ್ತದೆ. ಭವಿಷ್ಯದಲ್ಲಿ ಅಧಿಕೃತ API ಜೋಡಣೆಗೆ ಸಿದ್ಧವಾಗಿದೆ.'
  }
};

export const NATIONAL_HISTORICAL_TREND = [
  { survey: 'NFHS-3 (2005–06)', stunting: 48.0, wasting: 19.8, underweight: 42.5 },
  { survey: 'NFHS-4 (2015–16)', stunting: 38.4, wasting: 21.0, underweight: 35.8 },
  { survey: 'NFHS-5 (2019–21)', stunting: 35.5, wasting: 19.3, underweight: 32.1 }
];

/**
 * All 28 States + 8 Union Territories (36 total)
 * NFHS-5 (2019-21) and NFHS-4 (2015-16) values reflect official MoHFW/IIPS state fact sheets.
 * Note: Ladakh & Dadra/Daman reflect combined/reorganized UT reference indicators where applicable.
 * demoOperational fields are explicitly structured DEMO DATA for Anganwadi operational illustration.
 */
export const STATES_NUTRITION_DATA: StateNutritionRecord[] = [
  {
    code: 'KA',
    name: 'Karnataka',
    nameKn: 'ಕರ್ನಾಟಕ',
    type: 'State',
    region: 'South',
    nfhs5: { stunting: 35.4, wasting: 19.5, underweight: 32.9, severeWasting: 8.4, anaemia6to59m: 65.5 },
    nfhs4: { stunting: 36.2, wasting: 26.1, underweight: 35.2 },
    demoOperational: { anganwadiCentres: 65911, childrenRegistered0to6y: 4120000, snpCoveragePct: 86.2, growthMonitoringPct: 89.4 },
    mapPos: { x: 245, y: 540 }
  },
  {
    code: 'KL',
    name: 'Kerala',
    nameKn: 'ಕೇರಳ',
    type: 'State',
    region: 'South',
    nfhs5: { stunting: 23.4, wasting: 15.8, underweight: 19.7, severeWasting: 5.8, anaemia6to59m: 39.4 },
    nfhs4: { stunting: 19.7, wasting: 15.7, underweight: 16.1 },
    demoOperational: { anganwadiCentres: 33115, childrenRegistered0to6y: 1680000, snpCoveragePct: 91.5, growthMonitoringPct: 93.8 },
    mapPos: { x: 255, y: 635 }
  },
  {
    code: 'TN',
    name: 'Tamil Nadu',
    nameKn: 'ತಮಿಳುನಾಡು',
    type: 'State',
    region: 'South',
    nfhs5: { stunting: 25.0, wasting: 14.6, underweight: 22.0, severeWasting: 5.5, anaemia6to59m: 57.4 },
    nfhs4: { stunting: 27.1, wasting: 19.7, underweight: 23.8 },
    demoOperational: { anganwadiCentres: 54439, childrenRegistered0to6y: 3510000, snpCoveragePct: 90.2, growthMonitoringPct: 92.1 },
    mapPos: { x: 315, y: 615 }
  },
  {
    code: 'AP',
    name: 'Andhra Pradesh',
    nameKn: 'ಆಂಧ್ರ ಪ್ರದೇಶ',
    type: 'State',
    region: 'South',
    nfhs5: { stunting: 31.2, wasting: 16.1, underweight: 29.6, severeWasting: 6.0, anaemia6to59m: 63.2 },
    nfhs4: { stunting: 31.4, wasting: 17.2, underweight: 31.9 },
    demoOperational: { anganwadiCentres: 55607, childrenRegistered0to6y: 3180000, snpCoveragePct: 87.6, growthMonitoringPct: 90.0 },
    mapPos: { x: 330, y: 525 }
  },
  {
    code: 'TS',
    name: 'Telangana',
    nameKn: 'ತೆಲಂಗಾಣ',
    type: 'State',
    region: 'South',
    nfhs5: { stunting: 33.1, wasting: 21.7, underweight: 31.8, severeWasting: 8.5, anaemia6to59m: 70.0 },
    nfhs4: { stunting: 28.0, wasting: 18.1, underweight: 28.4 },
    demoOperational: { anganwadiCentres: 35700, childrenRegistered0to6y: 2240000, snpCoveragePct: 85.4, growthMonitoringPct: 88.2 },
    mapPos: { x: 310, y: 465 }
  },
  {
    code: 'MH',
    name: 'Maharashtra',
    nameKn: 'ಮಹಾರಾಷ್ಟ್ರ',
    type: 'State',
    region: 'West',
    nfhs5: { stunting: 35.2, wasting: 25.6, underweight: 36.1, severeWasting: 10.9, anaemia6to59m: 68.9 },
    nfhs4: { stunting: 34.4, wasting: 25.6, underweight: 36.0 },
    demoOperational: { anganwadiCentres: 110219, childrenRegistered0to6y: 6840000, snpCoveragePct: 84.1, growthMonitoringPct: 86.7 },
    mapPos: { x: 230, y: 440 }
  },
  {
    code: 'GA',
    name: 'Goa',
    nameKn: 'ಗೋವಾ',
    type: 'State',
    region: 'West',
    nfhs5: { stunting: 25.8, wasting: 19.1, underweight: 24.0, severeWasting: 7.5, anaemia6to59m: 53.2 },
    nfhs4: { stunting: 20.1, wasting: 21.9, underweight: 23.8 },
    demoOperational: { anganwadiCentres: 1262, childrenRegistered0to6y: 74000, snpCoveragePct: 88.9, growthMonitoringPct: 91.2 },
    mapPos: { x: 198, y: 515 }
  },
  {
    code: 'GJ',
    name: 'Gujarat',
    nameKn: 'ಗುಜರಾತ್',
    type: 'State',
    region: 'West',
    nfhs5: { stunting: 39.0, wasting: 25.1, underweight: 39.7, severeWasting: 10.6, anaemia6to59m: 79.7 },
    nfhs4: { stunting: 38.5, wasting: 26.4, underweight: 39.3 },
    demoOperational: { anganwadiCentres: 53029, childrenRegistered0to6y: 3890000, snpCoveragePct: 83.2, growthMonitoringPct: 85.9 },
    mapPos: { x: 155, y: 365 }
  },
  {
    code: 'RJ',
    name: 'Rajasthan',
    nameKn: 'ರಾಜಸ್ಥಾನ',
    type: 'State',
    region: 'North',
    nfhs5: { stunting: 31.8, wasting: 16.8, underweight: 27.6, severeWasting: 7.6, anaemia6to59m: 71.5 },
    nfhs4: { stunting: 39.1, wasting: 23.0, underweight: 36.7 },
    demoOperational: { anganwadiCentres: 62010, childrenRegistered0to6y: 4480000, snpCoveragePct: 80.5, growthMonitoringPct: 82.4 },
    mapPos: { x: 185, y: 265 }
  },
  {
    code: 'MP',
    name: 'Madhya Pradesh',
    nameKn: 'ಮಧ್ಯ ಪ್ರದೇಶ',
    type: 'State',
    region: 'Central',
    nfhs5: { stunting: 35.7, wasting: 19.0, underweight: 33.0, severeWasting: 6.5, anaemia6to59m: 72.7 },
    nfhs4: { stunting: 42.0, wasting: 25.8, underweight: 42.8 },
    demoOperational: { anganwadiCentres: 97135, childrenRegistered0to6y: 6290000, snpCoveragePct: 82.8, growthMonitoringPct: 84.5 },
    mapPos: { x: 280, y: 345 }
  },
  {
    code: 'UP',
    name: 'Uttar Pradesh',
    nameKn: 'ಉತ್ತರ ಪ್ರದೇಶ',
    type: 'State',
    region: 'North',
    nfhs5: { stunting: 39.7, wasting: 17.3, underweight: 32.1, severeWasting: 7.3, anaemia6to59m: 66.4 },
    nfhs4: { stunting: 46.3, wasting: 17.9, underweight: 39.5 },
    demoOperational: { anganwadiCentres: 189309, childrenRegistered0to6y: 13850000, snpCoveragePct: 78.4, growthMonitoringPct: 80.1 },
    mapPos: { x: 340, y: 255 }
  },
  {
    code: 'BR',
    name: 'Bihar',
    nameKn: 'ಬಿಹಾರ',
    type: 'State',
    region: 'East',
    nfhs5: { stunting: 42.9, wasting: 22.9, underweight: 41.0, severeWasting: 8.8, anaemia6to59m: 69.4 },
    nfhs4: { stunting: 48.3, wasting: 20.8, underweight: 43.9 },
    demoOperational: { anganwadiCentres: 115009, childrenRegistered0to6y: 8920000, snpCoveragePct: 76.2, growthMonitoringPct: 78.9 },
    mapPos: { x: 435, y: 275 }
  },
  {
    code: 'JH',
    name: 'Jharkhand',
    nameKn: 'ಜಾರ್ಖಂಡ್',
    type: 'State',
    region: 'East',
    nfhs5: { stunting: 39.6, wasting: 22.4, underweight: 39.4, severeWasting: 9.1, anaemia6to59m: 67.5 },
    nfhs4: { stunting: 45.3, wasting: 29.0, underweight: 47.8 },
    demoOperational: { anganwadiCentres: 38432, childrenRegistered0to6y: 2760000, snpCoveragePct: 79.8, growthMonitoringPct: 81.4 },
    mapPos: { x: 425, y: 335 }
  },
  {
    code: 'WB',
    name: 'West Bengal',
    nameKn: 'ಪಶ್ಚಿಮ ಬಂಗಾಳ',
    type: 'State',
    region: 'East',
    nfhs5: { stunting: 33.8, wasting: 20.3, underweight: 32.2, severeWasting: 7.1, anaemia6to59m: 69.0 },
    nfhs4: { stunting: 32.5, wasting: 20.3, underweight: 31.6 },
    demoOperational: { anganwadiCentres: 119481, childrenRegistered0to6y: 5940000, snpCoveragePct: 84.6, growthMonitoringPct: 86.2 },
    mapPos: { x: 480, y: 335 }
  },
  {
    code: 'OD',
    name: 'Odisha',
    nameKn: 'ಒಡಿಶಾ',
    type: 'State',
    region: 'East',
    nfhs5: { stunting: 31.0, wasting: 18.1, underweight: 29.7, severeWasting: 6.1, anaemia6to59m: 64.2 },
    nfhs4: { stunting: 34.1, wasting: 20.4, underweight: 34.4 },
    demoOperational: { anganwadiCentres: 74154, childrenRegistered0to6y: 3490000, snpCoveragePct: 87.4, growthMonitoringPct: 89.0 },
    mapPos: { x: 415, y: 410 }
  },
  {
    code: 'CG',
    name: 'Chhattisgarh',
    nameKn: 'ಛತ್ತೀಸ್‌ಗಢ',
    type: 'State',
    region: 'Central',
    nfhs5: { stunting: 34.6, wasting: 18.9, underweight: 31.3, severeWasting: 7.5, anaemia6to59m: 67.2 },
    nfhs4: { stunting: 37.6, wasting: 23.1, underweight: 37.7 },
    demoOperational: { anganwadiCentres: 52474, childrenRegistered0to6y: 2310000, snpCoveragePct: 83.9, growthMonitoringPct: 85.1 },
    mapPos: { x: 355, y: 390 }
  },
  {
    code: 'PB',
    name: 'Punjab',
    nameKn: 'ಪಂಜಾಬ್',
    type: 'State',
    region: 'North',
    nfhs5: { stunting: 24.5, wasting: 10.6, underweight: 16.9, severeWasting: 3.7, anaemia6to59m: 71.1 },
    nfhs4: { stunting: 25.7, wasting: 15.6, underweight: 21.6 },
    demoOperational: { anganwadiCentres: 27314, childrenRegistered0to6y: 1310000, snpCoveragePct: 81.2, growthMonitoringPct: 84.0 },
    mapPos: { x: 225, y: 150 }
  },
  {
    code: 'HR',
    name: 'Haryana',
    nameKn: 'ಹರಿಯಾಣ',
    type: 'State',
    region: 'North',
    nfhs5: { stunting: 27.5, wasting: 11.5, underweight: 21.5, severeWasting: 4.4, anaemia6to59m: 70.4 },
    nfhs4: { stunting: 34.0, wasting: 21.2, underweight: 29.4 },
    demoOperational: { anganwadiCentres: 25962, childrenRegistered0to6y: 1650000, snpCoveragePct: 82.0, growthMonitoringPct: 84.6 },
    mapPos: { x: 240, y: 195 }
  },
  {
    code: 'DL',
    name: 'Delhi',
    nameKn: 'ದೆಹಲಿ',
    type: 'Union Territory',
    region: 'North',
    nfhs5: { stunting: 30.9, wasting: 11.2, underweight: 21.8, severeWasting: 4.9, anaemia6to59m: 69.2 },
    nfhs4: { stunting: 31.9, wasting: 15.9, underweight: 27.0 },
    demoOperational: { anganwadiCentres: 10897, childrenRegistered0to6y: 780000, snpCoveragePct: 80.1, growthMonitoringPct: 82.9 },
    mapPos: { x: 268, y: 205 }
  },
  {
    code: 'HP',
    name: 'Himachal Pradesh',
    nameKn: 'ಹಿಮಾಚಲ ಪ್ರದೇಶ',
    type: 'State',
    region: 'North',
    nfhs5: { stunting: 30.8, wasting: 17.4, underweight: 25.5, severeWasting: 6.9, anaemia6to59m: 55.4 },
    nfhs4: { stunting: 26.3, wasting: 13.7, underweight: 21.2 },
    demoOperational: { anganwadiCentres: 18925, childrenRegistered0to6y: 410000, snpCoveragePct: 88.0, growthMonitoringPct: 90.4 },
    mapPos: { x: 265, y: 120 }
  },
  {
    code: 'UK',
    name: 'Uttarakhand',
    nameKn: 'ಉತ್ತರಾಖಂಡ',
    type: 'State',
    region: 'North',
    nfhs5: { stunting: 27.0, wasting: 13.2, underweight: 21.0, severeWasting: 4.7, anaemia6to59m: 58.8 },
    nfhs4: { stunting: 33.5, wasting: 19.5, underweight: 26.6 },
    demoOperational: { anganwadiCentres: 20067, childrenRegistered0to6y: 620000, snpCoveragePct: 85.1, growthMonitoringPct: 87.3 },
    mapPos: { x: 300, y: 155 }
  },
  {
    code: 'JK',
    name: 'Jammu & Kashmir',
    nameKn: 'ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರ',
    type: 'Union Territory',
    region: 'North',
    nfhs5: { stunting: 26.9, wasting: 19.0, underweight: 21.0, severeWasting: 9.7, anaemia6to59m: 72.7 },
    nfhs4: { stunting: 27.4, wasting: 12.1, underweight: 16.6 },
    demoOperational: { anganwadiCentres: 28577, childrenRegistered0to6y: 740000, snpCoveragePct: 79.4, growthMonitoringPct: 81.8 },
    mapPos: { x: 225, y: 80 }
  },
  {
    code: 'LA',
    name: 'Ladakh',
    nameKn: 'ಲಡಾಖ್',
    type: 'Union Territory',
    region: 'North',
    nfhs5: { stunting: 30.5, wasting: 17.5, underweight: 20.4, severeWasting: 9.1, anaemia6to59m: 92.5 },
    nfhs4: { stunting: 27.4, wasting: 12.1, underweight: 16.6 },
    demoOperational: { anganwadiCentres: 1140, childrenRegistered0to6y: 18500, snpCoveragePct: 84.0, growthMonitoringPct: 86.0 },
    mapPos: { x: 280, y: 65 }
  },
  {
    code: 'CH',
    name: 'Chandigarh',
    nameKn: 'ಚಂಡೀಗಢ',
    type: 'Union Territory',
    region: 'North',
    nfhs5: { stunting: 25.3, wasting: 8.4, underweight: 20.6, severeWasting: 2.3, anaemia6to59m: 54.6 },
    nfhs4: { stunting: 28.7, wasting: 10.9, underweight: 24.5 },
    demoOperational: { anganwadiCentres: 450, childrenRegistered0to6y: 52000, snpCoveragePct: 86.7, growthMonitoringPct: 89.2 },
    mapPos: { x: 250, y: 150 }
  },
  {
    code: 'AS',
    name: 'Assam',
    nameKn: 'ಅಸ್ಸಾಂ',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 35.3, wasting: 21.7, underweight: 32.8, severeWasting: 9.1, anaemia6to59m: 68.4 },
    nfhs4: { stunting: 36.4, wasting: 17.0, underweight: 29.8 },
    demoOperational: { anganwadiCentres: 62153, childrenRegistered0to6y: 2680000, snpCoveragePct: 80.2, growthMonitoringPct: 82.0 },
    mapPos: { x: 590, y: 245 }
  },
  {
    code: 'SK',
    name: 'Sikkim',
    nameKn: 'ಸಿಕ್ಕಿಂ',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 22.3, wasting: 13.7, underweight: 13.1, severeWasting: 6.6, anaemia6to59m: 56.4 },
    nfhs4: { stunting: 29.6, wasting: 14.2, underweight: 14.2 },
    demoOperational: { anganwadiCentres: 1308, childrenRegistered0to6y: 31000, snpCoveragePct: 91.0, growthMonitoringPct: 93.1 },
    mapPos: { x: 505, y: 225 }
  },
  {
    code: 'AR',
    name: 'Arunachal Pradesh',
    nameKn: 'ಅರುಣಾಚಲ ಪ್ರದೇಶ',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 28.0, wasting: 13.1, underweight: 15.4, severeWasting: 6.5, anaemia6to59m: 56.6 },
    nfhs4: { stunting: 29.4, wasting: 17.3, underweight: 19.5 },
    demoOperational: { anganwadiCentres: 6225, childrenRegistered0to6y: 122000, snpCoveragePct: 79.1, growthMonitoringPct: 80.5 },
    mapPos: { x: 645, y: 195 }
  },
  {
    code: 'ML',
    name: 'Meghalaya',
    nameKn: 'ಮೇಘಾಲಯ',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 46.5, wasting: 12.1, underweight: 26.6, severeWasting: 4.7, anaemia6to59m: 45.1 },
    nfhs4: { stunting: 43.8, wasting: 15.3, underweight: 28.9 },
    demoOperational: { anganwadiCentres: 5896, childrenRegistered0to6y: 340000, snpCoveragePct: 82.4, growthMonitoringPct: 84.1 },
    mapPos: { x: 570, y: 270 }
  },
  {
    code: 'NL',
    name: 'Nagaland',
    nameKn: 'ನಾಗಾಲ್ಯಾಂಡ್',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 32.7, wasting: 19.1, underweight: 26.9, severeWasting: 7.9, anaemia6to59m: 42.7 },
    nfhs4: { stunting: 28.6, wasting: 11.3, underweight: 16.7 },
    demoOperational: { anganwadiCentres: 3980, childrenRegistered0to6y: 175000, snpCoveragePct: 78.5, growthMonitoringPct: 79.9 },
    mapPos: { x: 640, y: 255 }
  },
  {
    code: 'MN',
    name: 'Manipur',
    nameKn: 'ಮಣಿಪುರ',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 23.4, wasting: 9.9, underweight: 13.3, severeWasting: 3.4, anaemia6to59m: 42.8 },
    nfhs4: { stunting: 28.9, wasting: 6.8, underweight: 13.8 },
    demoOperational: { anganwadiCentres: 11510, childrenRegistered0to6y: 245000, snpCoveragePct: 80.7, growthMonitoringPct: 82.3 },
    mapPos: { x: 635, y: 295 }
  },
  {
    code: 'MZ',
    name: 'Mizoram',
    nameKn: 'ಮಿಜೋರಾಂ',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 28.9, wasting: 9.8, underweight: 12.7, severeWasting: 4.9, anaemia6to59m: 46.4 },
    nfhs4: { stunting: 28.0, wasting: 6.1, underweight: 11.9 },
    demoOperational: { anganwadiCentres: 2244, childrenRegistered0to6y: 98000, snpCoveragePct: 86.2, growthMonitoringPct: 88.1 },
    mapPos: { x: 615, y: 335 }
  },
  {
    code: 'TR',
    name: 'Tripura',
    nameKn: 'ತ್ರಿಪುರಾ',
    type: 'State',
    region: 'Northeast',
    nfhs5: { stunting: 32.3, wasting: 18.2, underweight: 25.6, severeWasting: 7.3, anaemia6to59m: 64.3 },
    nfhs4: { stunting: 24.3, wasting: 16.8, underweight: 24.1 },
    demoOperational: { anganwadiCentres: 10145, childrenRegistered0to6y: 290000, snpCoveragePct: 85.4, growthMonitoringPct: 87.2 },
    mapPos: { x: 580, y: 325 }
  },
  {
    code: 'PY',
    name: 'Puducherry',
    nameKn: 'ಪುದುಚೇರಿ',
    type: 'Union Territory',
    region: 'South',
    nfhs5: { stunting: 20.0, wasting: 12.4, underweight: 15.3, severeWasting: 3.7, anaemia6to59m: 64.0 },
    nfhs4: { stunting: 23.7, wasting: 23.6, underweight: 22.0 },
    demoOperational: { anganwadiCentres: 855, childrenRegistered0to6y: 62000, snpCoveragePct: 92.1, growthMonitoringPct: 94.0 },
    mapPos: { x: 345, y: 605 }
  },
  {
    code: 'DN',
    name: 'Dadra & Nagar Haveli and Daman & Diu',
    nameKn: 'ದಾದ್ರಾ ಮತ್ತು ನಗರ್ ಹವೇಲಿ ಮತ್ತು ದಮನ್ ಮತ್ತು ದಿಯು',
    type: 'Union Territory',
    region: 'West',
    nfhs5: { stunting: 39.4, wasting: 21.6, underweight: 38.7, severeWasting: 7.5, anaemia6to59m: 75.8 },
    nfhs4: { stunting: 37.2, wasting: 26.7, underweight: 35.8 },
    demoOperational: { anganwadiCentres: 405, childrenRegistered0to6y: 38000, snpCoveragePct: 84.5, growthMonitoringPct: 86.3 },
    mapPos: { x: 175, y: 415 }
  },
  {
    code: 'AN',
    name: 'Andaman & Nicobar Islands',
    nameKn: 'ಅಂಡಮಾನ್ ಮತ್ತು ನಿಕೋಬಾರ್ ದ್ವೀಪಗಳು',
    type: 'Union Territory',
    region: 'Islands',
    nfhs5: { stunting: 22.5, wasting: 16.0, underweight: 23.7, severeWasting: 6.5, anaemia6to59m: 40.0 },
    nfhs4: { stunting: 23.3, wasting: 18.9, underweight: 21.6 },
    demoOperational: { anganwadiCentres: 720, childrenRegistered0to6y: 22000, snpCoveragePct: 88.4, growthMonitoringPct: 90.2 },
    mapPos: { x: 590, y: 615 }
  },
  {
    code: 'LD',
    name: 'Lakshadweep',
    nameKn: 'ಲಕ್ಷದ್ವೀಪ',
    type: 'Union Territory',
    region: 'Islands',
    nfhs5: { stunting: 32.0, wasting: 17.4, underweight: 25.8, severeWasting: 8.7, anaemia6to59m: 43.1 },
    nfhs4: { stunting: 26.8, wasting: 13.7, underweight: 23.6 },
    demoOperational: { anganwadiCentres: 107, childrenRegistered0to6y: 4800, snpCoveragePct: 91.2, growthMonitoringPct: 92.8 },
    mapPos: { x: 165, y: 635 }
  }
];

/**
 * Karnataka district-level NFHS-5 key indicators + structured Demo SNP coverage
 * Useful for State Details district breakdown
 */
export const KARNATAKA_DISTRICTS_DATA: DistrictSampleRecord[] = [
  { district: 'Bengaluru Urban', districtKn: 'ಬೆಂಗಳೂರು ನಗರ', stunting: 31.3, wasting: 18.0, underweight: 28.4, snpCoverageDemo: 84.2, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Mysuru', districtKn: 'ಮೈಸೂರು', stunting: 28.6, wasting: 16.4, underweight: 26.5, snpCoverageDemo: 88.9, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Dakshina Kannada', districtKn: 'ದಕ್ಷಿಣ ಕನ್ನಡ', stunting: 24.4, wasting: 15.8, underweight: 23.2, snpCoverageDemo: 91.5, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Udupi', districtKn: 'ಉಡುಪಿ', stunting: 23.1, wasting: 15.1, underweight: 21.8, snpCoverageDemo: 92.0, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Belagavi', districtKn: 'ಬೆಳಗಾವಿ', stunting: 38.4, wasting: 19.6, underweight: 34.8, snpCoverageDemo: 85.4, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Kalaburagi', districtKn: 'ಕಲಬುರಗಿ', stunting: 46.2, wasting: 23.8, underweight: 42.1, snpCoverageDemo: 81.0, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Raichur', districtKn: 'ರಾಯಚೂರು', stunting: 45.1, wasting: 22.4, underweight: 41.6, snpCoverageDemo: 80.5, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Yadgir', districtKn: 'ಯಾದಗಿರಿ', stunting: 50.8, wasting: 24.9, underweight: 46.3, snpCoverageDemo: 79.2, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Ballari', districtKn: 'ಬಳ್ಳಾರಿ', stunting: 41.2, wasting: 21.3, underweight: 38.5, snpCoverageDemo: 83.6, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' },
  { district: 'Shivamogga', districtKn: 'ಶಿವಮೊಗ್ಗ', stunting: 29.5, wasting: 17.9, underweight: 27.9, snpCoverageDemo: 88.1, sourceLabel: 'NFHS-5 District Fact Sheet (2019–21)' }
];

export interface HealthyFoodItem {
  id: string;
  name: string;
  nameKn: string;
  category: 'millets' | 'proteins' | 'vegetables' | 'dairy' | 'karnataka';
  categoryLabel: string;
  categoryLabelKn: string;
  keyNutrients: string;
  keyNutrientsKn: string;
  benefits: string;
  benefitsKn: string;
  servingTip: string;
  servingTipKn: string;
  karnatakaNote?: string;
  karnatakaNoteKn?: string;
  imageUrl?: string;
  accentColor: 'green' | 'blue' | 'orange';
}

export const HEALTHY_FOODS_DATA: HealthyFoodItem[] = [
  {
    id: 'ragi',
    name: 'Ragi (Finger Millet)',
    nameKn: 'ರಾಗಿ (Finger Millet)',
    category: 'millets',
    categoryLabel: 'Cereals & Millets',
    categoryLabelKn: 'ಧಾನ್ಯಗಳು ಮತ್ತು ಸಿರಿಧಾನ್ಯಗಳು',
    keyNutrients: 'Calcium, Iron, Dietary Fiber, Amino Acids',
    keyNutrientsKn: 'ಕ್ಯಾಲ್ಸಿಯಂ, ಕಬ್ಬಿಣಾಂಶ, ನಾರು, ಅಮೈನೋ ಆಮ್ಲಗಳು',
    benefits: 'Supports strong bone growth in toddlers and helps prevent childhood iron-deficiency anaemia at very low cost.',
    benefitsKn: 'ಮಕ್ಕಳ ಮೂಳೆಗಳ ಬಲವರ್ಧನೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಮತ್ತು ಕಡಿಮೆ ವೆಚ್ಚದಲ್ಲಿ ರಕ್ತಹೀನತೆ ತಡೆಯಲು ನೆರವಾಗುತ್ತದೆ.',
    servingTip: 'Prepare smooth ragi malt (Ragi Hittu) for 6–12m infants or soft ragi mudde / ragi dosa for 1–6y children.',
    servingTipKn: '6–12 ತಿಂಗಳ ಮಕ್ಕಳಿಗೆ ಮೃದುವಾದ ರಾಗಿ ಗಂಜಿ (ರಾಗಿ ಹಿಟ್ಟು) ಮತ್ತು 1–6 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ರಾಗಿ ಮುದ್ದೆ ಅಥವಾ ರಾಗಿ ದೋಸೆ ನೀಡಿ.',
    karnatakaNote: 'Staple Karnataka Anganwadi & home superfood (Ragi Laddu, Ragi Sari, Ragi Mudde).',
    karnatakaNoteKn: 'ಕರ್ನಾಟಕದ ಅಂಗನವಾಡಿ ಮತ್ತು ಮನೆಗಳ ಪ್ರಮುಖ ಪೌಷ್ಟಿಕ ಆಹಾರ (ರಾಗಿ ಲಡ್ಡು, ರಾಗಿ ಸರಿ, ರಾಗಿ ಮುದ್ದೆ).',
    imageUrl: '/src/assets/images/food_ragi_millets_1796140573744.jpg',
    accentColor: 'orange'
  },
  {
    id: 'rice',
    name: 'Rice & Parboiled Rice',
    nameKn: 'ಅಕ್ಕಿ ಮತ್ತು ಕುಚ್ಚಲಕ್ಕಿ',
    category: 'millets',
    categoryLabel: 'Cereals & Millets',
    categoryLabelKn: 'ಧಾನ್ಯಗಳು ಮತ್ತು ಸಿರಿಧಾನ್ಯಗಳು',
    keyNutrients: 'Carbohydrates (Energy), B-Vitamins (Parboiled)',
    keyNutrientsKn: 'ಕಾರ್ಬೋಹೈಡ್ರೇಟ್‌ಗಳು (ಶಕ್ತಿ), ಬಿ-ವಿಟಮಿನ್‌ಗಳು',
    benefits: 'Provides quick, easily digestible energy for active growing children and pairs naturally with dal for complete protein.',
    benefitsKn: 'ಬೆಳೆಯುವ ಮಕ್ಕಳಿಗೆ ಸುಲಭವಾಗಿ ಜೀರ್ಣವಾಗುವ ಶಕ್ತಿಯನ್ನು ನೀಡುತ್ತದೆ ಮತ್ತು ಬೇಳೆಯೊಂದಿಗೆ ಸೇರಿಸಿದಾಗ ಪೂರ್ಣ ಪ್ರೋಟೀನ್ ದೊರೆಯುತ್ತದೆ.',
    servingTip: 'Cook well-mashed rice with yellow moong dal and a drop of ghee/oil for energy density.',
    servingTipKn: 'ಚೆನ್ನಾಗಿ ಬೆಂದ ಅನ್ನವನ್ನು ಹೆಸರು ಬೇಳೆ ಮತ್ತು ಸ್ವಲ್ಪ ತುಪ್ಪ ಅಥವಾ ಎಣ್ಣೆಯೊಂದಿಗೆ ಮಿಶ್ರಣ ಮಾಡಿ ನೀಡಿ.',
    accentColor: 'blue'
  },
  {
    id: 'dal',
    name: 'Dal (Moong, Toor, Masoor)',
    nameKn: 'ಬೇಳೆಕಾಳುಗಳು (ಹೆಸರು, ತೊಗರಿ, ಮಸೂರ್)',
    category: 'proteins',
    categoryLabel: 'Proteins & Pulses',
    categoryLabelKn: 'ಪ್ರೋಟೀನ್ ಮತ್ತು ದ್ವಿದಳ ಧಾನ್ಯಗಳು',
    keyNutrients: 'Plant Protein, Folate, Zinc, Iron',
    keyNutrientsKn: 'ಸಸ್ಯಜನ್ಯ ಪ್ರೋಟೀನ್, ಫೋಲೇಟ್, ಜಿಂಕ್, ಕಬ್ಬಿಣಾಂಶ',
    benefits: 'Builds muscles, tissues, and immunity; vital for reversing underweight and stunting trends in young children.',
    benefitsKn: 'ಸ್ನಾಯು, ಅಂಗಾಂಶ ಮತ್ತು ರೋಗನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ಬೆಳೆಸುತ್ತದೆ; ಮಕ್ಕಳ ತೂಕ ಮತ್ತು ಎತ್ತರದ ಬೆಳವಣಿಗೆಗೆ ಅತ್ಯಗತ್ಯ.',
    servingTip: 'Pressure-cook soft yellow moong dal without spicy tadka for infants; serve thick dal-rice khichdi for toddlers.',
    servingTipKn: 'ಶಿಶುಗಳಿಗೆ ಖಾರವಿಲ್ಲದ ಮೃದುವಾದ ಹೆಸರು ಬೇಳೆ ಮತ್ತು ಮಕ್ಕಳಿಗೆ ದಪ್ಪ ಬೇಳೆ-ಅನ್ನದ ಕಿಚಡಿ ನೀಡಿ.',
    accentColor: 'orange'
  },
  {
    id: 'greens',
    name: 'Green Leafy Vegetables',
    nameKn: 'ಹಸಿರು ಸೊಪ್ಪು ತರಕಾರಿಗಳು',
    category: 'vegetables',
    categoryLabel: 'Vegetables & Fruits',
    categoryLabelKn: 'ತರಕಾರಿಗಳು ಮತ್ತು ಹಣ್ಣುಗಳು',
    keyNutrients: 'Iron, Vitamin A, Folate, Vitamin C',
    keyNutrientsKn: 'ಕಬ್ಬಿಣಾಂಶ, ವಿಟಮಿನ್ ಎ, ಫೋಲೇಟ್, ವಿಟಮಿನ್ ಸಿ',
    benefits: 'Protects vision, boosts blood haemoglobin levels, and strengthens natural resistance against common infections.',
    benefitsKn: 'ಕಣ್ಣಿನ ದೃಷ್ಟಿಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ, ರಕ್ತದ ಹಿಮೋಗ್ಲೋಬಿನ್ ಹೆಚ್ಚಿಸುತ್ತದೆ ಮತ್ತು ಸೋಂಕುಗಳ ವಿರುದ್ಧ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ.',
    servingTip: 'Finely chop palak (spinach), methi, or drumstick leaves (nugge soppu) and cook directly inside dal or khichdi.',
    servingTipKn: 'ಪಾಲಕ್, ಮೆಂತ್ಯ ಅಥವಾ ನುಗ್ಗೆ ಸೊಪ್ಪನ್ನು ಸಣ್ಣದಾಗಿ ಹೆಚ್ಚಿ ಬೇಳೆ ಅಥವಾ ಕಿಚಡಿಯಲ್ಲಿ ಬೇಯಿಸಿ ನೀಡಿ.',
    karnatakaNote: 'Nugge Soppu (Moringa/Drumstick leaves) & Harive Soppu are widely available across Karnataka kitchens.',
    karnatakaNoteKn: 'ನುಗ್ಗೆ ಸೊಪ್ಪು ಮತ್ತು ಹರಿವೆ ಸೊಪ್ಪು ಕರ್ನಾಟಕದಾದ್ಯಂತ ಸುಲಭವಾಗಿ ಲಭ್ಯವಿದ್ದು ಅತ್ಯಂತ ಪೌಷ್ಟಿಕವಾಗಿದೆ.',
    accentColor: 'green'
  },
  {
    id: 'fruits',
    name: 'Seasonal Fruits',
    nameKn: 'ಋತುಮಾನದ ಹಣ್ಣುಗಳು',
    category: 'vegetables',
    categoryLabel: 'Vegetables & Fruits',
    categoryLabelKn: 'ತರಕಾರಿಗಳು ಮತ್ತು ಹಣ್ಣುಗಳು',
    keyNutrients: 'Vitamin C, Vitamin A (Beta-Carotene), Potassium',
    keyNutrientsKn: 'ವಿಟಮಿನ್ ಸಿ, ವಿಟಮಿನ್ ಎ, ಪೊಟ್ಯಾಸಿಯಮ್',
    benefits: 'Vitamin C improves iron absorption from plant meals; papaya and mango protect eye health and digestion.',
    benefitsKn: 'ವಿಟಮಿನ್ ಸಿ ಆಹಾರದಿಂದ ಕಬ್ಬಿಣಾಂಶ ಹೀರಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ; ಪಪ್ಪಾಯಿ ಮತ್ತು ಮಾವು ಕಣ್ಣು ಹಾಗೂ ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಉತ್ತಮ.',
    servingTip: 'Give mashed ripe banana or papaya to 6–12m babies; fresh guava, amla, or banana slices to 1–6y children.',
    servingTipKn: '6–12 ತಿಂಗಳ ಮಕ್ಕಳಿಗೆ ಹಿಸುಕಿದ ಬಾಳೆಹಣ್ಣು ಅಥವಾ ಪಪ್ಪಾಯಿ; 1–6 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಸೀಬೆ, ನೆಲ್ಲಿಕಾಯಿ ಅಥವಾ ಬಾಳೆಹಣ್ಣು ನೀಡಿ.',
    accentColor: 'green'
  },
  {
    id: 'milk_curd',
    name: 'Milk & Fresh Curd',
    nameKn: 'ಹಾಲು ಮತ್ತು ತಾಜಾ ಮೊಸರು',
    category: 'dairy',
    categoryLabel: 'Dairy & Fats',
    categoryLabelKn: 'ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು',
    keyNutrients: 'Calcium, Vitamin B12, Riboflavin, Probiotics',
    keyNutrientsKn: 'ಕ್ಯಾಲ್ಸಿಯಂ, ವಿಟಮಿನ್ ಬಿ12, ಪ್ರೋಬಯಾಟಿಕ್‌ಗಳು',
    benefits: 'Curd promotes healthy gut bacteria and easy digestion, while milk supports bone density and weight gain.',
    benefitsKn: 'ಮೊಸರು ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ಕರುಳಿನ ಆರೋಗ್ಯವನ್ನು ಸುಧಾರಿಸುತ್ತದೆ; ಹಾಲು ಮೂಳೆಗಳ ಬಲ ಮತ್ತು ತೂಕ ಹೆಚ್ಚಳಕ್ಕೆ ನೆರವಾಗುತ್ತದೆ.',
    servingTip: 'Avoid animal milk as main drink before 12 months (breastfeed instead). After 1 year, offer boiled milk & fresh curd.',
    servingTipKn: '12 ತಿಂಗಳ ಮೊದಲು ಹಾಲನ್ನು ಮುಖ್ಯ ಪಾನೀಯವಾಗಿ ನೀಡಬೇಡಿ (ತಾಯಿ ಹಾಲು ಶ್ರೇಷ್ಠ). 1 ವರ್ಷದ ನಂತರ ಕುದಿಸಿದ ಹಾಲು ಮತ್ತು ಮೊಸರು ನೀಡಿ.',
    accentColor: 'blue'
  },
  {
    id: 'eggs',
    name: 'Eggs (Where Culturally Appropriate)',
    nameKn: 'ಮೊಟ್ಟೆ (ಕುಟುಂಬದ ಆಹಾರ ಪದ್ಧತಿಗೆ ಅನುಗುಣವಾಗಿ)',
    category: 'proteins',
    categoryLabel: 'Proteins & Pulses',
    categoryLabelKn: 'ಪ್ರೋಟೀನ್ ಮತ್ತು ದ್ವಿದಳ ಧಾನ್ಯಗಳು',
    keyNutrients: 'Complete Protein, Choline (Brain), Vitamin D, B12',
    keyNutrientsKn: 'ಪೂರ್ಣ ಪ್ರೋಟೀನ್, ಕೋಲಿನ್ (ಮೆದುಳಿನ ಬೆಳವಣಿಗೆ), ವಿಟಮಿನ್ ಡಿ',
    benefits: 'One of the highest-quality, affordable protein sources supporting brain development and linear height growth.',
    benefitsKn: 'ಮೆದುಳಿನ ಬೆಳವಣಿಗೆ ಮತ್ತು ಮಕ್ಕಳ ಎತ್ತರದ ಬೆಳವಣಿಗೆಗೆ ಸಹಕರಿಸುವ ಅತ್ಯುತ್ತಮ ಮತ್ತು ಕೈಗೆಟುಕುವ ಪ್ರೋಟೀನ್ ಮೂಲ.',
    servingTip: 'Always serve thoroughly boiled or scrambled. For vegetarian households, substitute with extra dal, soya, paneer, or milk.',
    servingTipKn: 'ಯಾವಾಗಲೂ ಚೆನ್ನಾಗಿ ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ ನೀಡಿ. ಸಸ್ಯಾಹಾರಿ ಕುಟುಂಬಗಳು ಹೆಚ್ಚುವರಿ ಬೇಳೆ, ಸೋಯಾ, ಪನೀರ್ ಅಥವಾ ಹಾಲು ಬಳಸಬಹುದು.',
    karnatakaNote: 'Provided in Karnataka Anganwadi & Ksheera Bhagya / nutrition support programmes as per state norms.',
    karnatakaNoteKn: 'ಕರ್ನಾಟಕದ ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳಲ್ಲಿ ರಾಜ್ಯ ಸರ್ಕಾರದ ನಿಯಮಗಳ ಪ್ರಕಾರ ಪೂರಕ ಪೌಷ್ಟಿಕಾಂಶವಾಗಿ ನೀಡಲಾಗುತ್ತದೆ.',
    accentColor: 'orange'
  },
  {
    id: 'pulses_nuts',
    name: 'Pulses & Nuts (Age-Safe Forms)',
    nameKn: 'ಕಾಳುಗಳು ಮತ್ತು ಬೀಜಗಳು (ವಯಸ್ಸಿಗೆ ತಕ್ಕ ರೂಪದಲ್ಲಿ)',
    category: 'proteins',
    categoryLabel: 'Proteins & Pulses',
    categoryLabelKn: 'ಪ್ರೋಟೀನ್ ಮತ್ತು ದ್ವಿದಳ ಧಾನ್ಯಗಳು',
    keyNutrients: 'Healthy Fats, Protein, Vitamin E, Magnesium',
    keyNutrientsKn: 'ಆರೋಗ್ಯಕರ ಕೊಬ್ಬು, ಪ್ರೋಟೀನ್, ವಿಟಮಿನ್ ಇ, ಮೆಗ್ನೀಸಿಯಮ್',
    benefits: 'Dense calories and healthy fats help underweight children catch up safely on growth without bulky portions.',
    benefitsKn: 'ಕಡಿಮೆ ಪ್ರಮಾಣದ ಆಹಾರದಲ್ಲೇ ಹೆಚ್ಚಿನ ಶಕ್ತಿ ಮತ್ತು ಆರೋಗ್ಯಕರ ಕೊಬ್ಬನ್ನು ನೀಡಿ ತೂಕ ಕಡಿಮೆ ಇರುವ ಮಕ್ಕಳ ಬೆಳವಣಿಗೆಗೆ ನೆರವಾಗುತ್ತದೆ.',
    servingTip: 'SAFETY: Never give whole peanuts/nuts to children under 4 (choking risk). Always grind roasted groundnuts/almonds into fine powder or paste.',
    servingTipKn: 'ಸುರಕ್ಷತಾ ಸೂಚನೆ: 4 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಇಡೀ ಕಡಲೆಕಾಯಿ/ಬಾದಾಮಿ ನೀಡಬೇಡಿ (ಗಂಟಲಲ್ಲಿ ಸಿಕ್ಕಿಕೊಳ್ಳುವ ಅಪಾಯ). ಪುಡಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ ನೀಡಿ.',
    accentColor: 'orange'
  },
  {
    id: 'karnataka_specials',
    name: 'Karnataka Anganwadi & Local Combos',
    nameKn: 'ಕರ್ನಾಟಕದ ಸ್ಥಳೀಯ ಪೌಷ್ಟಿಕ ಆಹಾರ ಸಂಯೋಜನೆಗಳು',
    category: 'karnataka',
    categoryLabel: 'Karnataka Local Specials',
    categoryLabelKn: 'ಕರ್ನಾಟಕದ ವಿಶೇಷ ಆಹಾರಗಳು',
    keyNutrients: 'Balanced Calcium, Protein, Iron & Micronutrients',
    keyNutrientsKn: 'ಸಮತೋಲಿತ ಕ್ಯಾಲ್ಸಿಯಂ, ಪ್ರೋಟೀನ್, ಕಬ್ಬಿಣಾಂಶ ಮತ್ತು ಖನಿಜಗಳು',
    benefits: 'Uses affordable regional crops like Ragi, Jowar, Green Gram, Drumstick Leaves, and Groundnuts suited to local taste.',
    benefitsKn: 'ರಾಗಿ, ಜೋಳ, ಹೆಸರುಕಾಳು, ನುಗ್ಗೆ ಸೊಪ್ಪು ಮತ್ತು ಕಡಲೆಕಾಯಿಯಂತಹ ಸ್ಥಳೀಯ ಬೆಳೆಗಳಿಂದ ತಯಾರಿಸಿದ ಕಡಿಮೆ ವೆಚ್ಚದ ಪೌಷ್ಟಿಕ ಆಹಾರ.',
    servingTip: 'Try Hesaru Bele Kosambari (softened sprouts for 3–6y), Ragi-Groundnut-Jaggery Laddu, Jolada Rotti with Dal, and Nugge Soppu Sambar.',
    servingTipKn: '3–6 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಹೆಸರುಬೇಳೆ ಕೋಸಂಬರಿ, ರಾಗಿ-ಕಡಲೆಕಾಯಿ-ಬೆಲ್ಲದ ಉಂಡೆ, ಜೋಳದ ರೊಟ್ಟಿ-ಬೇಳೆ ಮತ್ತು ನುಗ್ಗೆ ಸೊಪ್ಪಿನ ಸಾಂಬಾರ್ ನೀಡಿ.',
    karnatakaNote: 'Aligned with Karnataka ICDS hot-cooked meal & Take-Home Ration (THR) nutrition awareness practices.',
    karnatakaNoteKn: 'ಕರ್ನಾಟಕ ICDS ಬಿಸಿ ಆಹಾರ ಮತ್ತು ಮನೆಗೆ ಒಯ್ಯುವ ಪೌಷ್ಟಿಕ ಆಹಾರ (THR) ಜಾಗೃತಿ ಕ್ರಮಗಳಿಗೆ ಪೂರಕವಾಗಿದೆ.',
    imageUrl: '/src/assets/images/karnataka_local_nutrition_1796140575349.jpg',
    accentColor: 'green'
  }
];

export interface DietChartAgeGroup {
  id: '0-6m' | '6-12m' | '1-3y' | '3-6y';
  ageLabel: string;
  ageLabelKn: string;
  focusTitle: string;
  focusTitleKn: string;
  frequency: string;
  frequencyKn: string;
  portionGuide: string;
  portionGuideKn: string;
  meals: {
    time: string;
    timeKn: string;
    item: string;
    itemKn: string;
    nutrientNote: string;
    nutrientNoteKn: string;
  }[];
  dosAndDonts: {
    good: string[];
    goodKn: string[];
    caution: string[];
    cautionKn: string[];
  };
}

export const DIET_CHARTS_DATA: DietChartAgeGroup[] = [
  {
    id: '0-6m',
    ageLabel: '0–6 Months',
    ageLabelKn: '0–6 ತಿಂಗಳು',
    focusTitle: 'Exclusive Breastfeeding Only (First 180 Days)',
    focusTitleKn: 'ಸಂಪೂರ್ಣ ತಾಯಿ ಹಾಲು ಮಾತ್ರ (ಮೊದಲ 180 ದಿನಗಳು)',
    frequency: '8–12 feeds in 24 hours (on demand, day and night)',
    frequencyKn: 'ದಿನದ 24 ಗಂಟೆಯಲ್ಲಿ 8–12 ಬಾರಿ (ಮಗು ಕೇಳಿದಾಗಲೆಲ್ಲಾ, ಹಗಲು ಮತ್ತು ರಾತ್ರಿ)',
    portionGuide: 'Breast milk provides 100% of water and nutrients needed.',
    portionGuideKn: 'ತಾಯಿ ಹಾಲೇ ಮಗುವಿಗೆ ಬೇಕಾದ 100% ನೀರು ಮತ್ತು ಎಲ್ಲಾ ಪೋಷಕಾಂಶಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.',
    meals: [
      {
        time: 'Immediately After Birth (Within 1 Hour)',
        timeKn: 'ಹುಟ್ಟಿದ ತಕ್ಷಣ (1 ಗಂಟೆಯೊಳಗೆ)',
        item: 'Colostrum (First yellow thick breast milk)',
        itemKn: 'ಗಿಣ್ಣು ಹಾಲು (ಮೊದಲ ಹಳದಿ ದಪ್ಪ ತಾಯಿ ಹಾಲು)',
        nutrientNote: 'Natural first immunization rich in antibodies and Vitamin A.',
        nutrientNoteKn: 'ಪ್ರತಿಕಾಯಗಳು ಮತ್ತು ವಿಟಮಿನ್ ಎ ಯಿಂದ ಸಮೃದ್ಧವಾದ ಮೊದಲ ನೈಸರ್ಗಿಕ ರಕ್ಷಣೆ.'
      },
      {
        time: 'Day & Night Feeds (0–6 Months)',
        timeKn: 'ಹಗಲು ಮತ್ತು ರಾತ್ರಿ (0–6 ತಿಂಗಳು)',
        item: 'Exclusive mother’s breast milk on demand',
        itemKn: 'ಮಗು ಬಯಸಿದಾಗಲೆಲ್ಲಾ ತಾಯಿ ಹಾಲು ಮಾತ್ರ',
        nutrientNote: 'Supports rapid brain growth, hydration, and infection protection.',
        nutrientNoteKn: 'ವೇಗದ ಮೆದುಳಿನ ಬೆಳವಣಿಗೆ, ದೇಹದ ನೀರಿನಂಶ ಮತ್ತು ಸೋಂಕು ರಕ್ಷಣೆಗೆ ಸಹಕಾರಿ.'
      },
      {
        time: 'Maternal Care Focus',
        timeKn: 'ತಾಯಿಯ ಪೌಷ್ಟಿಕಾಂಶ ಕಾಳಜಿ',
        item: 'Balanced maternal meals + Iron/Calcium supplements as advised',
        itemKn: 'ತಾಯಿಗೆ ಸಮತೋಲಿತ ಆಹಾರ + ವೈದ್ಯರ ಸಲಹೆಯಂತೆ ಕಬ್ಬಿಣಾಂಶ/ಕ್ಯಾಲ್ಸಿಯಂ',
        nutrientNote: 'Well-nourished mothers recover faster and sustain healthy milk supply.',
        nutrientNoteKn: 'ತಾಯಿಯ ಉತ್ತಮ ಪೋಷಣೆ ಆರೋಗ್ಯಕರ ಹಾಲಿನ ಉತ್ಪಾದನೆಗೆ ನೆರವಾಗುತ್ತದೆ.'
      }
    ],
    dosAndDonts: {
      good: [
        'Start breastfeeding within 1 hour of birth.',
        'Empty one breast fully before offering the other.',
        'Track monthly weight at your nearest Anganwadi centre.'
      ],
      goodKn: [
        'ಹುಟ್ಟಿದ 1 ಗಂಟೆಯೊಳಗೆ ತಾಯಿ ಹಾಲು ಕುಡಿಸಲು ಪ್ರಾರಂಭಿಸಿ.',
        'ಮೊದಲ ಕಡೆಯ ಹಾಲು ಪೂರ್ಣಗೊಂಡ ನಂತರ ಮತ್ತೊಂದು ಕಡೆ ನೀಡಿ.',
        'ಪ್ರತಿ ತಿಂಗಳು ಹತ್ತಿರದ ಅಂಗನವಾಡಿ ಕೇಂದ್ರದಲ್ಲಿ ತೂಕ ಪರೀಕ್ಷಿಸಿ.'
      ],
      caution: [
        'Do NOT give water, honey, ghutti, sugar water, or animal milk before 6 months.',
        'Avoid feeding bottles which easily cause diarrhoea.'
      ],
      cautionKn: [
        '6 ತಿಂಗಳ ಮೊದಲು ನೀರು, ಜೇನುತುಪ್ಪ, ಸಕ್ಕರೆ ನೀರು ಅಥವಾ ಹಸುವಿನ ಹಾಲು ನೀಡಬೇಡಿ.',
        'ಸೋಂಕು ತರುವ ಫೀಡಿಂಗ್ ಬಾಟಲಿಗಳನ್ನು ಬಳಸಬೇಡಿ.'
      ]
    }
  },
  {
    id: '6-12m',
    ageLabel: '6–12 Months',
    ageLabelKn: '6–12 ತಿಂಗಳು',
    focusTitle: 'Continued Breastfeeding + Soft Mashed Complementary Foods',
    focusTitleKn: 'ತಾಯಿ ಹಾಲು ಮುಂದುವರಿಕೆ + ಮೃದುವಾಗಿ ಹಿಸುಕಿದ ಪೂರಕ ಆಹಾರ',
    frequency: '2–3 soft meals/day (6–8m), increasing to 3–4 meals + 1 snack (9–11m) alongside breast milk',
    frequencyKn: '2–3 ಬಾರಿ ಮೃದು ಆಹಾರ (6–8 ತಿಂ.), 9–11 ತಿಂಗಳಿಗೆ 3–4 ಬಾರಿ + 1 ಲಘು ಆಹಾರ (ತಾಯಿ ಹಾಲಿನೊಂದಿಗೆ)',
    portionGuide: 'Start with 2–3 tablespoons and gradually build up to half a standard katori (125 ml) per meal.',
    portionGuideKn: '2–3 ಚಮಚದಿಂದ ಪ್ರಾರಂಭಿಸಿ ಕ್ರಮೇಣ ಅರ್ಧ ಬಟ್ಟಲಿನಷ್ಟು (125 ml) ಆಹಾರ ನೀಡಿ.',
    meals: [
      {
        time: 'Morning',
        timeKn: 'ಬೆಳಗ್ಗೆ',
        item: 'Smooth Ragi Sari (malted ragi porridge) with a drop of ghee + mashed ripe banana',
        itemKn: 'ಸ್ವಲ್ಪ ತುಪ್ಪದೊಂದಿಗೆ ಮೃದುವಾದ ರಾಗಿ ಸರಿ (ಗಂಜಿ) + ಹಿಸುಕಿದ ಬಾಳೆಹಣ್ಣು',
        nutrientNote: 'Calcium, iron, and concentrated energy for crawling & sitting milestones.',
        nutrientNoteKn: 'ಕ್ಯಾಲ್ಸಿಯಂ, ಕಬ್ಬಿಣಾಂಶ ಮತ್ತು ಬೆಳವಣಿಗೆಗೆ ಅಗತ್ಯವಾದ ಶಕ್ತಿ.'
      },
      {
        time: 'Mid-Day Lunch',
        timeKn: 'ಮಧ್ಯಾಹ್ನದ ಊಟ',
        item: 'Well-mashed Rice + Moong Dal Khichdi with finely cooked spinach/carrot',
        itemKn: 'ಚೆನ್ನಾಗಿ ಹಿಸುಕಿದ ಅನ್ನ + ಹೆಸರು ಬೇಳೆ ಕಿಚಡಿ (ಬೇಯಿಸಿದ ಪಾಲಕ್/ಕ್ಯಾರೆಟ್ ಸಹಿತ)',
        nutrientNote: 'Soft complete protein + Vitamin A without excess salt or chili.',
        nutrientNoteKn: 'ಹೆಚ್ಚು ಉಪ್ಪು ಅಥವಾ ಖಾರವಿಲ್ಲದ ಮೃದುವಾದ ಪ್ರೋಟೀನ್ ಮತ್ತು ವಿಟಮಿನ್ ಎ.'
      },
      {
        time: 'Afternoon Snack',
        timeKn: 'ಸಂಜೆಯ ಲಘು ಆಹಾರ',
        item: 'Mashed ripe papaya or stewed apple / soft idli soaked in mild dal water',
        itemKn: 'ಹಿಸುಕಿದ ಪಪ್ಪಾಯಿ ಅಥವಾ ಸೌಮ್ಯ ಬೇಳೆ ತಿಳಿಸಾರಿನಲ್ಲಿ ನೆನೆಸಿದ ಮೃದು ಇಡ್ಲಿ',
        nutrientNote: 'Vitamin C aids iron absorption and keeps digestion gentle.',
        nutrientNoteKn: 'ವಿಟಮಿನ್ ಸಿ ಕಬ್ಬಿಣಾಂಶ ಹೀರಿಕೊಳ್ಳಲು ಮತ್ತು ಸುಲಭ ಜೀರ್ಣಕ್ಕೆ ನೆರವಾಗುತ್ತದೆ.'
      },
      {
        time: 'Evening / Dinner',
        timeKn: 'ರಾತ್ರಿ ಊಟ',
        item: 'Soft Suji/Ragi-milk porridge (using boiled milk only in cooking) or mashed dal-rice',
        itemKn: 'ಬೇಯಿಸಿದ ಮೃದು ರವೆ/ರಾಗಿ ಗಂಜಿ ಅಥವಾ ಹಿಸುಕಿದ ಬೇಳೆ-ಅನ್ನ',
        nutrientNote: 'Warm, thick consistency (should stay on spoon, not watery soup).',
        nutrientNoteKn: 'ನೀರಿನಂತಿರದೆ ಚಮಚದಲ್ಲಿ ನಿಲ್ಲುವಷ್ಟು ದಪ್ಪಗಿರುವ ಪೌಷ್ಟಿಕ ಆಹಾರ.'
      }
    ],
    dosAndDonts: {
      good: [
        'Feed thick mashed food—watery dal soup fills stomach without enough calories.',
        'Wash hands with soap before preparing and feeding baby food.',
        'Offer small sips of boiled & cooled clean water after 6 months.'
      ],
      goodKn: [
        'ತೆಳುವಾದ ನೀರಿನ ಬದಲು ದಪ್ಪಗೆ ಹಿಸುಕಿದ ಆಹಾರ ನೀಡಿ.',
        'ಆಹಾರ ತಯಾರಿಸುವ ಮತ್ತು ತಿನ್ನಿಸುವ ಮೊದಲು ಕೈಗಳನ್ನು ಸೋಪಿನಿಂದ ತೊಳೆಯಿರಿ.',
        '6 ತಿಂಗಳ ನಂತರ ಕುದಿಸಿ ಆರಿಸಿದ ಶುದ್ಧ ನೀರನ್ನು ಸ್ವಲ್ಪ ಸ್ವಲ್ಪ ಕುಡಿಸಿ.'
      ],
      caution: [
        'Avoid adding extra salt, refined sugar, biscuits, or spicy masala under 1 year.',
        'Never give whole nuts, grapes, or hard raw carrots (choking risk).'
      ],
      cautionKn: [
        '1 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಹೆಚ್ಚುವರಿ ಉಪ್ಪು, ಸಕ್ಕರೆ, ಬಿಸ್ಕೆಟ್ ಅಥವಾ ಖಾರ ನೀಡಬೇಡಿ.',
        'ಇಡೀ ಬೀಜಗಳು ಅಥವಾ ಗಟ್ಟಿ ತುಂಡುಗಳನ್ನು ನೀಡಬೇಡಿ (ಗಂಟಲಲ್ಲಿ ಸಿಕ್ಕಿಕೊಳ್ಳಬಹುದು).'
      ]
    }
  },
  {
    id: '1-3y',
    ageLabel: '1–3 Years',
    ageLabelKn: '1–3 ವರ್ಷಗಳು',
    focusTitle: 'Family Pot Meals + Nutrient-Dense Snacks',
    focusTitleKn: 'ಕುಟುಂಬದ ಪೌಷ್ಟಿಕ ಆಹಾರ + ಮಧ್ಯಂತರ ಲಘು ತಿಂಡಿಗಳು',
    frequency: '3 main meals + 2 healthy snacks daily (plus continued breastfeeding up to 2 years)',
    frequencyKn: 'ದಿನಕ್ಕೆ 3 ಮುಖ್ಯ ಊಟಗಳು + 2 ಪೌಷ್ಟಿಕ ಲಘು ತಿಂಡಿಗಳು (2 ವರ್ಷದವರೆಗೆ ತಾಯಿ ಹಾಲು ಮುಂದುವರಿಕೆ)',
    portionGuide: 'About ¾ to 1 full katori (150–200 ml) per meal; toddlers have small stomachs and need frequent bites.',
    portionGuideKn: 'ಪ್ರತಿ ಊಟಕ್ಕೆ ಸುಮಾರು ¾ ರಿಂದ 1 ಬಟ್ಟಲು (150–200 ml); ಮಕ್ಕಳ ಹೊಟ್ಟೆ ಚಿಕ್ಕದಿರುವುದರಿಂದ ಆಗಾಗ್ಗೆ ಆಹಾರ ನೀಡಿ.',
    meals: [
      {
        time: 'Breakfast (8:00 AM)',
        timeKn: 'ಬೆಳಗಿನ ತಿಂಡಿ (8:00 AM)',
        item: '2 soft Idlis with mild sambar OR Ragi Dosa + 1 glass warm milk (or boiled egg if eaten)',
        itemKn: 'ಸೌಮ್ಯ ಸಾಂಬಾರ್ ಜೊತೆ 2 ಮೃದು ಇಡ್ಲಿ ಅಥವಾ ರಾಗಿ ದೋಸೆ + 1 ಲೋಟ ಬಿಸಿ ಹಾಲು (ಅಥವಾ ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ)',
        nutrientNote: 'Fermented batter boosts B-vitamins and mineral bioavailability.',
        nutrientNoteKn: 'ಹುದುಗಿಸಿದ ಹಿಟ್ಟು ಬಿ-ವಿಟಮಿನ್ ಮತ್ತು ಖನಿಜಾಂಶಗಳ ಹೀರಿಕೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.'
      },
      {
        time: 'Mid-Morning Snack (10:30 AM)',
        timeKn: 'ಬೆಳಗಿನ ಲಘು ಆಹಾರ (10:30 AM)',
        item: '1 small banana or guava slices + 1 tsp powdered roasted groundnut-sesame mix',
        itemKn: '1 ಚಿಕ್ಕ ಬಾಳೆಹಣ್ಣು ಅಥವಾ ಸೀಬೆ + 1 ಚಮಚ ಹುರಿದ ಕಡಲೆಕಾಯಿ-ಎಳ್ಳಿನ ಪುಡಿ',
        nutrientNote: 'Healthy fats and micronutrients for steady morning energy.',
        nutrientNoteKn: 'ದಿನದ ಚಟುವಟಿಕೆಗೆ ಆರೋಗ್ಯಕರ ಕೊಬ್ಬು ಮತ್ತು ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳು.'
      },
      {
        time: 'Lunch (1:00 PM)',
        timeKn: 'ಮಧ್ಯಾಹ್ನದ ಊಟ (1:00 PM)',
        item: 'Soft Ragi Mudde or Rice + Toor Dal with Drumstick Leaves (Nugge Soppu) + Fresh Curd',
        itemKn: 'ಮೃದು ರಾಗಿ ಮುದ್ದೆ ಅಥವಾ ಅನ್ನ + ನುಗ್ಗೆ ಸೊಪ್ಪಿನ ಬೇಳೆ ಸಾರು + ತಾಜಾ ಮೊಸರು',
        nutrientNote: 'Complete cereal-pulse protein, calcium, iron, and probiotics.',
        nutrientNoteKn: 'ಸಂಪೂರ್ಣ ಪ್ರೋಟೀನ್, ಕ್ಯಾಲ್ಸಿಯಂ, ಕಬ್ಬಿಣಾಂಶ ಮತ್ತು ಜೀರ್ಣ ಸ್ನೇಹಿ ಮೊಸರು.'
      },
      {
        time: 'Evening & Dinner (5:00 PM & 7:30 PM)',
        timeKn: 'ಸಂಜೆ ಮತ್ತು ರಾತ್ರಿ ಊಟ (5:00 PM & 7:30 PM)',
        item: 'Soft Ragi-Jaggery Laddu (5 PM); Soft Chapati/Rice with vegetable-paneer/dal curry (7:30 PM)',
        itemKn: 'ರಾಗಿ-ಬೆಲ್ಲದ ಮೃದು ಉಂಡೆ (ಸಂಜೆ); ತರಕಾರಿ-ಬೇಳೆ/ಪನೀರ್ ಪಲ್ಯದೊಂದಿಗೆ ಮೃದು ಚಪಾತಿ ಅಥವಾ ಅನ್ನ (ರಾತ್ರಿ)',
        nutrientNote: 'Warm balanced dinner aids overnight growth hormone and restful sleep.',
        nutrientNoteKn: 'ಸಮತೋಲಿತ ರಾತ್ರಿ ಊಟ ಮಕ್ಕಳ ದೈಹಿಕ ಬೆಳವಣಿಗೆ ಮತ್ತು ಉತ್ತಮ ನಿದ್ರೆಗೆ ಪೂರಕ.'
      }
    ],
    dosAndDonts: {
      good: [
        'Use iodised salt in cooking for brain and thyroid development.',
        'Encourage self-feeding with clean hands under calm adult supervision.',
        'Serve colourful plates (green greens + yellow dal + orange papaya).'
      ],
      goodKn: [
        'ಮೆದುಳಿನ ಬೆಳವಣಿಗೆಗೆ ಅಡುಗೆಯಲ್ಲಿ ಅಯೋಡಿನ್ ಯುಕ್ತ ಉಪ್ಪು ಬಳಸಿ.',
        'ಹಿರಿಯರ ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ಸ್ವಚ್ಛ ಕೈಗಳಿಂದ ತಾವೇ ತಿನ್ನಲು ಪ್ರೋತ್ಸಾಹಿಸಿ.',
        'ತಟ್ಟೆಯಲ್ಲಿ ವಿವಿಧ ಬಣ್ಣದ ಆಹಾರಗಳು (ಹಸಿರು ಸೊಪ್ಪು, ಹಳದಿ ಬೇಳೆ, ಕಿತ್ತಳೆ ಪಪ್ಪಾಯಿ) ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.'
      ],
      caution: [
        'Avoid packaged chips, sugary juices, noodles, and excess tea/coffee.',
        'Do not force-feed during illness; offer smaller, more frequent soft meals.'
      ],
      cautionKn: [
        'ಪ್ಯಾಕೆಟ್ ಚಿಪ್ಸ್, ಕೃತಕ ಜ್ಯೂಸ್, ನೂಡಲ್ಸ್ ಮತ್ತು ಟೀ/ಕಾಫಿಯನ್ನು ನೀಡಬೇಡಿ.',
        'ಅನಾರೋಗ್ಯದ ಸಮಯದಲ್ಲಿ ಬಲವಂತ ಮಾಡದೆ ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವೇ ಮೃದು ಆಹಾರ ನೀಡಿ.'
      ]
    }
  },
  {
    id: '3-6y',
    ageLabel: '3–6 Years',
    ageLabelKn: '3–6 ವರ್ಷಗಳು',
    focusTitle: 'Pre-School & Anganwadi Balanced Plate',
    focusTitleKn: 'ಪೂರ್ವ ಪ್ರಾಥಮಿಕ ಮತ್ತು ಅಂಗನವಾಡಿ ಸಮತೋಲಿತ ತಟ್ಟೆ',
    frequency: '3 balanced meals + 2 nutritious snacks (aligned with Anganwadi hot-cooked mid-day meals)',
    frequencyKn: '3 ಸಮತೋಲಿತ ಊಟಗಳು + 2 ಪೌಷ್ಟಿಕ ಲಘು ತಿಂಡಿಗಳು (ಅಂಗನವಾಡಿ ಬಿಸಿ ಊಟದೊಂದಿಗೆ)',
    portionGuide: '1 to 1.5 katori (250 ml) balanced portions including cereals, protein, vegetables, and fruit.',
    portionGuideKn: 'ಧಾನ್ಯ, ಪ್ರೋಟೀನ್, ತರಕಾರಿ ಮತ್ತು ಹಣ್ಣು ಒಳಗೊಂಡ 1 ರಿಂದ 1.5 ಬಟ್ಟಲಿನಷ್ಟು (250 ml) ಸಮತೋಲಿತ ಆಹಾರ.',
    meals: [
      {
        time: 'Morning Home Breakfast',
        timeKn: 'ಬೆಳಗಿನ ಮನೆ ತಿಂಡಿ',
        item: 'Vegetable Poha / Upma with peanuts OR Jolada Rotti / Ragi Dosa + Glass of Milk',
        itemKn: 'ಕಡಲೆಕಾಯಿ ಸಹಿತ ತರಕಾರಿ ಅವಲಕ್ಕಿ/ಉಪ್ಪಿಟ್ಟು ಅಥವಾ ಜೋಳದ ರೊಟ್ಟಿ/ರಾಗಿ ದೋಸೆ + 1 ಲೋಟ ಹಾಲು',
        nutrientNote: 'Fuels focus, play, and pre-school learning at the Anganwadi centre.',
        nutrientNoteKn: 'ಅಂಗನವಾಡಿಯಲ್ಲಿ ಆಟ ಮತ್ತು ಕಲಿಕೆಗೆ ನಿರಂತರ ಶಕ್ತಿ ನೀಡುತ್ತದೆ.'
      },
      {
        time: 'Anganwadi Mid-Morning & Hot Lunch',
        timeKn: 'ಅಂಗನವಾಡಿ ಮಧ್ಯಾಹ್ನದ ಬಿಸಿ ಊಟ',
        item: 'Hot-cooked Rice/Wheat Khichdi or Sambar-Rice with leafy greens + Boiled Egg / Sprouts',
        itemKn: 'ಸೊಪ್ಪು-ತರಕಾರಿ ಸಹಿತ ಬಿಸಿ ಕಿಚಡಿ ಅಥವಾ ಸಾಂಬಾರ್-ಅನ್ನ + ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ / ಮೊಳಕೆ ಕಾಳು',
        nutrientNote: 'Meets key daily supplementary protein & calorie needs under ICDS.',
        nutrientNoteKn: 'ICDS ಅಡಿಯಲ್ಲಿ ದೈನಂದಿನ ಪೂರಕ ಪ್ರೋಟೀನ್ ಮತ್ತು ಕ್ಯಾಲೋರಿ ಅಗತ್ಯಗಳನ್ನು ಪೂರೈಸುತ್ತದೆ.'
      },
      {
        time: 'Evening Snack',
        timeKn: 'ಸಂಜೆಯ ತಿಂಡಿ',
        item: 'Hesaru Bele Kosambari (Moong sprouts salad) or Groundnut Chikki + Seasonal Fruit',
        itemKn: 'ಹೆಸರುಬೇಳೆ ಕೋಸಂಬರಿ ಅಥವಾ ಕಡಲೆಕಾಯಿ ಚಿಕ್ಕಿ + ಋತುಮಾನದ ಹಣ್ಣು',
        nutrientNote: 'Iron, Vitamin C, and plant protein after active afternoon play.',
        nutrientNoteKn: 'ಆಟದ ನಂತರ ಕಬ್ಬಿಣಾಂಶ, ವಿಟಮಿನ್ ಸಿ ಮತ್ತು ಸಸ್ಯಜನ್ಯ ಪ್ರೋಟೀನ್ ಪೂರೈಕೆ.'
      },
      {
        time: 'Dinner',
        timeKn: 'ರಾತ್ರಿ ಊಟ',
        item: '2 Phulkas or Ragi Mudde + Dal/Sambar + Seasonal Vegetable Curry + Curd',
        itemKn: '2 ರೊಟ್ಟಿ/ಚಪಾತಿ ಅಥವಾ ರಾಗಿ ಮುದ್ದೆ + ಬೇಳೆ/ಸಾಂಬಾರ್ + ತರಕಾರಿ ಪಲ್ಯ + ಮೊಸರು',
        nutrientNote: 'Supports steady linear growth and strong immunity.',
        nutrientNoteKn: 'ನಿರಂತರ ದೈಹಿಕ ಬೆಳವಣಿಗೆ ಮತ್ತು ಬಲವಾದ ರೋಗನಿರೋಧಕ ಶಕ್ತಿಗೆ ಸಹಕಾರಿ.'
      }
    ],
    dosAndDonts: {
      good: [
        'Ensure 6–8 glasses of safe drinking water daily and regular handwashing.',
        'Attend bi-annual deworming & Vitamin A supplementation drives at Anganwadi.',
        'Involve children in choosing colourful fruits and vegetables.'
      ],
      goodKn: [
        'ದಿನಕ್ಕೆ 6–8 ಲೋಟ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು ಮತ್ತು ನಿಯಮಿತ ಕೈ ತೊಳೆಯುವ ಅಭ್ಯಾಸ ರೂಢಿಸಿ.',
        'ಅಂಗನವಾಡಿಯಲ್ಲಿ ನೀಡುವ ಜಂತುಹುಳು ನಿವಾರಣೆ ಮತ್ತು ವಿಟಮಿನ್ ಎ ಕಾರ್ಯಕ್ರಮಗಳಲ್ಲಿ ಭಾಗವಹಿಸಿ.',
        'ಮಕ್ಕಳಿಗೆ ಬಣ್ಣಬಣ್ಣದ ಹಣ್ಣು ಮತ್ತು ತರಕಾರಿಗಳನ್ನು ಪರಿಚಯಿಸಿ.'
      ],
      caution: [
        'Limit ultra-processed snacks, fried street foods, and carbonated drinks.',
        'Do not skip breakfast before sending the child to the Anganwadi.'
      ],
      cautionKn: [
        'ಸಂಸ್ಕರಿಸಿದ ಪ್ಯಾಕೆಟ್ ಆಹಾರಗಳು ಮತ್ತು ತಂಪು ಪಾನೀಯಗಳನ್ನು ತಪ್ಪಿಸಿ.',
        'ಮಗುವನ್ನು ಬೆಳಗಿನ ತಿಂಡಿ ಇಲ್ಲದೆ ಅಂಗನವಾಡಿಗೆ ಕಳುಹಿಸಬೇಡಿ.'
      ]
    }
  }
];

export interface QuizQuestion {
  id: number;
  question: string;
  questionKn: string;
  options: string[];
  optionsKn: string[];
  correctIndex: number;
  explanation: string;
  explanationKn: string;
}

export const NUTRITION_QUIZ_DATA: QuizQuestion[] = [
  {
    id: 1,
    question: 'Until what age should an infant receive ONLY breast milk (no water, honey, or animal milk)?',
    questionKn: 'ಮಗುವಿಗೆ ನೀರು, ಜೇನುತುಪ್ಪ ಅಥವಾ ಇತರ ಹಾಲಿಲ್ಲದೆ ಕೇವಲ ತಾಯಿ ಹಾಲನ್ನು ಮಾತ್ರ ಎಷ್ಟು ತಿಂಗಳವರೆಗೆ ನೀಡಬೇಕು?',
    options: ['3 months', '6 months', '9 months', '12 months'],
    optionsKn: ['3 ತಿಂಗಳು', '6 ತಿಂಗಳು', '9 ತಿಂಗಳು', '12 ತಿಂಗಳು'],
    correctIndex: 1,
    explanation: 'WHO and Ministry of Health guidelines recommend exclusive breastfeeding for the first 6 months (180 days). Breast milk contains all needed water and nutrients.',
    explanationKn: 'WHO ಮತ್ತು ಆರೋಗ್ಯ ಸಚಿವಾಲಯದ ಮಾರ್ಗಸೂಚಿಗಳ ಪ್ರಕಾರ ಮೊದಲ 6 ತಿಂಗಳು (180 ದಿನಗಳು) ಕೇವಲ ತಾಯಿ ಹಾಲು ಮಾತ್ರ ನೀಡಬೇಕು.'
  },
  {
    id: 2,
    question: 'Which childhood nutrition indicator measures low height-for-age caused by chronic undernutrition?',
    questionKn: 'ದೀರ್ಘಕಾಲದ ಪೌಷ್ಟಿಕಾಂಶ ಕೊರತೆಯಿಂದ ಉಂಟಾಗುವ "ವಯಸ್ಸಿಗೆ ತಕ್ಕ ಎತ್ತರ ಕಡಿಮೆ" ಸ್ಥಿತಿಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
    options: ['Wasting', 'Stunting', 'Obesity', 'Dehydration'],
    optionsKn: ['ವೇಸ್ಟಿಂಗ್ (ಕೃಶತೆ)', 'ಸ್ಟಂಟಿಂಗ್ (ಕುಂಠಿತ ಬೆಳವಣಿಗೆ)', 'ಸ್ಥೂಲಕಾಯತೆ', 'ನಿರ್ಜಲೀಕರಣ'],
    correctIndex: 1,
    explanation: 'Stunting (low height-for-age) reflects chronic, long-term undernutrition and repeated infections; Wasting reflects acute low weight-for-height.',
    explanationKn: 'ಸ್ಟಂಟಿಂಗ್ (ವಯಸ್ಸಿಗೆ ತಕ್ಕ ಎತ್ತರ ಕಡಿಮೆ ಇರುವುದು) ದೀರ್ಘಕಾಲದ ಅಪೌಷ್ಟಿಕತೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.'
  },
  {
    id: 3,
    question: 'Which traditional Karnataka grain is exceptionally rich in Calcium and Iron for growing children?',
    questionKn: 'ಬೆಳೆಯುವ ಮಕ್ಕಳಿಗೆ ಅತ್ಯಧಿಕ ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ಕಬ್ಬಿಣಾಂಶವನ್ನು ನೀಡುವ ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಸಿರಿಧಾನ್ಯ ಯಾವುದು?',
    options: ['Polished white rice', 'Ragi (Finger Millet)', 'Refined maida', 'Cornstarch'],
    optionsKn: ['ಪಾಲಿಶ್ ಮಾಡಿದ ಬಿಳಿ ಅಕ್ಕಿ', 'ರಾಗಿ (Finger Millet)', 'ಮೈದಾ', 'ಕಾರ್ನ್‌ಸ್ಟಾರ್ಚ್'],
    correctIndex: 1,
    explanation: 'Ragi (Finger Millet) contains roughly 10x more calcium than wheat or rice and provides natural iron and fiber for bone strength.',
    explanationKn: 'ರಾಗಿಯಲ್ಲಿ ಅಕ್ಕಿ ಮತ್ತು ಗೋಧಿಗಿಂತ ಹಲವು ಪಟ್ಟು ಹೆಚ್ಚು ಕ್ಯಾಲ್ಸಿಯಂ ಹಾಗೂ ನೈಸರ್ಗಿಕ ಕಬ್ಬಿಣಾಂಶವಿದ್ದು ಮೂಳೆಗಳ ಬೆಳವಣಿಗೆಗೆ ಶ್ರೇಷ್ಠವಾಗಿದೆ.'
  },
  {
    id: 4,
    question: 'What is the safest way to give groundnuts or almonds to children aged 1–3 years?',
    questionKn: '1–3 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಕಡಲೆಕಾಯಿ ಅಥವಾ ಬಾದಾಮಿಯನ್ನು ನೀಡುವ ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ವಿಧಾನ ಯಾವುದು?',
    options: [
      'Whole roasted nuts while playing',
      'Finely powdered or made into smooth paste mixed into porridge',
      'Deep-fried with heavy chili powder',
      'Never include nuts in any form'
    ],
    optionsKn: [
      'ಆಡುವಾಗ ಇಡೀ ಕಡಲೆಕಾಯಿ ನೀಡುವುದು',
      'ನುಣ್ಣಗೆ ಪುಡಿ ಮಾಡಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ ಗಂಜಿ/ಲಡ್ಡುವಿನಲ್ಲಿ ಬೆರೆಸಿ ನೀಡುವುದು',
      'ಹೆಚ್ಚು ಖಾರ ಹಾಕಿ ಕರಿದು ನೀಡುವುದು',
      'ಯಾವುದೇ ರೂಪದಲ್ಲಿ ನೀಡಬಾರದು'
    ],
    correctIndex: 1,
    explanation: 'Whole nuts pose a choking hazard for children under 4 years. Grinding roasted nuts into fine powder or paste preserves healthy fats safely.',
    explanationKn: '4 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಇಡೀ ಬೀಜಗಳು ಗಂಟಲಲ್ಲಿ ಸಿಕ್ಕಿಕೊಳ್ಳುವ ಅಪಾಯವಿದೆ; ಆದ್ದರಿಂದ ಪುಡಿ ಅಥವಾ ಪೇಸ್ಟ್ ರೂಪದಲ್ಲಿ ನೀಡುವುದು ಸುರಕ್ಷಿತ.'
  },
  {
    id: 5,
    question: 'According to official NFHS-5 (2019–21) data, what was India’s national under-5 stunting prevalence?',
    questionKn: 'ಅಧಿಕೃತ NFHS-5 (2019–21) ಸಮೀಕ್ಷೆಯ ಪ್ರಕಾರ ಭಾರತದಲ್ಲಿ 5 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳ ಕುಂಠಿತ ಬೆಳವಣಿಗೆ (Stunting) ಪ್ರಮಾಣ ಎಷ್ಟು?',
    options: ['12.4%', '35.5%', '58.0%', '72.1%'],
    optionsKn: ['12.4%', '35.5%', '58.0%', '72.1%'],
    correctIndex: 1,
    explanation: 'NFHS-5 (2019–21) recorded India’s under-5 stunting at 35.5%, down from 38.4% in NFHS-4 (2015–16).',
    explanationKn: 'NFHS-5 (2019–21) ಪ್ರಕಾರ ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಸ್ಟಂಟಿಂಗ್ ಪ್ರಮಾಣ 35.5% ಆಗಿದೆ (NFHS-4 ನಲ್ಲಿ 38.4% ಇತ್ತು).'
  },
  {
    id: 6,
    question: 'Which nutrient helps the body absorb plant-based iron from green leafy vegetables and dal?',
    questionKn: 'ಸೊಪ್ಪು ಮತ್ತು ಬೇಳೆಯಲ್ಲಿರುವ ಕಬ್ಬಿಣಾಂಶವನ್ನು ದೇಹವು ಹೀರಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವ ಪೋಷಕಾಂಶ ಯಾವುದು?',
    options: ['Vitamin C (from Amla, Guava, Lemon)', 'Excess Sugar', 'Carbonated Soda', 'Refined Salt'],
    optionsKn: ['ವಿಟಮಿನ್ ಸಿ (ನೆಲ್ಲಿಕಾಯಿ, ಸೀಬೆ, ನಿಂಬೆ)', 'ಹೆಚ್ಚುವರಿ ಸಕ್ಕರೆ', 'ಸೋಡಾ ಪಾನೀಯ', 'ಉಪ್ಪು'],
    correctIndex: 0,
    explanation: 'Vitamin C (found in guava, amla, orange, and lemon juice) significantly boosts non-heme iron absorption from vegetarian meals.',
    explanationKn: 'ನೆಲ್ಲಿಕಾಯಿ, ಸೀಬೆ ಮತ್ತು ನಿಂಬೆಯಂತಹ ವಿಟಮಿನ್ ಸಿ ಭರಿತ ಹಣ್ಣುಗಳು ಸಸ್ಯಾಹಾರದ ಕಬ್ಬಿಣಾಂಶ ಹೀರಿಕೊಳ್ಳಲು ನೆರವಾಗುತ್ತವೆ.'
  }
];
