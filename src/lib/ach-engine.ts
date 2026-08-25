/**
 * MYCELIUM — ACH (Analysis of Competing Hypotheses) Engine
 * ─────────────────────────────────────────────────────────────────────────────
 * Pure computation engine for hypothesis evaluation.
 * Implements the Heuer diagnostic inconsistency matrix algorithm.
 *
 * Adapted from:
 * - CIA Richards Heuer ACH methodology
 * - EMR-ACH Evidence Matrix Reasoning (MIT License, open-source)
 *
 * NO LLM CALLS in this module — pure deterministic scoring.
 * LLM assistance is handled in services/hypothesis/llm-assist.ts
 */

import type { ID } from '@/types/common';
import type {
  HypothesisMatrix,
  Hypothesis,
  ACHEvidenceItem,
  ConsistencyRating,
} from '@/types/hypothesis';
import { CONSISTENCY_SCORES } from '@/types/hypothesis';

// ─── Score Computation ────────────────────────────────────────────────────────

/**
 * Compute the raw inconsistency penalty for a hypothesis against all evidence.
 * Lower score = more consistent with evidence.
 *
 * Formula (Heuer adapted):
 * penalty(Hj) = Σ credibility_i × max(0, -rating(Ei, Hj))
 */
export function computeHypothesisInconsistencyScore(
  hypothesis: Hypothesis,
  evidenceItems: ACHEvidenceItem[]
): number {
  let totalInconsistency = 0;

  for (const item of evidenceItems) {
    if (!item.isDiagnostic) continue;

    const rating = item.ratings[hypothesis.id] ?? 'NEUTRAL';
    const rawScore = CONSISTENCY_SCORES[rating as ConsistencyRating] ?? 0;

    // Only count negative (inconsistent) evidence
    const inconsistency = Math.max(0, -rawScore);
    totalInconsistency += inconsistency * item.credibilityScore;
  }

  return Number(totalInconsistency.toFixed(4));
}

/**
 * Compute the weighted consistency score (considers positive evidence too).
 * Uses diagnostic weight to amplify high-quality distinguishing evidence.
 *
 * Formula:
 * score(Hj) = Σ diagnosticWeight_i × credibility_i × rating(Ei, Hj)
 */
export function computeHypothesisWeightedScore(
  hypothesis: Hypothesis,
  evidenceItems: ACHEvidenceItem[]
): number {
  let weightedScore = 0;

  for (const item of evidenceItems) {
    const rating = item.ratings[hypothesis.id] ?? 'NEUTRAL';
    const rawScore = CONSISTENCY_SCORES[rating as ConsistencyRating] ?? 0;
    const weight = item.isDiagnostic ? item.diagnosticWeight : 0.1;
    weightedScore += weight * item.credibilityScore * rawScore;
  }

  return Number(weightedScore.toFixed(4));
}

/**
 * Perform sensitivity analysis: check if the ranking changes when
 * the highest-weight evidence item is removed for each hypothesis.
 */
export function performSensitivityAnalysis(
  hypotheses: Hypothesis[],
  evidenceItems: ACHEvidenceItem[]
): Record<ID, boolean> {
  // Get original ranking
  const originalRanking = [...hypotheses].sort(
    (a, b) => a.totalInconsistencyScore - b.totalInconsistencyScore
  );
  const originalLeader = originalRanking[0]?.id;

  const sensitivityResults: Record<ID, boolean> = {};

  for (const hypothesis of hypotheses) {
    // Find the highest-weight diagnostic item with strong inconsistency for this hypothesis
    const impactItems = evidenceItems
      .filter(item => item.isDiagnostic)
      .sort((a, b) => {
        const ratingA = CONSISTENCY_SCORES[a.ratings[hypothesis.id] as ConsistencyRating] ?? 0;
        const ratingB = CONSISTENCY_SCORES[b.ratings[hypothesis.id] as ConsistencyRating] ?? 0;
        return Math.abs(ratingB) - Math.abs(ratingA);
      });

    if (impactItems.length === 0) {
      sensitivityResults[hypothesis.id] = false;
      continue;
    }

    // Remove top item and recompute
    const remainingItems = evidenceItems.filter(e => e.id !== impactItems[0].id);
    const recomputedScores = hypotheses.map(h => ({
      id: h.id,
      score: computeHypothesisInconsistencyScore(h, remainingItems),
    }));

    const newRanking = recomputedScores.sort((a, b) => a.score - b.score);
    const newLeader = newRanking[0]?.id;

    sensitivityResults[hypothesis.id] = newLeader !== originalLeader;
  }

  return sensitivityResults;
}

