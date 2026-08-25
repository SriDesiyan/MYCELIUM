/**
 * MYCELIUM — Hypothesis Domain Model
 * ─────────────────────────────────────────────────────────────────────────────
 * Analysis of Competing Hypotheses (ACH) engine types.
 *
 * Design based on:
 * - Richards Heuer's classic CIA ACH methodology
 * - Evidence Matrix Reasoning (EMR-ACH) from open-source implementation
 *
 * CRITICAL PRINCIPLE:
 * The ACH engine DELIBERATELY generates alternative explanations to
 * challenge the working hypothesis and prevent confirmation bias.
 * No hypothesis can be "confirmed" algorithmically — only evaluated
 * for evidential consistency by an investigator.
 */

import type {
  ID,
  ISOTimestamp,
  ConfidenceScore,
  VerificationStatus,
  SourceReference,
  InvestigatorNote,
  AuditEntry,
  Tag,
} from './common';

// ─── ACH Consistency Rating ───────────────────────────────────────────────────

/**
 * How consistent a piece of evidence is with a hypothesis.
 * Classic Heuer scale adapted from CIA methodology.
 */
export enum ConsistencyRating {
  VERY_INCONSISTENT = 'VERY_INCONSISTENT',  // Score: -2
  INCONSISTENT = 'INCONSISTENT',            // Score: -1
  NEUTRAL = 'NEUTRAL',                      // Score:  0 (doesn't distinguish)
  CONSISTENT = 'CONSISTENT',                // Score: +1
  VERY_CONSISTENT = 'VERY_CONSISTENT',       // Score: +2
  NOT_APPLICABLE = 'NOT_APPLICABLE',         // Evidence not relevant
}

/** Numeric weight of each rating */
export const CONSISTENCY_SCORES: Record<ConsistencyRating, number> = {
  [ConsistencyRating.VERY_INCONSISTENT]: -2,
  [ConsistencyRating.INCONSISTENT]: -1,
  [ConsistencyRating.NEUTRAL]: 0,
  [ConsistencyRating.CONSISTENT]: 1,
  [ConsistencyRating.VERY_CONSISTENT]: 2,
  [ConsistencyRating.NOT_APPLICABLE]: 0,
};

// ─── Evidence Item in ACH Matrix ──────────────────────────────────────────────

/**
 * A single evidence item evaluated across all hypotheses.
 * The "rows" in the classic ACH matrix.
 */
export interface ACHEvidenceItem {
  id: ID;
  hypothesisMatrixId: ID;

  description: string;                    // Plain-language description
  sourceReferences: SourceReference[];    // Traceable to raw evidence

  // Diagnostic value: Does this evidence DISTINGUISH between hypotheses?
  isDiagnostic: boolean;                  // True if relevant to hypothesis selection
  diagnosticWeight: number;              // 0.0–1.0: How diagnostic is this item?

  // Credibility of the evidence itself
  credibilityScore: ConfidenceScore;
  credibilityRationale?: string;

  // Per-hypothesis consistency ratings (keyed by hypothesis ID)
  ratings: Record<ID, ConsistencyRating>;

  addedBy: 'ALGORITHM' | 'INVESTIGATOR';
  addedAt: ISOTimestamp;
  investigatorNotes: InvestigatorNote[];
}

// ─── Hypothesis ────────────────────────────────────────────────────────────────

export enum HypothesisStatus {
  ACTIVE = 'ACTIVE',              // Being evaluated
  LEADING = 'LEADING',            // Currently least inconsistent
  SECONDARY = 'SECONDARY',        // Alternative that must not be dismissed
  ELIMINATED = 'ELIMINATED',      // Rejected by investigator (not algorithm)
  CONFIRMED = 'CONFIRMED',        // Investigator confirmed (with evidence)
  ARCHIVED = 'ARCHIVED',          // No longer under investigation
}

/**
 * A single investigative hypothesis.
 * MYCELIUM always maintains MULTIPLE hypotheses simultaneously,
 * forcing explicit consideration of alternative explanations.
 */
export interface Hypothesis {
  id: ID;
  hypothesisMatrixId: ID;

  title: string;
  description: string;
  status: HypothesisStatus;

  // Is this the "null hypothesis" or alternative explanation?
  isAlternativeExplanation: boolean;

