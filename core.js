export const STORAGE_KEY = 'quoteworkbench.v1';

export const DEFAULT_WEIGHTS = {
  price: 35,
  leadTime: 20,
  quality: 25,
  risk: 20,
};

export const PRESETS = {
  balanced: {
    label: { ko: '균형형', en: 'Balanced' },
    weights: { price: 35, leadTime: 20, quality: 25, risk: 20 },
  },
  savings: {
    label: { ko: '원가절감형', en: 'Cost Saver' },
    weights: { price: 50, leadTime: 18, quality: 17, risk: 15 },
  },
  speed: {
    label: { ko: '납기우선형', en: 'Fast Track' },
    weights: { price: 22, leadTime: 42, quality: 18, risk: 18 },
  },
  quality: {
    label: { ko: '품질보증형', en: 'Quality Guard' },
    weights: { price: 20, leadTime: 15, quality: 40, risk: 25 },
  },
};

export const WEIGHT_FIELDS = [
  { key: 'price', label: { ko: '가격', en: 'Price' } },
  { key: 'leadTime', label: { ko: '리드타임', en: 'Lead Time' } },
  { key: 'quality', label: { ko: '품질', en: 'Quality' } },
  { key: 'risk', label: { ko: '리스크', en: 'Risk' } },
];

export const CURRENCIES = ['USD', 'KRW', 'EUR'];

