/**
 * MYCELIUM — Global Intelligence Store
 * ─────────────────────────────────────────────────────────────────────────────
 * Zustand store for all application state.
 * Sliced by domain module.
 */

import { create } from 'zustand';
import type { EvidenceArtifact } from '@/types/evidence';
import type { Entity } from '@/types/entity';
import type { Relationship } from '@/types/relationship';
import type { Lead } from '@/types/lead-case';
import type { HypothesisMatrix } from '@/types/hypothesis';
import {
  MOCK_EVIDENCE,
  MOCK_ENTITIES,
  MOCK_LEADS,
  MOCK_HYPOTHESIS_MATRIX,
  MOCK_CASE,
  MOCK_DASHBOARD_STATS,
} from '@/data/mock/fixtures';

// ─── State Shape ──────────────────────────────────────────────────────────────

interface MYCELIUMState {
  // ── Data ──
  evidence: EvidenceArtifact[];
  entities: Entity[];
  relationships: Relationship[];
  leads: Lead[];
  hypothesisMatrices: HypothesisMatrix[];
  activeCase: typeof MOCK_CASE;
  dashboardStats: typeof MOCK_DASHBOARD_STATS;

  // ── Selection ──
  selectedEntityId: string | null;
  selectedEvidenceId: string | null;
  selectedLeadId: string | null;
  selectedHypothesisMatrixId: string | null;

  // ── UI State ──
  activeModule: MYCELIUMModule;
  isLoading: boolean;
  globalSearchQuery: string;
  sidebarCollapsed: boolean;
  notifications: MYCELIUMNotification[];

  // ── Actions ──
  setActiveModule: (module: MYCELIUMModule) => void;
  selectEntity: (id: string | null) => void;
  selectEvidence: (id: string | null) => void;
  selectLead: (id: string | null) => void;
  selectHypothesisMatrix: (id: string | null) => void;
  setGlobalSearch: (query: string) => void;
  toggleSidebar: () => void;
  addNotification: (n: Omit<MYCELIUMNotification, 'id' | 'timestamp'>) => void;
  dismissNotification: (id: string) => void;
  loadMockData: () => void;
}

// ─── Module Definition ─────────────────────────────────────────────────────────

export type MYCELIUMModule =
  | 'command-center'
  | 'guided-investigation'
  | 'evidence'
  | 'entities'
  | 'graph'
  | 'blockchain'
  | 'darkweb'
  | 'temporal'
  | 'hypotheses'
  | 'leads'
  | 'cases'
  | 'provenance';

// ─── Notification ─────────────────────────────────────────────────────────────

export interface MYCELIUMNotification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'critical';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  relatedId?: string;
  relatedType?: string;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useMYCELIUM = create<MYCELIUMState>((set, get) => ({
  // Initial state — loaded with mock data
  evidence: MOCK_EVIDENCE,
  entities: MOCK_ENTITIES,
  relationships: [],
  leads: MOCK_LEADS,
  hypothesisMatrices: [MOCK_HYPOTHESIS_MATRIX],
  activeCase: MOCK_CASE,
  dashboardStats: MOCK_DASHBOARD_STATS,

  selectedEntityId: null,
  selectedEvidenceId: null,
  selectedLeadId: null,
  selectedHypothesisMatrixId: null,

  activeModule: 'command-center',
  isLoading: false,
  globalSearchQuery: '',
  sidebarCollapsed: false,
  notifications: [
    {
      id: 'notif-001',
      type: 'warning',
      title: 'Evidence Sufficiency Gate',
      message: 'Lead-001 (QuantumVend_01) awaiting investigator verification before action.',
      timestamp: new Date().toISOString(),
      isRead: false,
      relatedId: 'lead-001',
      relatedType: 'lead',
    },
    {
      id: 'notif-002',
      type: 'info',
      title: 'New Evidence Ingested',
      message: '3 new dark web listings ingested from TorMarket crawler.',
      timestamp: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
      isRead: false,
    },
    {
      id: 'notif-003',
      type: 'critical',
      title: 'ACH Red Team Required',
      message: 'Hypothesis matrix matrix-001 requires Red Team review before escalation.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      isRead: false,
      relatedId: 'matrix-001',
      relatedType: 'hypothesis',
    },
  ],

  setActiveModule: (module) => set({ activeModule: module }),

  selectEntity: (id) => set({
    selectedEntityId: id,
    activeModule: id ? 'entities' : get().activeModule,
  }),

  selectEvidence: (id) => set({
    selectedEvidenceId: id,
    activeModule: id ? 'evidence' : get().activeModule,
  }),

  selectLead: (id) => set({
    selectedLeadId: id,
    activeModule: id ? 'leads' : get().activeModule,
  }),

  selectHypothesisMatrix: (id) => set({
    selectedHypothesisMatrixId: id,
    activeModule: id ? 'hypotheses' : get().activeModule,
  }),

  setGlobalSearch: (query) => set({ globalSearchQuery: query }),

  toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  addNotification: (n) => set(state => ({
    notifications: [
      {
        ...n,
        id: `notif-${Date.now()}`,
        timestamp: new Date().toISOString(),
        isRead: false,
      },
      ...state.notifications,
    ],
  })),

  dismissNotification: (id) => set(state => ({
    notifications: state.notifications.map(n =>
      n.id === id ? { ...n, isRead: true } : n
    ),
  })),

  loadMockData: () => set({
    evidence: MOCK_EVIDENCE,
    entities: MOCK_ENTITIES,
    leads: MOCK_LEADS,
    hypothesisMatrices: [MOCK_HYPOTHESIS_MATRIX],
  }),
}));

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectSelectedEntity = (state: MYCELIUMState) =>
  state.entities.find(e => e.id === state.selectedEntityId);

export const selectSelectedEvidence = (state: MYCELIUMState) =>
  state.evidence.find(e => e.id === state.selectedEvidenceId);

export const selectSelectedLead = (state: MYCELIUMState) =>
  state.leads.find(l => l.id === state.selectedLeadId);

export const selectUnreadNotificationCount = (state: MYCELIUMState) =>
  state.notifications.filter(n => !n.isRead).length;

export const selectActiveLeads = (state: MYCELIUMState) =>
  state.leads.filter(l => l.status !== 'CLOSED_CONFIRMED' && l.status !== 'CLOSED_UNSUBSTANTIATED');

export const selectCriticalLeads = (state: MYCELIUMState) =>
  state.leads.filter(l => l.priority === 'CRITICAL');
