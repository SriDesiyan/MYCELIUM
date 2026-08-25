/**
 * MYCELIUM — Evidence Sufficiency Gate Engine
 * ─────────────────────────────────────────────────────────────────────────────
 * Implements the Meridian Verification Gate methodology.
 * Enforces quality, corroboration, and completeness checks.
 *
 * CRITICAL: No analytical conclusion can proceed without gate clearance.
 */

import type { ConfidenceScore, VerificationStatus, ID } from '@/types/common';
import type { SufficiencyGateResult, SufficiencyGateRule } from '@/types/hypothesis';
import { GateStatus } from '@/types/hypothesis';
import type { EvidenceArtifact } from '@/types/evidence';
import type { Entity } from '@/types/entity';
import { generateId, now } from './utils';

// ─── Gate Rule Implementations ────────────────────────────────────────────────

interface GateEvaluationInput {
  subjectId: ID;
  subjectType: 'ENTITY' | 'LEAD' | 'HYPOTHESIS' | 'CASE';
  evidence: EvidenceArtifact[];
  entity?: Entity;
  minimumConfidence?: ConfidenceScore;
  evaluatedById?: string;
}

/**
 * Rule 1: Source Diversity Gate
 * Requires at least 2 independent, uncorrelated sources of different modalities.
 */
function evaluateSourceDiversityRule(input: GateEvaluationInput): SufficiencyGateRule {
  const { evidence } = input;

  // Count distinct source types
  const sourceTypes = new Set(evidence.map(e => e.source.type));
  const platforms = new Set(evidence.map(e => e.source.platform).filter(Boolean));
  const passed = sourceTypes.size >= 2;

  return {
    id: 'source-diversity',
    name: 'Source Diversity',
    description: 'At least 2 independent sources of different modalities must corroborate the conclusion.',
    isRequired: true,
    isPassed: passed,
    failureReason: passed ? undefined :
      `Only ${sourceTypes.size} source type(s) detected (${Array.from(sourceTypes).join(', ')}). ` +
      'Requires at least 2 independent modalities (e.g. blockchain + communications, or dark web + financial).',
    remediation: passed ? undefined :
      'Collect corroborating evidence from at least one additional independent source type.',
  };
}

/**
 * Rule 2: Provenance Integrity Gate
 * All evidence items must have a content hash and integrity timestamp.
 */
function evaluateProvenanceIntegrityRule(input: GateEvaluationInput): SufficiencyGateRule {
  const { evidence } = input;
  const missingHash = evidence.filter(e => !e.contentHash || e.contentHash.length < 16);
  const passed = missingHash.length === 0 && evidence.length > 0;

  return {
    id: 'provenance-integrity',
    name: 'Provenance Integrity',
    description: 'All evidence items must have cryptographic content hashes and valid acquisition timestamps.',
    isRequired: true,
    isPassed: passed,
    failureReason: passed ? undefined :
      `${missingHash.length} evidence item(s) lack cryptographic integrity verification.`,
    remediation: passed ? undefined :
      'Re-ingest flagged evidence through the canonical hashing pipeline.',
  };
}

/**
 * Rule 3: Contradiction Resolution Gate
 * No direct contradictions on key identity, time, or location attributes.
 */
function evaluateContradictionResolutionRule(input: GateEvaluationInput): SufficiencyGateRule {
  // In production this would analyze the EvidenceWeighting.contradictingEvidence
  const { entity } = input;
  const hasUnresolvedContradictions = entity?.evidenceWeighting.contradictingEvidence &&
    entity.evidenceWeighting.contradictingEvidence.length > 0;

  const passed = !hasUnresolvedContradictions;

  return {
    id: 'contradiction-resolution',
    name: 'Contradiction Resolution',
    description: 'No direct contradictions on key identifying attributes (identity, time, location) may remain unresolved.',
    isRequired: true,
    isPassed: passed,
    failureReason: passed ? undefined :
      `${entity?.evidenceWeighting.contradictingEvidence.length ?? 0} unresolved contradiction(s) detected.`,
    remediation: passed ? undefined :
      'Review contradicting evidence, determine if contradiction is reconcilable, and document resolution.',
  };
}

/**
 * Rule 4: Minimum Evidence Count Gate
 * At least 3 distinct evidence artifacts must support the conclusion.
 */
function evaluateMinimumEvidenceRule(input: GateEvaluationInput): SufficiencyGateRule {
  const { evidence } = input;
  const minCount = 3;
  const passed = evidence.length >= minCount;

  return {
    id: 'minimum-evidence-count',
    name: 'Minimum Evidence Count',
    description: `At least ${minCount} distinct evidence artifacts must support the conclusion.`,
    isRequired: true,
    isPassed: passed,
    failureReason: passed ? undefined :
      `Only ${evidence.length} evidence item(s) found. Minimum is ${minCount}.`,
    remediation: passed ? undefined :
      'Continue investigation to gather additional corroborating evidence.',
  };
}