export const translations = {
  ko: {
    eyebrow: '비교 중심 소싱 워크벤치',
    title: 'QuoteWorkbench',
    subtitle: '여러 벤더 견적을 표준화하고, 점수를 비교하고, 협상 메모까지 한 화면에서 정리하는 로컬 우선 조달 데스크입니다.',
    heroKicker: '작은 팀을 위한 비교 우선 조달 MVP',
    heroTitle: '엑셀과 PDF 사이에서 흩어진 견적을 바로 비교하세요.',
    heroDescription: '가격·납기·품질·리스크를 가중치로 점수화하고, 견적 신선도와 만료 위험을 함께 확인한 뒤, shortlist와 협상 체크리스트를 저장할 수 있습니다.',
    loadSample: '샘플 견적 불러오기',
    resetWorkspace: '작업 초기화',
    settingsKicker: 'Scoring presets',
    settingsTitle: '가중치와 기준값',
    settingsHelp: '가중치 총합은 자동으로 정규화됩니다. 리스크와 리드타임은 낮을수록 유리하게 계산됩니다.',
    currency: '통화',
    freshnessWindow: '신선도 기준 (일)',
    matrixKicker: 'Quote matrix',
    matrixTitle: '벤더 비교 매트릭스',
    addQuote: '견적 추가',
    summaryTitle: 'Shortlist recommendation',
    summarySubtitle: '최상위 옵션과 결정 요약을 저장/복사할 수 있습니다.',
    notesTitle: 'Negotiation note builder',
    notesSubtitle: '선택한 벤더 기준으로 역제안 포인트와 체크리스트를 만듭니다.',
    ledgerTitle: 'Vendor history mini-ledger',
    ledgerSubtitle: '최근 견적 이력과 마지막 업데이트 날짜를 빠르게 확인합니다.',
    statusQuotes: '활성 견적 수',
    statusVendors: '고유 벤더 수',
    statusFreshness: '주의 필요 견적',
    statusDecision: '저장된 shortlist',
    presetActive: '현재 프리셋',
    emptyTitle: '아직 비교할 견적이 없습니다.',
    emptyDescription: '샘플 견적을 불러오거나 새 견적을 추가해 매트릭스를 시작하세요.',
    matrixVendor: '벤더',
    matrixScore: '총점',
    matrixPrice: '가격',
    matrixLead: '납기',
    matrixQuality: '품질',
    matrixRisk: '리스크',
    matrixFreshness: '신선도',
    matrixExpiry: '만료',
    matrixAlerts: '메모',
    matrixSelect: '선택',
    days: '일',
    freshnessFresh: '신선',
    freshnessAging: '곧 재확인 필요',
    freshnessStale: '오래됨',
    expiryExpired: '만료됨',
    expiryExpiring: '곧 만료',
    expiryHealthy: '유효',
    recommended: '추천',
    shortlistSaved: '저장됨',
    recommendationFallback: '샘플 견적을 불러오면 추천과 요약이 생성됩니다.',
    recommendationWhy: '추천 이유',
    recommendationWatch: '확인 포인트',
    shortlistRationale: '의사결정 메모',
    shortlistPlaceholder: '예: 2차 협상 후 North Steel을 우선협상 대상으로 저장',
    saveShortlist: 'Shortlist 저장',
    copySummary: '요약 복사',
    copied: '요약을 클립보드에 복사했습니다.',
    chooseVendor: '협상 대상 벤더 선택',
    noteGenerated: '자동 생성 포인트',
    noteCustom: '추가 메모',
    notePlaceholder: '예: MOQ 120 기준 추가 할인 요청, 선적 지연 시 패널티 조항 확인',
    checklistTitle: '카운터 오퍼 체크리스트',
    ledgerLastUpdate: '마지막 업데이트',
    ledgerQuotes: '누적 견적',
    ledgerLatestPrice: '최근 가격',
    dialogKicker: 'New quote',
    dialogTitle: '벤더 견적 추가',
    formVendor: '벤더명',
    formCategory: '카테고리',
    formPrice: '총 견적 금액',
    formLead: '납기 (일)',
    formQuality: '품질 점수 (0-100)',
    formRisk: '리스크 점수 (0-100)',
    formUpdated: '견적 갱신일',
    formValid: '유효기간',
    formNotes: '메모',
    cancel: '취소',
    saveQuote: '저장',
    formError: '유효기간은 갱신일 이후여야 합니다.',
    summaryExportTitle: '요약 카드',
    summaryExportEmpty: 'shortlist를 저장하면 이곳에 내보내기용 카드가 채워집니다.',
    noClipboard: '현재 환경에서는 클립보드 복사를 지원하지 않습니다.',
    staleHint: (days) => `${days}일 전에 갱신`,
    expiresIn: (days) => `${days}일 후 만료`,
    expiredBy: (days) => `${Math.abs(days)}일 전에 만료`,
    daysAgo: (days) => `${days}일 전`,
    today: '오늘',
    unknown: '없음',
    alerts: {
      expired: '견적 유효기간이 지났습니다. 재발행이 필요합니다.',
      expiring: '만료가 임박했습니다. 협상 타이밍을 서두르세요.',
      stale: '최근 갱신이 오래되어 가격 신선도를 재확인해야 합니다.',
      risky: '리스크 점수가 높아 대체 공급 방안 확인이 필요합니다.',
      premiumPrice: '최저가 대비 프리미엄이 있어 가격 갭 협상이 가능합니다.',
      fastLead: '납기가 가장 빠른 옵션입니다.',
      bestQuality: '품질 점수가 가장 높습니다.',
      lowestRisk: '상대적으로 리스크가 가장 낮습니다.',
    },
    checklist: {
      price: '최종 단가와 수량 구간 할인 조건 재확인',
      lead: '납기 SLA와 지연 시 대응 조건 명시',
      validity: '견적 유효기간 연장 가능 여부 확인',
      quality: '품질 증빙/샘플/레퍼런스 요청',
      risk: '백업 공급망·결제 조건·리스크 완화안 검토',
    },
    scenarioLabel: '시나리오',
    savedAt: '저장 시각',
    scoreDelta: '2위 대비 점수 차',
    scoreOutOf100: '/100',
    sampleLoaded: '샘플 견적이 로드되었습니다.',
    workspaceReset: '저장된 로컬 워크벤치를 초기화했습니다.',
    flowVerified: '한 번의 비교 흐름을 완료했습니다.',
  },
  en: {
    eyebrow: 'Comparison-first sourcing desk',
    title: 'QuoteWorkbench',
    subtitle: 'Normalize vendor quotes, compare weighted scores, and draft negotiation notes in a local-first procurement workspace.',
    heroKicker: 'A comparison-first procurement MVP for lean teams',
    heroTitle: 'Turn scattered quote PDFs into one live decision surface.',
    heroDescription: 'Score quotes across price, lead time, quality, and risk, track freshness and expiry, then save a shortlist with negotiation notes and a copy-ready export card.',
    loadSample: 'Load sample quotes',
    resetWorkspace: 'Reset workspace',
    settingsKicker: 'Scoring presets',
    settingsTitle: 'Weights & thresholds',
    settingsHelp: 'Weights are automatically normalized. Risk and lead time score better when the underlying values are lower.',
    currency: 'Currency',
    freshnessWindow: 'Freshness window (days)',
    matrixKicker: 'Quote matrix',
    matrixTitle: 'Side-by-side vendor matrix',
    addQuote: 'Add quote',
    summaryTitle: 'Shortlist recommendation',
    summarySubtitle: 'Save or copy a recommendation card once you are happy with the trade-offs.',
    notesTitle: 'Negotiation note builder',
    notesSubtitle: 'Generate counter-offer talking points and a follow-up checklist for the selected vendor.',
    ledgerTitle: 'Vendor history mini-ledger',
    ledgerSubtitle: 'Review recent quote snapshots and last update dates at a glance.',
    statusQuotes: 'Active quotes',
    statusVendors: 'Unique vendors',
    statusFreshness: 'Quotes needing attention',
    statusDecision: 'Saved shortlist',
    presetActive: 'Active preset',
    emptyTitle: 'No quotes loaded yet.',
    emptyDescription: 'Load the sample set or add a quote to start the comparison matrix.',
    matrixVendor: 'Vendor',
    matrixScore: 'Score',
    matrixPrice: 'Price',
    matrixLead: 'Lead time',
    matrixQuality: 'Quality',
    matrixRisk: 'Risk',
    matrixFreshness: 'Freshness',
    matrixExpiry: 'Expiry',
    matrixAlerts: 'Notes',
    matrixSelect: 'Select',
    days: 'days',
    freshnessFresh: 'Fresh',
    freshnessAging: 'Aging',
    freshnessStale: 'Stale',
    expiryExpired: 'Expired',
    expiryExpiring: 'Expiring soon',
    expiryHealthy: 'Active',
    recommended: 'Recommended',
    shortlistSaved: 'Saved',
    recommendationFallback: 'Load sample quotes to generate a recommendation and decision summary.',
    recommendationWhy: 'Why it leads',
    recommendationWatch: 'Watch-outs',
    shortlistRationale: 'Decision note',
    shortlistPlaceholder: 'Example: Save North Steel as the negotiation lead after round-two pricing review',
    saveShortlist: 'Save shortlist',
    copySummary: 'Copy summary',
    copied: 'Summary copied to the clipboard.',
    chooseVendor: 'Choose vendor for negotiation',
    noteGenerated: 'Generated talking points',
    noteCustom: 'Additional notes',
    notePlaceholder: 'Example: Ask for a 120-unit price break and confirm a late-shipment penalty clause',
    checklistTitle: 'Counter-offer checklist',
    ledgerLastUpdate: 'Last update',
    ledgerQuotes: 'Stored quotes',
    ledgerLatestPrice: 'Latest price',
    dialogKicker: 'New quote',
    dialogTitle: 'Add vendor quote',
    formVendor: 'Vendor',
    formCategory: 'Category',
    formPrice: 'Quoted total',
    formLead: 'Lead time (days)',
    formQuality: 'Quality score (0-100)',
    formRisk: 'Risk score (0-100)',
    formUpdated: 'Updated date',
    formValid: 'Valid until',
    formNotes: 'Notes',
    cancel: 'Cancel',
    saveQuote: 'Save quote',
    formError: 'Valid-until must be after the updated date.',
    summaryExportTitle: 'Export card',
    summaryExportEmpty: 'Save a shortlist to populate this export-ready summary card.',
    noClipboard: 'Clipboard copy is not available in this environment.',
    staleHint: (days) => `Updated ${days} days ago`,
    expiresIn: (days) => `Expires in ${days} days`,
    expiredBy: (days) => `Expired ${Math.abs(days)} days ago`,
    daysAgo: (days) => `${days} days ago`,
    today: 'Today',
    unknown: 'None',
    alerts: {
      expired: 'The quote is expired and needs a refreshed revision before awarding.',
      expiring: 'The quote is close to expiry, so negotiation timing is tight.',
      stale: 'Quote freshness is aging; confirm pricing before approval.',
      risky: 'Risk is elevated, so ask for a mitigation or backup plan.',
      premiumPrice: 'There is room to negotiate against the lowest-price competitor.',
      fastLead: 'This is the fastest lead-time option in the board.',
      bestQuality: 'This quote leads on quality.',
      lowestRisk: 'This quote currently carries the lowest risk.',
    },
    checklist: {
      price: 'Confirm final pricing, breakpoints, and rebate mechanics',
      lead: 'Lock in the delivery SLA and escalation path for slips',
      validity: 'Ask whether quote validity can be extended or refreshed',
      quality: 'Request proof of quality, samples, or references',
      risk: 'Review backup supply, payment terms, and mitigation actions',
    },
    scenarioLabel: 'Scenario',
    savedAt: 'Saved at',
    scoreDelta: 'Score gap vs #2',
    scoreOutOf100: '/100',
    sampleLoaded: 'Sample quotes loaded.',
    workspaceReset: 'The local workspace has been reset.',
    flowVerified: 'One comparison flow is complete.',
  },
};

