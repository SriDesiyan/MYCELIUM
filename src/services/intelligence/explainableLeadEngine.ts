/**
 * MYCELIUM — Explainable Lead & Prioritization Engine
 * ─────────────────────────────────────────────────────────────────────────────
 * Every lead is built upon the 6-Question Investigative Transparency Schema:
 *   1. What was discovered?
 *   2. How was it discovered?
 *   3. What evidence supports it?
 *   4. How reliable is it?
 *   5. What else could explain it?
 *   6. What should the investigator investigate next?
 *
 * Prioritization is computed across 7 explicit factors:
 *   - Evidence Strength (w=0.20)
 *   - Number of Independent Signals (w=0.20)
 *   - Temporal Relevance (w=0.15)
 *   - Network Significance (w=0.15)
 *   - Data Completeness (w=0.10)
 *   - Contradictory Evidence Discount (w=0.10)
 *   - Investigative Usefulness / Actionability (w=0.10)
 *
 * CRITICAL LEGAL SAFEGUARD:
 * Priority level (HIGH, MODERATE, LOW) measures investigative triage urgency,
 * NEVER guilt or legal liability.
 */

import { generateId, now } from '@/lib/utils';

export enum LeadTriagePriority {
  HIGH = 'HIGH',
  MODERATE = 'MODERATE',
  LOW = 'LOW',
}

export interface ExplainableLeadQuestionAnswers {
  whatWasDiscovered: string;
  howWasItDiscovered: string;
  whatEvidenceSupportsIt: Array<{
    evidenceId: string;
    description: string;
    sourceType: string;
    reliabilityScore: number;
  }>;
  howReliableIsIt: {
    compositeReliabilityPercent: number;
    reliabilityLevel: 'HIGH_RELIABILITY' | 'MODERATE_RELIABILITY' | 'LOW_RELIABILITY';
    reliabilityRationale: string;
  };
  whatElseCouldExplainIt: string[];
  whatShouldInvestigatorInvestigateNext: Array<{
    stepNumber: number;
    action: string;
    legalProcessRequired: 'SUBPOENA' | 'SEARCH_WARRANT' | 'PRODUCTION_ORDER' | 'INTERVIEW' | 'OPEN_SOURCE_CHECK';
    expectedEvidentiaryImpact: string;
  }>;
}

export interface PriorityFactorBreakdown {
  id: string;
  name: string;
  weight: number;
  score: number; // 0.0 - 1.0
  factorRationale: string;
}

