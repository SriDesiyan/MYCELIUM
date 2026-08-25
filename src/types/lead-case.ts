/**
 * MYCELIUM — Lead, Timeline & Case Types
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type {
  ID,
  ISOTimestamp,
  ConfidenceScore,
  ConfidenceLevel,
  VerificationStatus,
  SourceReference,
  InvestigatorNote,
  AuditEntry,
  GeoCoordinate,
  Tag,
} from './common';

// ─── Lead ─────────────────────────────────────────────────────────────────────

export enum LeadPriority {
  CRITICAL = 'CRITICAL',      // Immediate action required
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
  WATCH = 'WATCH',            // Monitoring, no action required yet
}

export enum LeadStatus {
  NEW = 'NEW',
  ASSIGNED = 'ASSIGNED',
  UNDER_INVESTIGATION = 'UNDER_INVESTIGATION',
  PENDING_WARRANT = 'PENDING_WARRANT',
  ACTIONED = 'ACTIONED',
  CLOSED_CONFIRMED = 'CLOSED_CONFIRMED',
  CLOSED_UNSUBSTANTIATED = 'CLOSED_UNSUBSTANTIATED',
  DEFERRED = 'DEFERRED',
}

export enum LeadType {
  SUSPECT_IDENTIFICATION = 'SUSPECT_IDENTIFICATION',
  FINANCIAL_FLOW = 'FINANCIAL_FLOW',
  DARKNET_OPERATION = 'DARKNET_OPERATION',
  PHYSICAL_DROP_LOCATION = 'PHYSICAL_DROP_LOCATION',
  COMMUNICATION_INTERCEPT = 'COMMUNICATION_INTERCEPT',
  SUPPLY_CHAIN = 'SUPPLY_CHAIN',
  MONEY_LAUNDERING = 'MONEY_LAUNDERING',
  CROSS_BORDER_TRAFFICKING = 'CROSS_BORDER_TRAFFICKING',
}

/**
 * A prioritized investigative lead generated from multi-signal correlation.
 *
 * A lead is an ALGORITHMIC SUGGESTION — it must be reviewed and
 * verified by an investigator before any action is taken.
 */
export interface Lead {
  id: ID;
  caseId?: ID;

  type: LeadType;
  priority: LeadPriority;
  status: LeadStatus;

  title: string;
  summary: string;

  // Priority scoring components (transparent to investigator)
  priorityScore: number;            // Composite 0.0–1.0
  priorityFactors: PriorityFactor[];

  // Evidence base
  relatedEntityIds: ID[];
  relatedEvidenceIds: ID[];
  relatedRelationshipIds: ID[];
  relatedHypothesisId?: ID;

  // Confidence
  overallConfidence: ConfidenceScore;
  overallConfidenceLevel: ConfidenceLevel;

  // Supporting vs contradicting
  supportingPoints: string[];
  contradictingPoints: string[];
  alternativeExplanations: string[];

  // Recommended actions
  recommendedInvestigationSteps: InvestigationStep[];
  informationGaps: string[];          // What evidence is missing

  // Sufficiency gate
  gateStatus?: string;
  gatePassed: boolean;

  // Assignment
  assignedToId?: string;
  assignedToName?: string;
  assignedAt?: ISOTimestamp;

  // Timestamps
  generatedAt: ISOTimestamp;
  dueDate?: ISOTimestamp;
  closedAt?: ISOTimestamp;
  closureNotes?: string;

  verificationStatus: VerificationStatus;
  investigatorNotes: InvestigatorNote[];
  auditHistory: AuditEntry[];
  tags: Tag[];
  createdAt: ISOTimestamp;
  updatedAt: ISOTimestamp;
}

export interface PriorityFactor {
  name: string;
  description: string;
  weight: number;                   // 0.0–1.0 contribution to overall score
  score: number;                   // Factor's score 0.0–1.0
  rationale: string;
}

export interface InvestigationStep {
  id: string;
  description: string;
  stepType: 'SURVEILLANCE' | 'WARRANT' | 'SUBPOENA' | 'INTERVIEW' | 'DATABASE_CHECK' | 'FINANCIAL_TRACE' | 'BLOCKCHAIN_ANALYSIS' | 'OTHER';
  priority: LeadPriority;
  estimatedImpact: string;
  isCompleted: boolean;
  completedAt?: ISOTimestamp;
  completedById?: string;
}

// ─── Timeline Event ────────────────────────────────────────────────────────────

export enum TimelineEventType {
  DRUG_LISTING_POSTED = 'DRUG_LISTING_POSTED',
  DRUG_LISTING_REMOVED = 'DRUG_LISTING_REMOVED',
  CRYPTO_TRANSACTION = 'CRYPTO_TRANSACTION',
  COMMUNICATION = 'COMMUNICATION',
  PHYSICAL_MOVEMENT = 'PHYSICAL_MOVEMENT',
  DARKWEB_ACTIVITY = 'DARKWEB_ACTIVITY',
  ENTITY_CREATED = 'ENTITY_CREATED',
  RELATIONSHIP_ESTABLISHED = 'RELATIONSHIP_ESTABLISHED',
  VENDOR_REGISTRATION = 'VENDOR_REGISTRATION',
  SUSPICIOUS_ACTIVITY = 'SUSPICIOUS_ACTIVITY',
  INVESTIGATOR_ACTION = 'INVESTIGATOR_ACTION',
  SYSTEM_EVENT = 'SYSTEM_EVENT',
}