export function detectLocale(explicitLanguage) {
  const language = explicitLanguage || (typeof navigator !== 'undefined' ? navigator.language : 'en');
  return language?.toLowerCase().startsWith('ko') ? 'ko' : 'en';
}

export function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function toIsoDate(date) {
  return new Date(date).toISOString().slice(0, 10);
}

function shiftDate(days) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  now.setDate(now.getDate() + days);
  return toIsoDate(now);
}

export function createSampleState() {
  const quotes = [
    {
      id: 'north-steel',
      vendor: 'North Steel',
      category: 'Structural fasteners',
      price: 113000,
      leadTimeDays: 14,
      quality: 84,
      risk: 21,
      updatedAt: shiftDate(-3),
      validUntil: shiftDate(12),
      notes: 'Volume rebate unlocked above 120 units.',
    },
    {
      id: 'hanbridge',
      vendor: 'HanBridge Supply',
      category: 'Structural fasteners',
      price: 106400,
      leadTimeDays: 19,
      quality: 76,
      risk: 31,
      updatedAt: shiftDate(-9),
      validUntil: shiftDate(8),
      notes: 'Strong price, but inland freight surcharge is excluded.',
    },
    {
      id: 'delta-works',
      vendor: 'Delta Works',
      category: 'Structural fasteners',
      price: 118500,
      leadTimeDays: 9,
      quality: 88,
      risk: 18,
      updatedAt: shiftDate(-1),
      validUntil: shiftDate(18),
      notes: 'Best turnaround. Includes incoming QC report.',
    },
    {
      id: 'metro-fab',
      vendor: 'MetroFab',
      category: 'Structural fasteners',
      price: 110800,
      leadTimeDays: 16,
      quality: 80,
      risk: 26,
      updatedAt: shiftDate(-24),
      validUntil: shiftDate(2),
      notes: 'Prior supplier. Warranty terms stay unchanged.',
    },
  ];

  const history = [
    { vendor: 'North Steel', price: 117200, updatedAt: shiftDate(-42), category: 'Structural fasteners', outcome: 'previous cycle' },
    { vendor: 'North Steel', price: 115000, updatedAt: shiftDate(-27), category: 'Structural fasteners', outcome: 'renegotiated' },
    { vendor: 'HanBridge Supply', price: 108900, updatedAt: shiftDate(-34), category: 'Structural fasteners', outcome: 'benchmark' },
    { vendor: 'Delta Works', price: 119700, updatedAt: shiftDate(-20), category: 'Structural fasteners', outcome: 'rush order' },
    { vendor: 'MetroFab', price: 112100, updatedAt: shiftDate(-29), category: 'Structural fasteners', outcome: 'incumbent' },
  ];

  return { quotes, history };
}

