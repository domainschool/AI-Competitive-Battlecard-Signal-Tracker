import { useCallback, useReducer } from 'react';
import { INITIAL_COMPETITORS, SIMULATED_SHIFTS } from '../data/mockBattlecards';
import type {
  ActiveTab,
  BattlecardItem,
  BattlecardStoreState,
  MaterialityFilter,
  ToastMessage,
  UserRole,
  VerificationStatus,
} from '../types/battlecard';

type Action =
  | { type: 'SELECT_COMPETITOR'; competitorId: string }
  | { type: 'SET_TAB'; tab: ActiveTab }
  | { type: 'SET_ROLE'; role: UserRole }
  | { type: 'SET_FILTER'; filter: MaterialityFilter }
  | { type: 'SET_SEARCH'; query: string }
  | { type: 'OPEN_EVIDENCE'; evidenceId: string | null }
  | { type: 'DISMISS_SHIFT_BANNER' }
  | { type: 'SIMULATE_SHIFT' }
  | {
      type: 'UPDATE_CARD_STATUS';
      competitorId: string;
      itemId: string;
      status: VerificationStatus;
      clearDiff?: boolean;
    }
  | {
      type: 'EDIT_CARD_CONTENT';
      competitorId: string;
      itemId: string;
      title: string;
      body: string;
      talkTrack: string;
    }
  | { type: 'DISMISS_DIFF'; competitorId: string; itemId: string }
  | { type: 'PUSH_TOAST'; toast: ToastMessage }
  | { type: 'REMOVE_TOAST'; id: string };

const INITIAL_STATE: BattlecardStoreState = {
  competitors: INITIAL_COMPETITORS,
  activeCompetitorId: INITIAL_COMPETITORS[0].id,
  activeTab: 'battlecard',
  role: 'rep',
  materialityFilter: 'all',
  searchQuery: '',
  selectedEvidenceId: null,
  simulationCursor: 0,
  activeShiftBanner: null,
  toasts: [],
};

function formatNow(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `2026-12-22 ${hh}:${mm} EST`;
}

