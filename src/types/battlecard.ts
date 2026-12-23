export type SignalCategory = 'Noise' | 'Tactical Shift' | 'Material Market Shift';

export type VerificationStatus = 'verified' | 'needs_review' | 'pending_approval';

export type UserRole = 'rep' | 'pmm';

export type MaterialityFilter = 'all' | 'material_only' | 'needs_review';

export type ActiveTab = 'battlecard' | 'signals' | 'comparison';

export type SourceType = 'g2_review' | 'capterra_review' | 'sec_filing' | 'pricing_page' | 'changelog';

export type BattlecardSectionKey =
  | 'quick_dismiss'
  | 'landmine_questions'
  | 'why_we_win'
  | 'pricing_deltas'
  | 'trap_objections';

export interface EvidenceSource {
  id: string;
  chipLabel: string;
  sourceType: SourceType;
  sourceName: string;
  date: string;
  ingestedAt: string;
  groundingStatus: 'grounded' | 'unverified';
  excerpt: string;
  metadata: {
    rating?: number;
    reviewerRole?: string;
    pros?: string;
    cons?: string;
    filingForm?: string;
    urlLabel?: string;
  };
}

export interface SemanticDiff {
  previousText: string;
  nextText: string;
  reason: string;
  detectedAt: string;
  signalId: string;
  materialityScore: number;
}

export interface BattlecardItem {
  id: string;
  section: BattlecardSectionKey;
  title: string;
  body: string;
  talkTrack: string;
  buyerImpact?: string;
  status: VerificationStatus;
  materialityScore: number;
  sourceIds: string[];
  updatedAt: string;
  diff?: SemanticDiff;
}

export interface CompetitorSignal {
  id: string;
  competitorId: string;
  title: string;
  summary: string;
  soWhat: string;
  materialityScore: number;
  signalCategory: SignalCategory;
  sourceIds: string[];
  detectedAt: string;
  affectedSections: BattlecardSectionKey[];
  isSimulated?: boolean;
}

export interface PricingTier {
  name: string;
  priceMonthly: string;
  billingNote: string;
  highlights: string[];
  hiddenCatch?: string;
}

export interface ReviewTheme {
  theme: string;
  mentions: number;
  severity: 'high' | 'medium' | 'low';
  sampleSourceId: string;
}

export interface CompetitorProfile {
  id: string;
  name: string;
  tagline: string;
  hq: string;
  publicTicker?: string;
  threatLevel: 'High' | 'Medium' | 'Elevated';
  lastUpdated: string;
  winRateAgainst: string;
  pricingTiers: PricingTier[];
  reviewThemes: ReviewTheme[];
  battlecardItems: BattlecardItem[];
  signals: CompetitorSignal[];
  evidence: EvidenceSource[];
}

export interface SimulatedShiftTemplate {
  id: string;
  label: string;
  competitorId: string;
  signal: Omit<CompetitorSignal, 'id' | 'detectedAt' | 'isSimulated'>;
  evidence: Omit<EvidenceSource, 'ingestedAt'>;
  updates: Array<{
    itemId: string;
    title?: string;
    body: string;
    talkTrack: string;
    buyerImpact: string;
    materialityScore: number;
    newSourceId: string;
    reason: string;
    status: VerificationStatus;
  }>;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'info' | 'success' | 'warning';
}

export interface BattlecardStoreState {
  competitors: CompetitorProfile[];
  activeCompetitorId: string;
  activeTab: ActiveTab;
  role: UserRole;
  materialityFilter: MaterialityFilter;
  searchQuery: string;
  selectedEvidenceId: string | null;
  simulationCursor: number;
  activeShiftBanner: {
    signalId: string;
    competitorId: string;
    title: string;
    materialityScore: number;
    affectedCount: number;
  } | null;
  toasts: ToastMessage[];
}