export function createDefaultState(browserLocale) {
  return {
    locale: detectLocale(browserLocale),
    settings: {
      preset: 'balanced',
      currency: 'USD',
      freshnessWindowDays: 21,
      weights: deepClone(DEFAULT_WEIGHTS),
    },
    quotes: [],
    history: [],
    ui: {
      selectedVendorId: null,
      shortlistRationale: '',
      customNote: '',
      checklistState: {},
      copiedAt: null,
      toast: '',
    },
    shortlist: null,
  };
}

export function mergeState(rawState, browserLocale) {
  const base = createDefaultState(browserLocale);
  const merged = {
    ...base,
    ...(rawState || {}),
    settings: {
      ...base.settings,
      ...(rawState?.settings || {}),
      weights: {
        ...base.settings.weights,
        ...(rawState?.settings?.weights || {}),
      },
    },
    ui: {
      ...base.ui,
      ...(rawState?.ui || {}),
      checklistState: {
        ...base.ui.checklistState,
        ...(rawState?.ui?.checklistState || {}),
      },
    },
    quotes: Array.isArray(rawState?.quotes) ? rawState.quotes : base.quotes,
    history: Array.isArray(rawState?.history) ? rawState.history : base.history,
  };

  if (!merged.ui.selectedVendorId && merged.quotes[0]) {
    merged.ui.selectedVendorId = merged.quotes[0].id;
  }

  return merged;
}