function reducer(state: BattlecardStoreState, action: Action): BattlecardStoreState {
  switch (action.type) {
    case 'SELECT_COMPETITOR':
      return {
        ...state,
        activeCompetitorId: action.competitorId,
        selectedEvidenceId: null,
      };
    case 'SET_TAB':
      return { ...state, activeTab: action.tab };
    case 'SET_ROLE':
      return { ...state, role: action.role };
    case 'SET_FILTER':
      return { ...state, materialityFilter: action.filter };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.query };
    case 'OPEN_EVIDENCE':
      return { ...state, selectedEvidenceId: action.evidenceId };
    case 'DISMISS_SHIFT_BANNER':
      return { ...state, activeShiftBanner: null };
    case 'SIMULATE_SHIFT': {
      const template = SIMULATED_SHIFTS[state.simulationCursor % SIMULATED_SHIFTS.length];
      const timestamp = formatNow();
      const signalId = `${template.id}-${state.simulationCursor + 1}`;

      const newEvidence = {
        ...template.evidence,
        ingestedAt: timestamp,
      };

      const newSignal = {
        ...template.signal,
        id: signalId,
        detectedAt: timestamp,
        isSimulated: true,
      };

      const competitors = state.competitors.map((comp) => {
        if (comp.id !== template.competitorId) return comp;

        const hasEvidence = comp.evidence.some((e) => e.id === newEvidence.id);
        const evidence = hasEvidence ? comp.evidence : [newEvidence, ...comp.evidence];

        const battlecardItems: BattlecardItem[] = comp.battlecardItems.map((item) => {
          const update = template.updates.find((u) => u.itemId === item.id);
          if (!update) return item;

          const sourceIds = item.sourceIds.includes(update.newSourceId)
            ? item.sourceIds
            : [update.newSourceId, ...item.sourceIds];

          return {
            ...item,
            title: update.title ?? item.title,
            body: update.body,
            talkTrack: update.talkTrack,
            buyerImpact: update.buyerImpact,
            materialityScore: update.materialityScore,
            status: update.status,
            sourceIds,
            updatedAt: '2026-12-22',
            diff: {
              previousText: item.talkTrack,
              nextText: update.talkTrack,
              reason: update.reason,
              detectedAt: timestamp,
              signalId,
              materialityScore: update.materialityScore,
            },
          };
        });

        return {
          ...comp,
          lastUpdated: timestamp,
          evidence,
          signals: [newSignal, ...comp.signals],
          battlecardItems,
        };
      });

      const toast: ToastMessage = {
        id: `toast-sim-${Date.now()}`,
        title: `Market Shift Detected (${template.signal.materialityScore}/10)`,
        description: `${template.label} applied — ${template.updates.length} battlecard section${
          template.updates.length > 1 ? 's' : ''
        } diffed.`,
        tone: 'warning',
      };

      return {
        ...state,
        competitors,
        activeCompetitorId: template.competitorId,
        activeTab: 'battlecard',
        simulationCursor: state.simulationCursor + 1,
        activeShiftBanner: {
          signalId,
          competitorId: template.competitorId,
          title: template.signal.title,
          materialityScore: template.signal.materialityScore,
          affectedCount: template.updates.length,
        },
        toasts: [...state.toasts.slice(-2), toast],
      };
    }
    case 'UPDATE_CARD_STATUS': {
      const competitors = state.competitors.map((comp) => {
        if (comp.id !== action.competitorId) return comp;
        return {
          ...comp,
          lastUpdated: formatNow(),
          battlecardItems: comp.battlecardItems.map((item) => {
            if (item.id !== action.itemId) return item;
            return {
              ...item,
              status: action.status,
              diff: action.clearDiff ? undefined : item.diff,
            };
          }),
        };
      });
      return { ...state, competitors };
    }
    case 'EDIT_CARD_CONTENT': {
      const competitors = state.competitors.map((comp) => {
        if (comp.id !== action.competitorId) return comp;
        return {
          ...comp,
          lastUpdated: formatNow(),
          battlecardItems: comp.battlecardItems.map((item) => {
            if (item.id !== action.itemId) return item;
            return {
              ...item,
              title: action.title,
              body: action.body,
              talkTrack: action.talkTrack,
              updatedAt: '2026-12-22',
              status: state.role === 'pmm' ? item.status : 'needs_review',
            };
          }),
        };
      });
      return { ...state, competitors };
    }
    case 'DISMISS_DIFF': {
      const competitors = state.competitors.map((comp) => {
        if (comp.id !== action.competitorId) return comp;
        return {
          ...comp,
          battlecardItems: comp.battlecardItems.map((item) =>
            item.id === action.itemId ? { ...item, diff: undefined } : item
          ),
        };
      });
      return { ...state, competitors };
    }
    case 'PUSH_TOAST':
      return { ...state, toasts: [...state.toasts.slice(-2), action.toast] };
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) };
    default:
      return state;
  }
}

export function useBattlecardStore() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const pushToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    dispatch({ type: 'PUSH_TOAST', toast: { ...toast, id } });
    window.setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', id });
    }, 3400);
  }, []);

  const removeToast = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_TOAST', id });
  }, []);

  const activeCompetitor =
    state.competitors.find((c) => c.id === state.activeCompetitorId) ?? state.competitors[0];

  const selectedEvidence = state.selectedEvidenceId
    ? activeCompetitor.evidence.find((e) => e.id === state.selectedEvidenceId) ??
      state.competitors
        .flatMap((c) => c.evidence)
        .find((e) => e.id === state.selectedEvidenceId) ??
      null
    : null;

  return {
    state,
    activeCompetitor,
    selectedEvidence,
    dispatch,
    pushToast,
    removeToast,
  };
}