// ─── Matrix Recalculator ──────────────────────────────────────────────────────

/**
 * Full matrix recalculation.
 * Returns updated hypotheses with all scores and rankings.
 */
export function recalculateMatrix(matrix: HypothesisMatrix): {
  hypotheses: Hypothesis[];
  leadingHypothesisId: ID | undefined;
  sensitivity: Record<ID, boolean>;
} {
  const { hypotheses, evidenceItems } = matrix;

  // Step 1: Compute all scores
  const scoredHypotheses = hypotheses.map(h => ({
    ...h,
    totalInconsistencyScore: computeHypothesisInconsistencyScore(h, evidenceItems),
    totalConsistencyScore: evidenceItems.reduce((sum, item) => {
      const rating = CONSISTENCY_SCORES[item.ratings[h.id] as ConsistencyRating] ?? 0;
      return sum + Math.max(0, rating) * item.credibilityScore;
    }, 0),
    weightedScore: computeHypothesisWeightedScore(h, evidenceItems),
  }));

  // Step 2: Rank by inconsistency (lower = better)
  const ranked = [...scoredHypotheses].sort(
    (a, b) => a.totalInconsistencyScore - b.totalInconsistencyScore
  );

  const rankedHypotheses = scoredHypotheses.map(h => ({
    ...h,
    rank: ranked.findIndex(r => r.id === h.id) + 1,
  }));

  // Step 3: Sensitivity analysis
  const sensitivity = performSensitivityAnalysis(hypotheses, evidenceItems);

  // Apply sensitivity flags
  const finalHypotheses = rankedHypotheses.map(h => ({
    ...h,
    isSensitiveToSingleEvidence: sensitivity[h.id] ?? false,
  }));

  const leadingHypothesisId = ranked[0]?.id;

  return { hypotheses: finalHypotheses, leadingHypothesisId, sensitivity };
}

// ─── Default Alternative Explanations Generator ────────────────────────────────

/**
 * Generates standard alternative explanations for common investigative errors.
 * Based on the Meridian Red Team Protocol.
 *
 * In production, LLM assistance in services/hypothesis/llm-assist.ts
 * provides context-specific alternatives.
 */
export function generateStandardAlternativeExplanations(context: {
  hasSharedCryptoAddress: boolean;
  hasSharedUsername: boolean;
  hasSharedInfrastructure: boolean;
}): Array<{ title: string; description: string; plausibilityScore: number; requiredFalsifyingEvidence: string[] }> {
  const alternatives: Array<{
    title: string;
    description: string;
    plausibilityScore: number;
    requiredFalsifyingEvidence: string[];
  }> = [];

  if (context.hasSharedCryptoAddress) {
    alternatives.push({
      title: 'Identity Theft / Credential Compromise',
      description:
        'The shared cryptocurrency address may result from one party stealing or compromising ' +
        'another party\'s credentials, not the same actor operating multiple accounts.',
      plausibilityScore: 0.25,
      requiredFalsifyingEvidence: [
        'Evidence of simultaneous use of address from same device/IP',
        'Consistent communication style across accounts',
        'Temporal overlap of activity patterns',
      ],
    });

    alternatives.push({
      title: 'Shared Exchange Address (Custodial)',
      description:
        'Multiple unrelated users may share a deposit address at a custodial exchange ' +
        'if the exchange reuses deposit addresses across accounts.',
      plausibilityScore: 0.30,
      requiredFalsifyingEvidence: [
        'Confirmation that address is not an exchange hot wallet',
        'Direct P2P transaction evidence rather than exchange routing',
      ],
    });
  }

  if (context.hasSharedUsername) {
    alternatives.push({
      title: 'Username Spoofing / Impersonation',
      description:
        'The matching username may be an impersonation of an established vendor by ' +
        'a different actor attempting to attract their customer base.',
      plausibilityScore: 0.20,
      requiredFalsifyingEvidence: [
        'Consistent PGP key signature across all posts',
        'Consistent writing style analysis',
        'Account creation predates likely impersonation attempt',
      ],
    });
  }

  if (context.hasSharedInfrastructure) {
    alternatives.push({
      title: 'Shared Hosting Infrastructure',
      description:
        'Multiple unrelated actors may share the same hosting server, VPN exit node, ' +
        'or Tor guard node, creating false infrastructure links.',
      plausibilityScore: 0.35,
      requiredFalsifyingEvidence: [
        'Temporal correlation: concurrent access from same IP to both targets',
        'Evidence of direct communication between infrastructure operators',
        'Shared configuration files or directory structures',
      ],
    });
  }

  return alternatives;
}