export function normalizeWeights(weights) {
  const total = Object.values(weights).reduce((sum, value) => sum + Math.max(0, Number(value || 0)), 0);
  if (total <= 0) {
    return null;
  }

  const result = {};
  Object.entries(weights).forEach(([key, value]) => {
    result[key] = Math.max(0, Number(value || 0)) / total;
  });
  return result;
}

function calculateDimensionScore(value, min, max, direction) {
  if (max === min) return 100;
  const ratio = direction === 'lower-better' ? (max - value) / (max - min) : (value - min) / (max - min);
  return Math.max(0, Math.min(100, ratio * 100));
}

export function daysFromToday(isoDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(isoDate);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}

export function daysSince(isoDate) {
  return -daysFromToday(isoDate);
}

export function getFreshnessState(updatedAt, freshnessWindowDays = 21) {
  const age = daysSince(updatedAt);
  if (age > freshnessWindowDays) {
    return { tone: 'danger', labelKey: 'freshnessStale', age };
  }
  if (age > Math.round(freshnessWindowDays * 0.6)) {
    return { tone: 'warning', labelKey: 'freshnessAging', age };
  }
  return { tone: 'ok', labelKey: 'freshnessFresh', age };
}

export function getExpiryState(validUntil, warningWindowDays = 5) {
  const daysLeft = daysFromToday(validUntil);
  if (daysLeft < 0) {
    return { tone: 'danger', labelKey: 'expiryExpired', daysLeft };
  }
  if (daysLeft <= warningWindowDays) {
    return { tone: 'warning', labelKey: 'expiryExpiring', daysLeft };
  }
  return { tone: 'ok', labelKey: 'expiryHealthy', daysLeft };
}