  // ACH Computed Scores (auto-calculated from evidence matrix)
  totalInconsistencyScore: number;        // Lower = more consistent
  totalConsistencyScore: number;
  weightedScore: number;                  // Diagnostic-weighted score
  rank?: number;                          // 1 = least inconsistent

  // Sensitivity analysis
  isSensitiveToSingleEvidence: boolean;  // True if removing one item changes ranking

  // Investigator assessment
  investigatorAssessment?: string;
  verificationStatus: VerificationStatus;
  eliminationReason?: string;

  addedBy: 'ALGORITHM' | 'INVESTIGATOR';
  addedAt: ISOTimestamp;
  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

// ─── Alternative Explanation ───────────────────────────────────────────────────

/**
 * An explicit alternative explanation that challenges the working hypothesis.
 * Generated both algorithmically and by Red Team investigators.
 *
 * Example: "The shared Bitcoin address could indicate identity theft, not
 * the same actor operating multiple accounts."
 */
export interface AlternativeExplanation {
  id: ID;
  hypothesisMatrixId: ID;
  relatedHypothesisId?: ID;

  title: string;
  description: string;
  plausibilityScore: ConfidenceScore;     // How plausible is this alternative?

  // What evidence would DISPROVE this alternative?
  requiredFalsifyingEvidence: string[];

  // What investigation step would resolve this?
  recommendedInvestigationStep?: string;

  // Has this been addressed?
  isResolved: boolean;
  resolutionNotes?: string;
  resolvedAt?: ISOTimestamp;
  resolvedById?: string;

  generatedBy: 'RED_TEAM_PROTOCOL' | 'ALGORITHM' | 'INVESTIGATOR';
  addedAt: ISOTimestamp;
  investigatorNotes: InvestigatorNote[];
}

// ─── Hypothesis Matrix ─────────────────────────────────────────────────────────

/**
 * The complete ACH matrix for a specific investigative question.
 * Contains all hypotheses, evidence items, and computed rankings.
 */
export interface HypothesisMatrix {
  id: ID;
  caseId?: ID;
  leadId?: ID;

  title: string;
  question: string;                       // The precise investigative question

  hypotheses: Hypothesis[];
  evidenceItems: ACHEvidenceItem[];
  alternativeExplanations: AlternativeExplanation[];

  // Computed state
  leadingHypothesisId?: ID;
  lastRecalculatedAt?: ISOTimestamp;

  // Red Team status
  redTeamCompleted: boolean;
  redTeamCompletedAt?: ISOTimestamp;
  redTeamCompletedById?: string;

  // Gate status
  sufficientForAction: boolean;           // Has the sufficiency gate been cleared?
  gateResult?: SufficiencyGateResult;

  status: 'ACTIVE' | 'COMPLETE' | 'ARCHIVED';
  createdAt: ISOTimestamp;
  updatedAt: ISOTimestamp;

  createdById: string;
  auditHistory: AuditEntry[];
  tags: Tag[];
}

// ─── Evidence Sufficiency Gate ────────────────────────────────────────────────

export enum GateStatus {
  PASSED = 'PASSED',
  BLOCKED = 'BLOCKED',
  CONDITIONAL = 'CONDITIONAL',    // Passed with caveats
  NOT_EVALUATED = 'NOT_EVALUATED',
}

export interface SufficiencyGateRule {
  id: string;
  name: string;
  description: string;
  isRequired: boolean;            // Required vs. recommended
  isPassed: boolean;
  failureReason?: string;
  remediation?: string;           // What is needed to pass
}

/**
 * Result of the Meridian-inspired Evidence Sufficiency Gate evaluation.
 * BLOCKS analytical conclusions from proceeding if quality criteria are unmet.
 */
export interface SufficiencyGateResult {
  id: ID;
  subjectId: ID;                  // Entity, lead, or hypothesis evaluated
  subjectType: 'ENTITY' | 'LEAD' | 'HYPOTHESIS' | 'CASE';

  status: GateStatus;
  evaluatedAt: ISOTimestamp;
  evaluatedById?: string;         // System or investigator ID

  rules: SufficiencyGateRule[];

  // Summary counts
  passedRules: number;
  failedRules: number;
  conditionalRules: number;

  overallRationale: string;
  recommendedNextStep?: string;

  // Investigator override
  isOverridden: boolean;
  overrideReason?: string;
  overrideById?: string;
  overrideAt?: ISOTimestamp;

  auditHistory: AuditEntry[];
}
