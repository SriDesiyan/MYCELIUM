/**
 * MYCELIUM — Core Shared Types
 * ─────────────────────────────────────────────────────────────────────────────
 * Foundation types used across all 16 intelligence modules.
 *
 * Design Principle: Every analytical result must be traceable to source
 * evidence. No claim is ever made with absolute certainty. Instead, MYCELIUM
 * represents associations, evidence strength, and alternative explanations.
 */

// ─── Identifiers ─────────────────────────────────────────────────────────────

/** Branded UUID string for type safety */
export type ID = string;

/** ISO-8601 timestamp string */
export type ISOTimestamp = string;

// ─── Evidence Confidence ─────────────────────────────────────────────────────

/**
 * Confidence level for any association or analytical conclusion.
 * MYCELIUM NEVER asserts definitive identity — only evidence weight.
 */
export enum ConfidenceLevel {
  SPECULATIVE = 'SPECULATIVE',    // <20%: Weak signal, requires investigation
  LOW = 'LOW',                    // 20–40%: Possible association
  MODERATE = 'MODERATE',         // 40–65%: Corroborated but incomplete
  HIGH = 'HIGH',                  // 65–80%: Multiple independent sources
  VERY_HIGH = 'VERY_HIGH',        // 80–95%: Strong corroboration, minimal contradiction
  VERIFIED = 'VERIFIED',          // Investigator-verified association
}

/** Numeric confidence score 0.0 – 1.0 */
export type ConfidenceScore = number;

// ─── Verification Status ──────────────────────────────────────────────────────

/**
 * Human investigator verification status.
 * Algorithmic conclusions are PENDING until an investigator acts.
 */
export enum VerificationStatus {
  PENDING_REVIEW = 'PENDING_REVIEW',        // Awaiting investigator review
  UNDER_INVESTIGATION = 'UNDER_INVESTIGATION',
  CONFIRMED = 'CONFIRMED',                  // Investigator confirmed
  REFUTED = 'REFUTED',                      // Investigator refuted
  INCONCLUSIVE = 'INCONCLUSIVE',            // Insufficient evidence to decide
  REQUIRES_MORE_EVIDENCE = 'REQUIRES_MORE_EVIDENCE',
}

// ─── Processing State ─────────────────────────────────────────────────────────

export enum ProcessingStatus {
  RAW = 'RAW',                    // Ingested, not yet processed
  NORMALIZING = 'NORMALIZING',    // Normalization in progress
  NORMALIZED = 'NORMALIZED',      // Schema normalized
  CORRELATING = 'CORRELATING',    // Correlation engine running
  CORRELATED = 'CORRELATED',      // Correlated with existing entities
  GATED = 'GATED',                // Passed sufficiency gate
  GATE_FAILED = 'GATE_FAILED',    // Failed sufficiency gate
  COMPLETE = 'COMPLETE',          // Fully processed
  ERROR = 'ERROR',                // Processing error
}

// ─── Classification ───────────────────────────────────────────────────────────

export enum ClassificationLevel {
  UNCLASSIFIED = 'UNCLASSIFIED',
  RESTRICTED = 'RESTRICTED',
  CONFIDENTIAL = 'CONFIDENTIAL',
  SECRET = 'SECRET',
}

// ─── Provenance ───────────────────────────────────────────────────────────────

/**
 * Processing history entry — immutable log of every transformation
 * applied to a piece of evidence or analytical object.
 */
export interface ProcessingEvent {
  timestamp: ISOTimestamp;
  stage: string;              // e.g. 'normalization', 'entity_resolution'
  actor: 'SYSTEM' | 'INVESTIGATOR' | 'ALGORITHM';
  actorId?: string;
  description: string;
  metadata?: Record<string, unknown>;
}

/** Reference back to the original raw evidence artifact */
export interface SourceReference {
  evidenceId: ID;
  evidenceType: string;
  rawPath?: string;           // Path within the original artifact
  byteOffset?: number;        // Specific byte position in original file
  pageNumber?: number;        // For document-based evidence
  timestamp?: ISOTimestamp;   // When within the source
  excerpt?: string;           // Short verbatim excerpt for context
}

/** Investigator annotation attached to any domain object */
export interface InvestigatorNote {
  id: ID;
  authorId: string;
  authorName: string;
  timestamp: ISOTimestamp;
  content: string;
  isPrivate: boolean;
  tags: string[];
}

/** Audit history entry for any field change */
export interface AuditEntry {
  id: ID;
  timestamp: ISOTimestamp;
  actorId: string;
  actorName: string;
  actorType: 'INVESTIGATOR' | 'SYSTEM' | 'ALGORITHM';
  action: string;
  field?: string;
  previousValue?: unknown;
  newValue?: unknown;
  reason?: string;
}

// ─── Supporting/Contradicting Evidence ────────────────────────────────────────

/**
 * Core MYCELIUM principle: Every association carries both
 * supporting and contradicting evidence explicitly.
 */
export interface EvidenceWeighting {
  supportingEvidence: SourceReference[];
  contradictingEvidence: SourceReference[];
  alternativeExplanations: string[];
  caveats: string[];
  lastEvaluated: ISOTimestamp;
}

// ─── Geo ─────────────────────────────────────────────────────────────────────

export interface GeoCoordinate {
  lat: number;
  lng: number;
  accuracy?: number;          // meters
  source?: string;
}

// ─── Tag / Label ──────────────────────────────────────────────────────────────

export interface Tag {
  key: string;
  value: string;
  source: 'INVESTIGATOR' | 'ALGORITHM' | 'IMPORT';
  confidence?: ConfidenceScore;
}