export function scoreQuotes(quotes, weights, freshnessWindowDays = 21) {
  if (!quotes.length) return [];
  const normalizedWeights = normalizeWeights(weights);
  if (!normalizedWeights) return [];

  const prices = quotes.map((quote) => quote.price);
  const leads = quotes.map((quote) => quote.leadTimeDays);
  const qualities = quotes.map((quote) => quote.quality);
  const risks = quotes.map((quote) => quote.risk);

  return quotes
    .map((quote) => {
      const priceScore = calculateDimensionScore(quote.price, Math.min(...prices), Math.max(...prices), 'lower-better');
      const leadScore = calculateDimensionScore(quote.leadTimeDays, Math.min(...leads), Math.max(...leads), 'lower-better');
      const qualityScore = calculateDimensionScore(quote.quality, Math.min(...qualities), Math.max(...qualities), 'higher-better');
      const riskScore = calculateDimensionScore(quote.risk, Math.min(...risks), Math.max(...risks), 'lower-better');
      const totalScore =
        priceScore * normalizedWeights.price +
        leadScore * normalizedWeights.leadTime +
        qualityScore * normalizedWeights.quality +
        riskScore * normalizedWeights.risk;

      return {
        ...quote,
        dimensionScores: {
          price: priceScore,
          leadTime: leadScore,
          quality: qualityScore,
          risk: riskScore,
        },
        totalScore: Number(totalScore.toFixed(1)),
        freshness: getFreshnessState(quote.updatedAt, freshnessWindowDays),
        expiry: getExpiryState(quote.validUntil),
      };
    })
    .sort((a, b) => b.totalScore - a.totalScore || a.price - b.price);
}

export function getRecommendation(scoredQuotes) {
  if (!scoredQuotes.length) return null;
  const [top, second, ...rest] = scoredQuotes;
  return {
    top,
    second: second || null,
    margin: second ? Number((top.totalScore - second.totalScore).toFixed(1)) : top.totalScore,
    median: rest.length ? rest[Math.floor(rest.length / 2)] : null,
  };
}

export function getSummaryReasons(recommendation, locale, scoredQuotes = []) {
  if (!recommendation) return { reasons: [], watchouts: [] };
  const text = translations[locale];
  const { top } = recommendation;
  const reasons = [];
  const watchouts = [];

  const scoreEntries = Object.entries(top.dimensionScores).sort((a, b) => b[1] - a[1]);
  if (scoreEntries[0][0] === 'price') {
    reasons.push(locale === 'ko' ? '가격 경쟁력이 가장 높아 총비용 관점에서 유리합니다.' : 'Its price position is the strongest in the comparison board.');
  }
  if (scoreEntries[0][0] === 'leadTime') reasons.push(text.alerts.fastLead);
  if (scoreEntries[0][0] === 'quality') reasons.push(text.alerts.bestQuality);
  if (scoreEntries[0][0] === 'risk') reasons.push(text.alerts.lowestRisk);

  if (top.freshness.tone === 'ok') {
    reasons.push(locale === 'ko' ? '최근 갱신이 비교군 중에서도 신선한 편입니다.' : 'Its freshness still sits comfortably inside the active validation window.');
  }
  if (!reasons.length) {
    reasons.push(locale === 'ko' ? '가중치 기준에서 가장 균형 잡힌 점수를 기록했습니다.' : 'It produces the best weighted balance across the active criteria.');
  }

  if (top.expiry.tone !== 'ok') watchouts.push(text.alerts.expiring);
  if (top.freshness.tone !== 'ok') watchouts.push(text.alerts.stale);
  if (top.risk >= 30) watchouts.push(text.alerts.risky);
  if (scoredQuotes.length && top.price > Math.min(...scoredQuotes.map((quote) => quote.price))) watchouts.push(text.alerts.premiumPrice);

  return { reasons, watchouts };
}