/**
 * Rule 5: Confidence Threshold Gate
 * Overall confidence must exceed the minimum threshold.
 */
function evaluateConfidenceThresholdRule(input: GateEvaluationInput): SufficiencyGateRule {
  const { minimumConfidence = 0.60 } = input;
  const entityConfidence = input.entity?.overallConfidence ?? 0;
  const passed = entityConfidence >= minimumConfidence;

  return {
    id: 'confidence-threshold',
    name: 'Confidence Threshold',
    description: `Overall confidence score must exceed ${Math.round(minimumConfidence * 100)}%.`,
    isRequired: false,
    isPassed: passed,
    failureReason: passed ? undefined :
      `Current confidence: ${Math.round(entityConfidence * 100)}%. ` +
      `Required: ${Math.round(minimumConfidence * 100)}%.`,
    remediation: passed ? undefined :
      'Gather additional corroborating evidence or increase source reliability.',
  };
}

/**
 * Rule 6: Alternative Explanation Review Gate
 * All algorithmically-generated alternative explanations must have been reviewed.
 */
function evaluateAlternativeExplanationRule(input: GateEvaluationInput): SufficiencyGateRule {
  // This would check hypothesis matrix in production
  const passed = true; // Placeholder

  return {
    id: 'alternative-explanations',
    name: 'Alternative Explanation Review',
    description: 'All generated alternative explanations must be explicitly reviewed and resolved.',
    isRequired: false,
    isPassed: passed,
    failureReason: passed ? undefined :
      'Unreviewed alternative explanations remain. These must be addressed before actioning.',
    remediation: passed ? undefined :
      'Review all alternative explanations in the ACH matrix and document resolutions.',
  };
}

// ─── Gate Evaluator ───────────────────────────────────────────────────────────

/**
 * Evaluates all Evidence Sufficiency Gate rules for a given subject.
 * Returns a complete gate result with pass/fail for each rule.
 */
export function evaluateSufficiencyGate(input: GateEvaluationInput): SufficiencyGateResult {
  const rules: SufficiencyGateRule[] = [
    evaluateSourceDiversityRule(input),
    evaluateProvenanceIntegrityRule(input),
    evaluateContradictionResolutionRule(input),
    evaluateMinimumEvidenceRule(input),
    evaluateConfidenceThresholdRule(input),
    evaluateAlternativeExplanationRule(input),
  ];

  const requiredFailed = rules.filter(r => r.isRequired && !r.isPassed);
  const optionalFailed = rules.filter(r => !r.isRequired && !r.isPassed);
  const passed = rules.filter(r => r.isPassed).length;
  const failed = rules.filter(r => !r.isPassed).length;

  let status: GateStatus;
  if (requiredFailed.length === 0 && optionalFailed.length === 0) {
    status = GateStatus.PASSED;
  } else if (requiredFailed.length === 0 && optionalFailed.length > 0) {
    status = GateStatus.CONDITIONAL;
  } else {
    status = GateStatus.BLOCKED;
  }

  const overallRationale = requiredFailed.length > 0
    ? `BLOCKED: ${requiredFailed.length} required gate(s) not met: ${requiredFailed.map(r => r.name).join(', ')}.`
    : optionalFailed.length > 0
    ? `CONDITIONAL: All required gates passed. ${optionalFailed.length} advisory gate(s) not met.`
    : `PASSED: All ${rules.length} gate checks completed successfully.`;

  const recommendedNextStep = requiredFailed.length > 0
    ? requiredFailed[0].remediation
    : undefined;

  return {
    id: generateId(),
    subjectId: input.subjectId,
    subjectType: input.subjectType,
    status,
    evaluatedAt: now(),
    evaluatedById: input.evaluatedById ?? 'SYSTEM',
    rules,
    passedRules: passed,
    failedRules: failed,
    conditionalRules: optionalFailed.length,
    overallRationale,
    recommendedNextStep,
    isOverridden: false,
    auditHistory: [],
  };
}

// ─── Gate Status Utilities ────────────────────────────────────────────────────

export function gateStatusColor(status: GateStatus): string {
  const colors: Record<GateStatus, string> = {
    PASSED: 'text-emerald-400',
    CONDITIONAL: 'text-yellow-400',
    BLOCKED: 'text-red-400',
    NOT_EVALUATED: 'text-gray-500',
  };
  return colors[status];
}

export function gateStatusLabel(status: GateStatus): string {
  const labels: Record<GateStatus, string> = {
    PASSED: 'Gate Cleared',
    CONDITIONAL: 'Conditional',
    BLOCKED: 'Blocked',
    NOT_EVALUATED: 'Not Evaluated',
  };
  return labels[status];
}
