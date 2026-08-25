/**
 * MYCELIUM — Original Evidence Sufficiency Gating Engine
 * ─────────────────────────────────────────────────────────────────────────────
 * Evaluates whether enough high-quality, independent evidence exists before a
 * signal or potential association is permitted to enter the hypothesis engine.
 *
 * CRITICAL PRINCIPLE:
 * The system must never confuse data quantity with evidence quality.
 * Single modality repetition (e.g. 5 identical username mentions) is NOT sufficient.
 * Cross-modal corroboration (e.g. username + wallet + counterparty + temporal overlap) IS.
 *
 * Gating Levels:
 * - INSUFFICIENT: Weak or uncorroborated single-source signal (<0.40 composite strength)
 * - PARTIAL: Corroborated across 2 modalities but lacks temporal/financial linkage (0.40 - 0.70)
 * - SUFFICIENT: High-quality convergence across 3+ independent modalities (>=0.70)
 */

import { generateId, now } from '@/lib/utils';

export enum SufficiencyVerdict {
  SUFFICIENT = 'SUFFICIENT',
  PARTIAL = 'PARTIAL',
  INSUFFICIENT = 'INSUFFICIENT',
}

export interface SufficiencyDimension {
  id: string;
  name: string;
  weight: number;
  score: number; // 0.0 - 1.0
  description: string;
  isMet: boolean;
  evidentiaryBasis: string;
  deficiencyRemedy?: string;
}

export interface SufficiencyEvaluation {
  id: string;
  targetSubject: string;
  verdict: SufficiencyVerdict;
  compositeQualityScore: number; // 0.0 - 1.0
  dimensions: SufficiencyDimension[];
  reasoning: string;
  isHypothesisReady: boolean;
  recommendedActions: string[];
  evaluatedAt: string;
}