export function buildNegotiationPlan(scoredQuotes, selectedVendorId, locale, currency) {
  const text = translations[locale];
  const selected = scoredQuotes.find((quote) => quote.id === selectedVendorId) || scoredQuotes[0];
  if (!selected) {
    return { selected: null, bullets: [], checklist: [] };
  }

  const cheapest = [...scoredQuotes].sort((a, b) => a.price - b.price)[0];
  const fastest = [...scoredQuotes].sort((a, b) => a.leadTimeDays - b.leadTimeDays)[0];
  const highestQuality = [...scoredQuotes].sort((a, b) => b.quality - a.quality)[0];
  const lowestRisk = [...scoredQuotes].sort((a, b) => a.risk - b.risk)[0];

  const bullets = [];
  if (selected.id !== cheapest.id) {
    const gap = Math.max(0, selected.price - cheapest.price);
    bullets.push(
      locale === 'ko'
        ? `${cheapest.vendor} 대비 ${formatCurrency(gap, currency, locale)} 가격 차이를 근거로 추가 할인 또는 리베이트 조건을 요청하세요.`
        : `Use the ${formatCurrency(gap, currency, locale)} price gap versus ${cheapest.vendor} to push for a rebate or price match.`
    );
  } else {
    bullets.push(locale === 'ko' ? '현재 최저가 포지션을 유지하는 대신 유효기간 연장과 결제조건 개선을 요청하세요.' : 'Since this is already the lowest price, trade the position for stronger validity and payment terms.');
  }

  if (selected.id !== fastest.id) {
    bullets.push(locale === 'ko' ? `${fastest.vendor}의 ${fastest.leadTimeDays}일 납기를 기준선으로 제시해 납기 단축 가능성을 확인하세요.` : `Benchmark against ${fastest.vendor}'s ${fastest.leadTimeDays}-day lead time and ask whether the schedule can be tightened.`);
  } else {
    bullets.push(locale === 'ko' ? '납기 우위를 유지할 수 있도록 생산 슬롯 확보 방식과 SLA를 명확히 하세요.' : 'Protect the lead-time advantage by locking in production slot commitments and SLA language.');
  }

  if (selected.quality < highestQuality.quality) {
    bullets.push(locale === 'ko' ? `${highestQuality.vendor} 수준의 품질 증빙 또는 샘플 검증 자료를 요청하세요.` : `Ask for proof, samples, or QA documentation that closes the gap to ${highestQuality.vendor}.`);
  } else {
    bullets.push(locale === 'ko' ? '이미 높은 품질 점수를 확보한 만큼 보증 범위와 불량 대응 프로세스를 문서화하세요.' : 'Quality is already strong, so convert that advantage into clearer warranty and defect-response commitments.');
  }

  if (selected.risk > lowestRisk.risk) {
    bullets.push(locale === 'ko' ? `${lowestRisk.vendor}보다 높은 리스크 항목에 대해 대체 공급, 안전재고, 연락 체계를 구체적으로 요구하세요.` : `Risk is higher than ${lowestRisk.vendor}; ask for backup supply, safety stock, and escalation details.`);
  }

  if (selected.expiry.tone !== 'ok') {
    bullets.push(selected.expiry.daysLeft < 0 ? text.alerts.expired : text.alerts.expiring);
  }

  const checklist = [
    text.checklist.price,
    text.checklist.lead,
    text.checklist.validity,
    text.checklist.quality,
    text.checklist.risk,
  ];

  return { selected, bullets, checklist };
}

export function summarizeHistory(quotes, history) {
  const snapshots = [...history, ...quotes.map((quote) => ({
    vendor: quote.vendor,
    category: quote.category,
    price: quote.price,
    updatedAt: quote.updatedAt,
    outcome: 'current',
  }))];

  const ledgerMap = new Map();
  snapshots.forEach((entry) => {
    const existing = ledgerMap.get(entry.vendor) || { vendor: entry.vendor, count: 0, latestPrice: entry.price, latestDate: entry.updatedAt, category: entry.category };
    existing.count += 1;
    if (new Date(entry.updatedAt) > new Date(existing.latestDate)) {
      existing.latestDate = entry.updatedAt;
      existing.latestPrice = entry.price;
      existing.category = entry.category;
    }
    ledgerMap.set(entry.vendor, existing);
  });

  return [...ledgerMap.values()].sort((a, b) => new Date(b.latestDate) - new Date(a.latestDate));
}