/**
 * A temporal event in an investigation timeline.
 * Multiple events can be linked to form a behavioral pattern-of-life.
 */
export interface TimelineEvent {
  id: ID;
  caseId?: ID;
  entityId?: ID;

  type: TimelineEventType;
  title: string;
  description: string;

  // Temporal (may be uncertain)
  timestamp: ISOTimestamp;
  timestampConfidence: ConfidenceScore;
  timestampIsApproximate: boolean;
  timestampRangeStart?: ISOTimestamp;
  timestampRangeEnd?: ISOTimestamp;

  // Geospatial (if applicable)
  location?: GeoCoordinate;
  locationLabel?: string;
  locationConfidence?: ConfidenceScore;

  // Evidence
  sourceReferences: SourceReference[];

  // Behavioral
  isRecurring?: boolean;
  recurrencePattern?: string;     // e.g. "Every Tuesday, 18:00–22:00"

  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

// ─── Audit Event ─────────────────────────────────────────────────────────────

/**
 * An immutable audit log entry recording any system or investigator action.
 * These are appended to the Merkle tree for chain of custody.
 */
export interface AuditEvent {
  id: ID;
  caseId?: ID;
  entityId?: ID;
  evidenceId?: ID;
  leadId?: ID;

  timestamp: ISOTimestamp;
  actorType: 'INVESTIGATOR' | 'SYSTEM' | 'ALGORITHM' | 'EXTERNAL_SYSTEM';
  actorId: string;
  actorName?: string;

  action: string;                 // e.g. 'entity.verification.confirmed'
  category: AuditCategory;
  description: string;

  // State change
  previousState?: Record<string, unknown>;
  newState?: Record<string, unknown>;

  // Cryptographic
  contentHash?: string;           // Hash of the audit event content
  merklePosition?: number;        // Position in audit Merkle tree
  signature?: string;             // Ed25519 signature

  // Context
  ipAddress?: string;
  userAgent?: string;
  sessionId?: string;
}

export enum AuditCategory {
  EVIDENCE_INGESTION = 'EVIDENCE_INGESTION',
  EVIDENCE_MODIFICATION = 'EVIDENCE_MODIFICATION',
  ENTITY_RESOLUTION = 'ENTITY_RESOLUTION',
  ENTITY_MODIFICATION = 'ENTITY_MODIFICATION',
  HYPOTHESIS_EVALUATION = 'HYPOTHESIS_EVALUATION',
  LEAD_CREATION = 'LEAD_CREATION',
  LEAD_ACTIONED = 'LEAD_ACTIONED',
  VERIFICATION = 'VERIFICATION',
  CASE_MANAGEMENT = 'CASE_MANAGEMENT',
  CLASSIFICATION_CHANGE = 'CLASSIFICATION_CHANGE',
  EXPORT = 'EXPORT',
  ACCESS = 'ACCESS',
  SYSTEM = 'SYSTEM',
}

// ─── Case ─────────────────────────────────────────────────────────────────────

export enum CaseStatus {
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  CLOSED_SUCCESS = 'CLOSED_SUCCESS',
  CLOSED_INSUFFICIENT_EVIDENCE = 'CLOSED_INSUFFICIENT_EVIDENCE',
  REFERRED = 'REFERRED',
  CLASSIFIED = 'CLASSIFIED',
}

export enum CaseType {
  DRUG_TRAFFICKING = 'DRUG_TRAFFICKING',
  DARKNET_VENDOR = 'DARKNET_VENDOR',
  MONEY_LAUNDERING = 'MONEY_LAUNDERING',
  ORGANISED_CRIME = 'ORGANISED_CRIME',
  CROSS_BORDER_SMUGGLING = 'CROSS_BORDER_SMUGGLING',
  FINANCIAL_INVESTIGATION = 'FINANCIAL_INVESTIGATION',
  CYBER_ENABLED_DRUG_CRIME = 'CYBER_ENABLED_DRUG_CRIME',
}

/**
 * A MYCELIUM investigation case.
 * Aggregates all evidence, entities, leads, hypotheses, and timelines.
 */
export interface Case {
  id: ID;
  caseNumber: string;             // Official agency case number
  type: CaseType;
  status: CaseStatus;

  title: string;
  summary: string;
  classification: string;

  // Investigative team
  leadInvestigatorId: string;
  leadInvestigatorName: string;
  assignedInvestigatorIds: string[];

  // Linked objects
  entityIds: ID[];
  evidenceIds: ID[];
  leadIds: ID[];
  hypothesisMatrixIds: ID[];
  timelineEventIds: ID[];

  // Statistics (computed)
  stats: CaseStats;

  // Timestamps
  openedAt: ISOTimestamp;
  updatedAt: ISOTimestamp;
  closedAt?: ISOTimestamp;

  investigatorNotes: InvestigatorNote[];
  auditHistory: AuditEntry[];
  tags: Tag[];
}

export interface CaseStats {
  totalEvidence: number;
  processedEvidence: number;
  entitiesIdentified: number;
  entitiesVerified: number;
  activeLeads: number;
  criticalLeads: number;
  openHypotheses: number;
  evidenceStrengthAverage: number;
  lastActivityAt: ISOTimestamp;
}