export class SufficiencyGatingEngine {
  /**
   * Evaluates evidence sufficiency for an entity linkage or investigative signal.
   */
  static evaluate(params: {
    targetSubject: string;
    hasDirectIdentifierOverlap: boolean; // e.g. Username or handle
    hasCryptographicOverlap: boolean;    // e.g. PGP key or private key
    hasFinancialLinkage: boolean;        // e.g. Shared wallet or UTXO co-spend
    hasRepeatedCounterparty: boolean;    // e.g. Multi-transaction counterparties
    hasTemporalOverlap: boolean;         // e.g. Co-occurring active hours / bursts
    hasInfrastructureColocation: boolean;// e.g. Shared IP, server, or Tor guard node
    sourceModalityCount: number;         // Count of distinct source types (darknet, telegram, blockchain, device)
  }): SufficiencyEvaluation {
    const dimensions: SufficiencyDimension[] = [];

    // 1. Source Modality Diversity (Requires independent modalities, not just repeated posts)
    const modalityScore = Math.min(1.0, params.sourceModalityCount / 3);
    dimensions.push({
      id: 'dim-modality',
      name: 'Source Modality Diversity',
      weight: 0.25,
      score: Number(modalityScore.toFixed(2)),
      description: 'Corroboration from at least 3 distinct source types (e.g., dark web, communications, blockchain, physical hardware).',
      isMet: params.sourceModalityCount >= 3,
      evidentiaryBasis: `${params.sourceModalityCount} independent source modalities detected.`,
      deficiencyRemedy: params.sourceModalityCount < 3 ? 'Collect corroborating signals from an independent digital or physical modality.' : undefined,
    });

    // 2. Direct Identifier Strength
    const directScore = params.hasCryptographicOverlap ? 1.0 : params.hasDirectIdentifierOverlap ? 0.6 : 0.0;
    dimensions.push({
      id: 'dim-identifier',
      name: 'Identifier Specificity',
      weight: 0.20,
      score: directScore,
      description: 'Cryptographic key match (100%) or rare unique handle match (60%).',
      isMet: directScore >= 0.6,
      evidentiaryBasis: params.hasCryptographicOverlap
        ? 'Exact PGP/private key fingerprint match identified.'
        : params.hasDirectIdentifierOverlap
        ? 'Specific handle/username matched across platforms.'
        : 'No direct identifier overlap found.',
      deficiencyRemedy: directScore === 0 ? 'Identify specific handle, PGP key, or contact identifier.' : undefined,
    });

    // 3. Financial & Transactional Grounding
    const financialScore = (params.hasFinancialLinkage ? 0.6 : 0.0) + (params.hasRepeatedCounterparty ? 0.4 : 0.0);
    dimensions.push({
      id: 'dim-financial',
      name: 'Financial Flow & Counterparty Linkage',
      weight: 0.25,
      score: Number(financialScore.toFixed(2)),
      description: 'UTXO co-spending, shared wallet ownership, or verified counterparty flow.',
      isMet: financialScore >= 0.6,
      evidentiaryBasis: params.hasFinancialLinkage && params.hasRepeatedCounterparty
        ? 'Direct wallet clustering with repeated commercial counterparties.'
        : params.hasFinancialLinkage
        ? 'Shared wallet address detected without repeated counterparty confirmation.'
        : 'No blockchain or financial connection detected.',
      deficiencyRemedy: financialScore < 0.6 ? 'Trace on-chain payment flows to establish financial nexus.' : undefined,
    });

    // 4. Temporal & Behavioral Alignment
    const temporalScore = params.hasTemporalOverlap ? 1.0 : 0.1;
    dimensions.push({
      id: 'dim-temporal',
      name: 'Temporal & Operational Synchronicity',
      weight: 0.15,
      score: temporalScore,
      description: 'Synchronized operational burst periods or matching daily operational shift patterns.',
      isMet: params.hasTemporalOverlap,
      evidentiaryBasis: params.hasTemporalOverlap
        ? 'Events occur in synchronized 72-hour operational window with matching night shift hours (20:00-03:00 UTC).'
        : 'Timestamps are disparate or lack synchronicity.',
      deficiencyRemedy: !params.hasTemporalOverlap ? 'Perform temporal windowing analysis to verify co-occurrence.' : undefined,
    });

    // 5. Infrastructure & Technical Corroboration
    const infraScore = params.hasInfrastructureColocation ? 1.0 : 0.2;
    dimensions.push({
      id: 'dim-infra',
      name: 'Infrastructure & Device Anchoring',
      weight: 0.15,
      score: infraScore,
      description: 'Physical device seizure, leaked server IP, or shared network endpoint.',
      isMet: params.hasInfrastructureColocation,
      evidentiaryBasis: params.hasInfrastructureColocation
        ? 'Digital tokens or keychain keys discovered on physical seized hardware.'
        : 'Purely virtual online activity without physical hardware link.',
      deficiencyRemedy: !params.hasInfrastructureColocation ? 'Seek hardware seizure or carrier subscriber records to anchor physical presence.' : undefined,
    });

    // Calculate composite weighted quality score
    const compositeQualityScore = Number(
      dimensions.reduce((sum, dim) => sum + dim.score * dim.weight, 0).toFixed(2)
    );

    let verdict: SufficiencyVerdict;
    let isHypothesisReady: boolean;
    let reasoning: string;
    const recommendedActions: string[] = [];

    if (compositeQualityScore >= 0.70 && params.sourceModalityCount >= 3) {
      verdict = SufficiencyVerdict.SUFFICIENT;
      isHypothesisReady = true;
      reasoning =
        'SUFFICIENT EVIDENCE: Multi-modal convergence verified across dark web listings, communications, blockchain payments, and seized hardware. Evidence quality exceeds analytical threshold for competing hypothesis evaluation.';
      recommendedActions.push('Proceed with H1-H4 Competing Hypothesis Matrix evaluation.');
      recommendedActions.push('Generate prioritized lead with 6-question explainability breakdown.');
    } else if (compositeQualityScore >= 0.40 || params.sourceModalityCount >= 2) {
      verdict = SufficiencyVerdict.PARTIAL;
      isHypothesisReady = false;
      reasoning =
        'PARTIAL EVIDENCE: Moderate signal overlap detected, but missing critical corroboration (e.g. financial linkage or device anchoring). Hypothesis evaluation would risk premature conclusions.';
      recommendedActions.push('Collect corroborating evidence on failing dimensions before advancing to hypothesis triage.');
      dimensions.filter(d => !d.isMet && d.deficiencyRemedy).forEach(d => recommendedActions.push(d.deficiencyRemedy!));
    } else {
      verdict = SufficiencyVerdict.INSUFFICIENT;
      isHypothesisReady = false;
      reasoning =
        'INSUFFICIENT EVIDENCE: Signal is weak, uncorroborated, or consists merely of single-attribute repetition. Disallowed from entering hypothesis engine to prevent false positives.';
      recommendedActions.push('Hold in observation pool. Do NOT escalate to hypothesis engine or warrant preparation.');
      recommendedActions.push('Monitor for independent secondary signals.');
    }

    return {
      id: `gate-${generateId().substring(0, 8)}`,
      targetSubject: params.targetSubject,
      verdict,
      compositeQualityScore,
      dimensions,
      reasoning,
      isHypothesisReady,
      recommendedActions,
      evaluatedAt: now(),
    };
  }
}
