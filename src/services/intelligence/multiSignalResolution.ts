/**
 * MYCELIUM — Multi-Signal Entity Resolution Intelligence Engine
 * ─────────────────────────────────────────────────────────────────────────────
 * Transparent multi-signal breakdown replacing opaque AI scores with
 * structured, auditable evidence dimensions:
 *
 * 1. DIRECT SIGNALS
 *    - Explicit references, reused usernames, PGP fingerprints, linked digital artifacts
 * 2. RELATIONAL SIGNALS
 *    - Shared transaction patterns, repeated counterparties, network relationships
 * 3. BEHAVIOURAL SIGNALS
 *    - Writing characteristics, operational activity timing, weekly rhythm patterns
 * 4. CONTEXTUAL SIGNALS
 *    - Similar substance listings, chemical terminology, shared hosting/IP infrastructure
 */

import { ConfidenceLevel } from '@/types/common';
import { generateId, now, scoreToConfidenceLevel } from '@/lib/utils';

export enum SignalCategory {
  DIRECT = 'DIRECT',
  RELATIONAL = 'RELATIONAL',
  BEHAVIOURAL = 'BEHAVIOURAL',
  CONTEXTUAL = 'CONTEXTUAL',
}

export interface GranularSignal {
  id: string;
  category: SignalCategory;
  name: string;
  description: string;
  rawSignalValue: string;
  sourceArtifactIds: string[];
  weight: number; // 0.0 - 1.0
  score: number;  // 0.0 - 1.0 (Strength of this signal)
  contradictionFlag?: string;
  alternativeInterpretation: string;
}

export interface CategorySummary {
  category: SignalCategory;
  label: string;
  description: string;
  signalCount: number;
  categoryScore: number; // 0.0 - 1.0
  signals: GranularSignal[];
}

export interface MultiSignalResolutionReport {
  id: string;
  targetA: string;
  targetB: string;
  overallScore: number;
  confidenceLevel: ConfidenceLevel;
  categories: Record<SignalCategory, CategorySummary>;
  directSignalsScore: number;
  relationalSignalsScore: number;
  behaviouralSignalsScore: number;
  contextualSignalsScore: number;
  epistemicCaveats: string[];
  evaluatedAt: string;
}