export function formatCurrency(value, currency, locale) {
  return new Intl.NumberFormat(locale === 'ko' ? 'ko-KR' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'KRW' ? 0 : 0,
  }).format(value || 0);
}

export function formatDate(value, locale) {
  if (!value) return translations[locale].unknown;
  return new Intl.DateTimeFormat(locale === 'ko' ? 'ko-KR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(value));
}

export function createSummaryCard(state, scoredQuotes) {
  const locale = state.locale;
  const text = translations[locale];
  const recommendation = getRecommendation(scoredQuotes);
  if (!recommendation) {
    return text.summaryExportEmpty;
  }

  const { reasons, watchouts } = getSummaryReasons(recommendation, locale, scoredQuotes);
  const selectedId = state.shortlist?.vendorId || recommendation.top.id;
  const chosen = scoredQuotes.find((quote) => quote.id === selectedId) || recommendation.top;
  const lines = [
    `QuoteWorkbench — ${chosen.vendor}`,
    `${text.scenarioLabel}: ${PRESETS[state.settings.preset]?.label?.[locale] || (locale === 'ko' ? '사용자 지정' : 'Custom')}`,
    `${text.matrixScore}: ${chosen.totalScore}${text.scoreOutOf100}`,
    `${text.matrixPrice}: ${formatCurrency(chosen.price, state.settings.currency, locale)}`,
    `${text.matrixLead}: ${chosen.leadTimeDays} ${text.days}`,
    `${text.matrixFreshness}: ${text[chosen.freshness.labelKey]} (${text.staleHint(chosen.freshness.age)})`,
    `${text.matrixExpiry}: ${text[chosen.expiry.labelKey]}`,
    '',
    `${text.recommendationWhy}:`,
    ...reasons.map((reason) => `- ${reason}`),
    '',
    `${text.recommendationWatch}:`,
    ...(watchouts.length ? watchouts.map((item) => `- ${item}`) : [`- ${locale === 'ko' ? '현재 즉시 대응이 필요한 경고는 없습니다.' : 'No immediate blockers are flagged.'}`]),
    '',
    `${text.shortlistRationale}: ${state.ui.shortlistRationale || text.unknown}`,
    `${text.savedAt}: ${state.shortlist?.savedAt ? formatDate(state.shortlist.savedAt, locale) : text.unknown}`,
  ];

  return lines.join('\n');
}

export function saveState(storage, state) {
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadState(storage, browserLocale) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultState(browserLocale);
    }
    return mergeState(JSON.parse(raw), browserLocale);
  } catch {
    return createDefaultState(browserLocale);
  }
}

export function applyPreset(state, presetKey) {
  const preset = PRESETS[presetKey] || PRESETS.balanced;
  state.settings.preset = presetKey in PRESETS ? presetKey : 'balanced';
  state.settings.weights = deepClone(preset.weights);
  return state;
}

export function resetWorkspace(storage, browserLocale) {
  storage.removeItem(STORAGE_KEY);
  return createDefaultState(browserLocale);
}

export function upsertQuote(state, quote) {
  const existingIndex = state.quotes.findIndex((item) => item.id === quote.id);
  if (existingIndex >= 0) {
    state.quotes.splice(existingIndex, 1, quote);
  } else {
    state.quotes.push(quote);
  }
  state.history.push({
    vendor: quote.vendor,
    category: quote.category,
    price: quote.price,
    updatedAt: quote.updatedAt,
    outcome: 'manual update',
  });
  state.ui.selectedVendorId = quote.id;
  return state;
}

export function createQuoteId(vendor) {
  return vendor.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 24) || `quote-${Date.now()}`;
}