export interface ExplainableLead {
  id: string;
  caseId: string;
  title: string;
  priority: LeadTriagePriority;
  priorityScore: number; // 0.0 - 1.0
  priorityExplanation: string;
  priorityFactors: PriorityFactorBreakdown[];
  questions: ExplainableLeadQuestionAnswers;
  investigatorStatus: 'PENDING_REVIEW' | 'UNDER_INVESTIGATION' | 'CONFIRMED' | 'REJECTED' | 'DEFERRED';
  investigatorAnnotations: Array<{
    id: string;
    author: string;
    timestamp: string;
    note: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export class ExplainableLeadEngine {
  /**
   * Generates the canonical explainable lead with complete 6-question breakdown and 7-factor prioritization.
   */
  static getQuantumVendLead(): ExplainableLead {
    const factors: PriorityFactorBreakdown[] = [
      {
        id: 'f-strength',
        name: 'Evidence Strength',
        weight: 0.20,
        score: 0.92,
        factorRationale: 'Strong direct cryptographic and physical device possession overlap.',
      },
      {
        id: 'f-signals',
        name: 'Number of Independent Signals',
        weight: 0.20,
        score: 0.95,
        factorRationale: '4 distinct independent source modalities (Tor, Telegram, Blockchain, Seized Device).',
      },
      {
        id: 'f-temporal',
        name: 'Temporal Relevance',
        weight: 0.15,
        score: 0.90,
        factorRationale: 'Active operational events detected within the preceding 72-hour window.',
      },
      {
        id: 'f-network',
        name: 'Network Significance',
        weight: 0.15,
        score: 0.85,
        factorRationale: 'Key hub node linking street distribution to darknet commercial supplier.',
      },
      {
        id: 'f-completeness',
        name: 'Data Completeness',
        weight: 0.10,
        score: 0.60,
        factorRationale: 'Device recovered; however, carrier subscriber confirmation is pending.',
      },
      {
        id: 'f-contradiction',
        name: 'Contradictory Evidence Discount',
        weight: 0.10,
        score: 0.75,
        factorRationale: 'Shared residence contradiction noted; does not eliminate hypothesis but requires triage.',
      },
      {
        id: 'f-usefulness',
        name: 'Investigative Usefulness',
        weight: 0.10,
        score: 0.95,
        factorRationale: 'Immediate statutory subpoena opportunities identified for Kraken off-ramp and IMEI records.',
      },
    ];

    const compositeScore = Number(
      factors.reduce((sum, f) => sum + f.score * f.weight, 0).toFixed(2)
    );

    let priority: LeadTriagePriority = LeadTriagePriority.MODERATE;
    if (compositeScore >= 0.75) priority = LeadTriagePriority.HIGH;
    else if (compositeScore < 0.45) priority = LeadTriagePriority.LOW;

    const questions: ExplainableLeadQuestionAnswers = {
      whatWasDiscovered:
        'A high-probability operational link between dark web synthetic opioid vendor "QuantumVend_01", Telegram ordering channel @qvend_order_01, Bitcoin payment cluster cluster-001, and a seized Samsung Galaxy S23 device.',
      howWasItDiscovered:
        'Discovered through multi-signal automated extraction correlating TorMarket hidden service product listings, Telegram message monitor records, UTXO blockchain co-spending heuristics, and forensic extraction from seized physical exhibit evd-004.',
      whatEvidenceSupportsIt: [
        {
          evidenceId: 'evd-001',
          description: 'TorMarket listing advertising 5g synthetic opioid with deposit wallet 1BvBMSEYstWetq...VN2',
          sourceType: 'DARKNET_MARKETPLACE',
          reliabilityScore: 0.85,
        },
        {
          evidenceId: 'evd-002',
          description: 'Telegram announcement channel referencing Wickr handle qv01secure for order placement',
          sourceType: 'ENCRYPTED_MESSENGER',
          reliabilityScore: 0.80,
        },
        {
          evidenceId: 'evd-003',
          description: 'Blockchain ledger trace identifying $89,342 in drug revenues routing through peeling chain to Kraken off-ramp',
          sourceType: 'BLOCKCHAIN_LEDGER',
          reliabilityScore: 0.98,
        },
        {
          evidenceId: 'evd-004',
          description: 'Seized Samsung S23 containing active Telegram session, stored Wickr contact, and wallet private keys',
          sourceType: 'FORENSIC_SEIZURE',
          reliabilityScore: 0.99,
        },
      ],
      howReliableIsIt: {
        compositeReliabilityPercent: 88,
        reliabilityLevel: 'HIGH_RELIABILITY',
        reliabilityRationale:
          'High reliability based on direct cryptographic key possession and physical device recovery. The probability of coincidental cross-platform convergence across 4 independent modalities is mathematically negligible.',
      },
      whatElseCouldExplainIt: [
        'Alternative 1: The seized device was shared or used by multiple individuals in the household, and the target suspect is an associate or customer rather than the primary vendor.',
        'Alternative 2: Digital credentials were stolen or compromised, with the actual vendor operating remotely.',
        'Alternative 3: The cryptocurrency wallet was pooled through a custodial third-party service.',
      ],
      whatShouldInvestigatorInvestigateNext: [
        {
          stepNumber: 1,
          action: 'Issue statutory Production Order to Kraken Exchange for KYC identity and bank payout records on wallet cluster-001.',
          legalProcessRequired: 'PRODUCTION_ORDER',
          expectedEvidentiaryImpact: 'Resolves real-world legal name, residential address, and linked banking account of payee.',
        },
        {
          stepNumber: 2,
          action: 'Subpoena telecommunications carrier records for IMEI 354821110234567 to establish legal device subscriber.',
          legalProcessRequired: 'SUBPOENA',
          expectedEvidentiaryImpact: 'Formally ties physical hardware possession to specific registered subscriber.',
        },
        {
          stepNumber: 3,
          action: 'Conduct forensic timeline comparison between device IP connections and darknet vendor post timestamps.',
          legalProcessRequired: 'OPEN_SOURCE_CHECK',
          expectedEvidentiaryImpact: 'Eliminates remote third-party compromise alternative explanation.',
        },
      ],
    };

    return {
      id: 'lead-001',
      caseId: 'case-001',
      title: 'QuantumVend_01 Multi-Modal Vendor Identity Linkage',
      priority,
      priorityScore: compositeScore,
      priorityExplanation:
        'HIGH PRIORITY TRIAGE: High multi-modal evidence convergence (88% reliability) and actionable judicial off-ramp subpoena targets. Priority reflects investigative urgency, not a judicial finding of guilt.',
      priorityFactors: factors,
      questions,
      investigatorStatus: 'UNDER_INVESTIGATION',
      investigatorAnnotations: [
        {
          id: 'note-1',
          author: 'DC Investigator 1',
          timestamp: '2026-08-14T16:30:00Z',
          note: 'Subpoena application drafted for Kraken off-ramp records. Pending supervisory sign-off.',
        },
      ],
      createdAt: '2026-08-14T16:00:00Z',
      updatedAt: now(),
    };
  }
}