export class MultiSignalResolutionEngine {
  /**
   * Generates a fully transparent 4-quadrant signal breakdown.
   */
  static analyzeLinkage(params: {
    targetA: string;
    targetB: string;
  }): MultiSignalResolutionReport {
    // 1. Direct Signals
    const directSignals: GranularSignal[] = [
      {
        id: 'sig-dir-1',
        category: SignalCategory.DIRECT,
        name: 'Wickr Handle Reuse',
        description: 'Handle "qv01secure" is listed verbatim in TorMarket vendor profile, Telegram bio, and saved device contacts.',
        rawSignalValue: 'qv01secure',
        sourceArtifactIds: ['evd-001', 'evd-002', 'evd-004'],
        weight: 0.35,
        score: 0.96,
        alternativeInterpretation: 'Handle might be impersonated or transferred between different operators.',
      },
      {
        id: 'sig-dir-2',
        category: SignalCategory.DIRECT,
        name: 'Bitcoin Wallet Key Possession',
        description: 'Address 1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2 found in vendor deposit field and encrypted wallet keychain on seized device.',
        rawSignalValue: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
        sourceArtifactIds: ['evd-001', 'evd-004'],
        weight: 0.40,
        score: 0.99,
        alternativeInterpretation: 'Device could be an unencrypted public or shared hardware terminal.',
      },
      {
        id: 'sig-dir-3',
        category: SignalCategory.DIRECT,
        name: 'Telegram Client Active Session',
        description: 'Active session for @qvend_order_01 logged into Telegram application on seized Samsung S23.',
        rawSignalValue: '@qvend_order_01 (847 active messages)',
        sourceArtifactIds: ['evd-004'],
        weight: 0.25,
        score: 0.94,
        alternativeInterpretation: 'Multiple individuals in shared household may possess access to unlocked hardware.',
      },
    ];

    // 2. Relational Signals
    const relationalSignals: GranularSignal[] = [
      {
        id: 'sig-rel-1',
        category: SignalCategory.RELATIONAL,
        name: 'UTXO Co-Spending Heuristic',
        description: 'Bitcoin inputs from vendor wallet 1BvB...VN2 and change address 3FZb...Zc5 combined in transaction tx-812445.',
        rawSignalValue: 'Common-Input Cluster (cluster-001)',
        sourceArtifactIds: ['evd-003'],
        weight: 0.50,
        score: 0.88,
        alternativeInterpretation: 'CoinJoin or custodial exchange pooling can occasionally create false co-spending groupings.',
      },
      {
        id: 'sig-rel-2',
        category: SignalCategory.RELATIONAL,
        name: 'Repeated Counterparty Off-Ramp Flow',
        description: 'Sequential fund forwarding to identical Kraken exchange deposit address cluster across 3 consecutive weeks.',
        rawSignalValue: '1KrakenDepositHotWallet87436...',
        sourceArtifactIds: ['evd-003'],
        weight: 0.50,
        score: 0.82,
        alternativeInterpretation: 'Both parties could independently use the same commercial OTC broker service.',
      },
    ];

    // 3. Behavioural Signals
    const behaviouralSignals: GranularSignal[] = [
      {
        id: 'sig-beh-1',
        category: SignalCategory.BEHAVIOURAL,
        name: 'Night Shift Operational Cadence',
        description: 'Vendor post timestamps, Telegram announcements, and blockchain transactions concentrate between 20:00 and 03:00 UTC.',
        rawSignalValue: '20:00 - 03:00 UTC (88% of all events)',
        sourceArtifactIds: ['evd-001', 'evd-002', 'evd-003'],
        weight: 0.50,
        score: 0.84,
        alternativeInterpretation: 'General night owl behavior or automated cron scheduled tasks.',
      },
      {
        id: 'sig-beh-2',
        category: SignalCategory.BEHAVIOURAL,
        name: 'Stylometric Text Formatting Pattern',
        description: 'Specific listing template format with identical bullet points, PGP disclaimer phrasing, and chemical disclaimer syntax.',
        rawSignalValue: '94.2% stylometric Jaccard similarity',
        sourceArtifactIds: ['evd-001', 'evd-002'],
        weight: 0.50,
        score: 0.78,
        alternativeInterpretation: 'Standard vendor copy-paste template reused across the darknet community.',
      },
    ];

    // 4. Contextual Signals
    const contextualSignals: GranularSignal[] = [
      {
        id: 'sig-ctx-1',
        category: SignalCategory.CONTEXTUAL,
        name: 'Chemical Substance & Weight Alignment',
        description: 'Darknet listing and Telegram inventory announcements reference identical 5g synthetic opioid batches with matching pricing ($512).',
        rawSignalValue: '5g Synthetic Fentanyl Analogue @ 0.0082 BTC',
        sourceArtifactIds: ['evd-001', 'evd-002'],
        weight: 0.60,
        score: 0.92,
        alternativeInterpretation: 'Downstream reseller reposting upstream supplier catalog data.',
      },
      {
        id: 'sig-ctx-2',
        category: SignalCategory.CONTEXTUAL,
        name: 'Shared VPN / Hosting Subnet',
        description: 'IP endpoints resolve to identical hosting ASN (AS208046) in Amsterdam.',
        rawSignalValue: '194.26.29.114 (AS208046)',
        sourceArtifactIds: ['evd-001'],
        weight: 0.40,
        score: 0.65,
        alternativeInterpretation: 'Common privacy VPN provider used by multiple unrelated privacy-conscious individuals.',
      },
    ];

    // Calculate category scores
    const calcCatScore = (signals: GranularSignal[]) =>
      Number(signals.reduce((sum, s) => sum + s.score * s.weight, 0).toFixed(2));

    const directScore = calcCatScore(directSignals);
    const relationalScore = calcCatScore(relationalSignals);
    const behaviouralScore = calcCatScore(behaviouralSignals);
    const contextualScore = calcCatScore(contextualSignals);

    const overallScore = Number(
      (directScore * 0.35 + relationalScore * 0.30 + behaviouralScore * 0.20 + contextualScore * 0.15).toFixed(2)
    );

    const confidenceLevel = scoreToConfidenceLevel(overallScore);

    const categories: Record<SignalCategory, CategorySummary> = {
      [SignalCategory.DIRECT]: {
        category: SignalCategory.DIRECT,
        label: 'Direct Identifier Signals',
        description: 'Explicit identifier reuses, cryptographic key blocks, and hardware session data.',
        signalCount: directSignals.length,
        categoryScore: directScore,
        signals: directSignals,
      },
      [SignalCategory.RELATIONAL]: {
        category: SignalCategory.RELATIONAL,
        label: 'Relational & Network Signals',
        description: 'Shared UTXO clusters, transactional counterparties, and fund routing flows.',
        signalCount: relationalSignals.length,
        categoryScore: relationalScore,
        signals: relationalSignals,
      },
      [SignalCategory.BEHAVIOURAL]: {
        category: SignalCategory.BEHAVIOURAL,
        label: 'Behavioural & Operational Signals',
        description: 'Activity rhythms, peak operational hours, and stylometric phrasing patterns.',
        signalCount: behaviouralSignals.length,
        categoryScore: behaviouralScore,
        signals: behaviouralSignals,
      },
      [SignalCategory.CONTEXTUAL]: {
        category: SignalCategory.CONTEXTUAL,
        label: 'Contextual & Environmental Signals',
        description: 'Product listing catalogs, substance pricing alignment, and hosting infrastructure.',
        signalCount: contextualSignals.length,
        categoryScore: contextualScore,
        signals: contextualSignals,
      },
    };

    return {
      id: `msr-${generateId().substring(0, 8)}`,
      targetA: params.targetA,
      targetB: params.targetB,
      overallScore,
      confidenceLevel,
      categories,
      directSignalsScore: directScore,
      relationalSignalsScore: relationalScore,
      behaviouralSignalsScore: behaviouralScore,
      contextualSignalsScore: contextualScore,
      epistemicCaveats: [
        'High direct identifier score is grounded in physical hardware seizure; however, shared occupancy of premise must be investigated.',
        'Relational blockchain clustering is probabilistic (UTXO heuristic); exchange subpoena is required for judicial off-ramp proof.',
        'Alternative interpretations must be evaluated using the H1-H4 ACH framework.',
      ],
      evaluatedAt: now(),
    };
  }
}
