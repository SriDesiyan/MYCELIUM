/**
 * MYCELIUM — Mock / Demo Data Fixtures
 * ─────────────────────────────────────────────────────────────────────────────
 * Realistic synthetic drug trafficking investigation scenario.
 *
 * IMPORTANT DISCLAIMER:
 * All data is ENTIRELY SYNTHETIC and FICTIONAL.
 * No real individuals, organizations, addresses, or transactions are referenced.
 * This data exists solely to demonstrate MYCELIUM's analytical capabilities.
 *
 * The scenario: A fictional darknet vendor "QuantumVend_01" operating a
 * synthetic opioid distribution network across multiple channels.
 */

import type {
  EvidenceArtifact,
  EvidenceSource,
  DrugListing,
  CommunicationChannel,
} from '@/types/evidence';
import type { Entity, Alias, Wallet } from '@/types/entity';
import type { Relationship, Signal } from '@/types/relationship';
import type { Lead } from '@/types/lead-case';
import type { HypothesisMatrix } from '@/types/hypothesis';
import {
  EvidenceSourceType,
  EvidenceMediaType,
  DrugType,
  ChannelType,
} from '@/types/evidence';
import {
  EntityType,
  AliasType,
  BlockchainNetwork,
  WalletClusterMethod,
} from '@/types/entity';
import {
  RelationshipType,
  SignalType,
} from '@/types/relationship';
import {
  ConfidenceLevel,
  ConfidenceScore,
  ProcessingStatus,
  ClassificationLevel,
  VerificationStatus,
} from '@/types/common';
import { HypothesisStatus, ConsistencyRating } from '@/types/hypothesis';
import { LeadPriority, LeadStatus, LeadType, CaseType, CaseStatus } from '@/types/lead-case';

// ─── Mock Evidence Sources ─────────────────────────────────────────────────────

export const MOCK_SOURCES: EvidenceSource[] = [
  {
    id: 'src-001',
    name: 'TorMarket — Automated Crawler',
    type: EvidenceSourceType.DARKNET_MARKETPLACE,
    platform: 'TorMarket',
    onionUrl: 'http://tormarket3xm5mz3.onion',
    collectionMethod: 'AUTOMATED_CRAWL',
    collectionAgentId: 'crawler-agent-001',
    collectionTimestamp: '2026-08-10T03:22:00Z',
    isLive: true,
    reliabilityScore: 0.75,
    tags: [],
  },
  {
    id: 'src-002',
    name: 'Telegram Channel Monitor',
    type: EvidenceSourceType.TELEGRAM_CHANNEL,
    platform: 'Telegram',
    collectionMethod: 'AUTOMATED_CRAWL',
    collectionAgentId: 'telegram-monitor-001',
    collectionTimestamp: '2026-08-12T14:50:00Z',
    isLive: true,
    reliabilityScore: 0.80,
    tags: [],
  },
  {
    id: 'src-003',
    name: 'Bitcoin Blockchain — Blockchair API',
    type: EvidenceSourceType.BLOCKCHAIN_TRANSACTION,
    platform: 'Bitcoin',
    collectionMethod: 'API_PULL',
    collectionAgentId: 'crypto-tracer-001',
    collectionTimestamp: '2026-08-13T09:15:00Z',
    isLive: true,
    reliabilityScore: 0.95,
    tags: [],
  },
  {
    id: 'src-004',
    name: 'Seized Samsung Device — Case SN-2026-4471',
    type: EvidenceSourceType.SEIZED_DEVICE,
    platform: 'Android',
    collectionMethod: 'DEVICE_SEIZURE',
    collectionTimestamp: '2026-08-14T11:00:00Z',
    isLive: false,
    reliabilityScore: 0.90,
    tags: [],
  },
  {
    id: 'src-005',
    name: 'Instagram OSINT Scrape',
    type: EvidenceSourceType.SOCIAL_MEDIA_POST,
    platform: 'Instagram',
    collectionMethod: 'MANUAL_DOWNLOAD',
    collectionTimestamp: '2026-08-11T16:30:00Z',
    isLive: false,
    reliabilityScore: 0.65,
    tags: [],
  },
];

// ─── Mock Evidence Artifacts ────────────────────────────────────────────────────

export const MOCK_EVIDENCE: EvidenceArtifact[] = [
  {
    id: 'evd-001',
    caseId: 'case-001',
    source: MOCK_SOURCES[0],
    classification: ClassificationLevel.CONFIDENTIAL,
    mediaType: EvidenceMediaType.STRUCTURED_JSON,
    rawContent: JSON.stringify({
      vendor: 'QuantumVend_01',
      product: 'Synthetic Opioid — High Purity',
      quantity: '5g',
      price_btc: '0.0082',
      pgp_key: 'A1B2C3D4E5F6...',
      wickr: 'qv01secure',
    }),
    contentHash: 'a3f8e1c9d2b407e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
    contentSizeBytes: 248,
    acquisitionTimestamp: '2026-08-10T03:22:00Z',
    eventTimestamp: '2026-08-09T22:00:00Z',
    status: ProcessingStatus.COMPLETE,
    processingHistory: [
      {
        timestamp: '2026-08-10T03:22:05Z',
        stage: 'ingestion',
        actor: 'ALGORITHM',
        description: 'Ingested via TorCrawl async worker',
      },
      {
        timestamp: '2026-08-10T03:22:10Z',
        stage: 'normalization',
        actor: 'ALGORITHM',
        description: 'Extracted drug listing schema, crypto addresses, communication handles',
      },
    ],
    extractedReferences: [
      { extractedValue: 'QuantumVend_01', type: 'username', confidence: 0.95, method: 'REGEX' },
      { extractedValue: 'A1B2C3D4E5F6', type: 'pgp_fingerprint', confidence: 0.90, method: 'REGEX' },
      { extractedValue: 'qv01secure', type: 'wickr_handle', confidence: 0.90, method: 'REGEX' },
      { extractedValue: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', type: 'bitcoin_address', confidence: 0.97, method: 'REGEX' },
    ],
    investigatorNotes: [],
    auditHistory: [],
    isRedacted: false,
    isPrimary: true,
    tags: [{ key: 'drug_type', value: 'synthetic_opioid', source: 'ALGORITHM' }],
  },
  {
    id: 'evd-002',
    caseId: 'case-001',
    source: MOCK_SOURCES[1],
    classification: ClassificationLevel.CONFIDENTIAL,
    mediaType: EvidenceMediaType.TEXT,
    rawContent: 'Channel: @qvend_order_01 | Inventory update: New batch ready. Contact via Wickr: qv01secure. BTC only. PGP required for all orders.',
    contentHash: 'b4e9f2d3c4a508f6a2b3c4d5e6f7a2b3c4d5e6f7a2b3c4d5e6f7a2b3c4d5e6',
    contentSizeBytes: 156,
    acquisitionTimestamp: '2026-08-12T14:50:00Z',
    eventTimestamp: '2026-08-12T10:30:00Z',
    status: ProcessingStatus.COMPLETE,
    processingHistory: [
      {
        timestamp: '2026-08-12T14:50:05Z',
        stage: 'ingestion',
        actor: 'ALGORITHM',
        description: 'Captured from Telegram monitor worker',
      },
    ],
    extractedReferences: [
      { extractedValue: '@qvend_order_01', type: 'telegram_handle', confidence: 0.98, method: 'REGEX' },
      { extractedValue: 'qv01secure', type: 'wickr_handle', confidence: 0.97, method: 'REGEX' },
    ],
    investigatorNotes: [],
    auditHistory: [],
    isRedacted: false,
    isPrimary: true,
    tags: [],
  },
  {
    id: 'evd-003',
    caseId: 'case-001',
    source: MOCK_SOURCES[2],
    classification: ClassificationLevel.CONFIDENTIAL,
    mediaType: EvidenceMediaType.STRUCTURED_JSON,
    rawContent: JSON.stringify({
      txid: 'abc123def456789000abc123def456789000abc123def456789000abc123def4',
      block: 812445,
      timestamp: '2026-08-11T07:44:32Z',
      inputs: [{ address: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', value: 0.0082 }],
      outputs: [
        { address: '3FZbgi29cpjq2GjdwV8eyHuJJnkLtktZc5', value: 0.0080 },
        { address: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', value: 0.0001 },
      ],
    }),
    contentHash: 'c5f0a3e4d5b609a7b3c4d5e6f8a3b4c5d6e7f8a3b4c5d6e7f8a3b4c5d6e7f8',
    contentSizeBytes: 412,
    acquisitionTimestamp: '2026-08-13T09:15:00Z',
    eventTimestamp: '2026-08-11T07:44:32Z',
    status: ProcessingStatus.COMPLETE,
    processingHistory: [
      {
        timestamp: '2026-08-13T09:15:05Z',
        stage: 'ingestion',
        actor: 'ALGORITHM',
        description: 'Retrieved via Blockchair API — triggered by address watch',
      },
      {
        timestamp: '2026-08-13T09:15:15Z',
        stage: 'blockchain_analysis',
        actor: 'ALGORITHM',
        description: 'Co-spending heuristic: addresses 1BvB...VN2 and 3FZb...Zc5 linked in same cluster',
      },
    ],
    extractedReferences: [
      { extractedValue: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', type: 'bitcoin_address', confidence: 0.99, method: 'REGEX' },
      { extractedValue: '3FZbgi29cpjq2GjdwV8eyHuJJnkLtktZc5', type: 'bitcoin_address', confidence: 0.99, method: 'REGEX' },
    ],
    investigatorNotes: [],
    auditHistory: [],
    isRedacted: false,
    isPrimary: true,
    tags: [{ key: 'crypto_relevance', value: 'direct_drug_payment', source: 'ALGORITHM', confidence: 0.85 }],
  },
  {
    id: 'evd-004',
    caseId: 'case-001',
    source: MOCK_SOURCES[3],
    classification: ClassificationLevel.CONFIDENTIAL,
    mediaType: EvidenceMediaType.STRUCTURED_JSON,
    rawContent: JSON.stringify({
      device: 'Samsung Galaxy S23',
      imei: '354821110234567',
      saved_contacts: [{ name: 'Wickr: qv01secure', number: null }],
      app_data: {
        telegram: { username: '@qvend_order_01', messages_count: 847 },
        bitcoin_wallet: { addresses: ['1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', '3FZbgi29cpjq2GjdwV8eyHuJJnkLtktZc5'] },
      },
    }),
    contentHash: 'd6a1b4f5e6c710b8c4d5e6f7a4b5c6d7e8f9a4b5c6d7e8f9a4b5c6d7e8f9a4',
    contentSizeBytes: 580,
    acquisitionTimestamp: '2026-08-14T11:00:00Z',
    eventTimestamp: '2026-08-14T09:00:00Z',
    status: ProcessingStatus.COMPLETE,
    processingHistory: [
      {
        timestamp: '2026-08-14T11:00:30Z',
        stage: 'ingestion',
        actor: 'INVESTIGATOR',
        description: 'Extracted from seized device via forensic imaging (Cellebrite)',
      },
    ],
    extractedReferences: [
      { extractedValue: '354821110234567', type: 'device_imei', confidence: 0.99, method: 'REGEX' },
      { extractedValue: '@qvend_order_01', type: 'telegram_handle', confidence: 0.97, method: 'REGEX' },
      { extractedValue: 'qv01secure', type: 'wickr_handle', confidence: 0.99, method: 'REGEX' },
      { extractedValue: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', type: 'bitcoin_address', confidence: 0.99, method: 'REGEX' },
    ],
    investigatorNotes: [{
      id: 'note-001',
      authorId: 'inv-001',
      authorName: 'DC Investigator 1',
      timestamp: '2026-08-14T12:00:00Z',
      content: 'Device seized from suspect address during warrant execution. Wallet addresses match those in dark web listing.',
      isPrivate: false,
      tags: ['critical', 'cross-reference'],
    }],
    auditHistory: [],
    isRedacted: false,
    isPrimary: true,
    tags: [{ key: 'chain_of_custody', value: 'court_sealed', source: 'INVESTIGATOR' }],
  },
];

// ─── Mock Entities ─────────────────────────────────────────────────────────────

export const MOCK_ENTITIES: Entity[] = [
  {
    id: 'ent-001',
    caseId: 'case-001',
    type: EntityType.VENDOR,
    displayName: 'QuantumVend_01 [POTENTIAL SUSPECT]',
    resolutionMethod: 'ALGORITHM',
    overallConfidence: 0.72,
    overallConfidenceLevel: ConfidenceLevel.HIGH,
    verificationStatus: VerificationStatus.UNDER_INVESTIGATION,
    aliases: [
      {
        id: 'alias-001',
        entityId: 'ent-001',
        value: 'QuantumVend_01',
        type: AliasType.USERNAME,
        platform: 'TorMarket',
        attributionConfidence: 0.95,
        attributionConfidenceLevel: ConfidenceLevel.VERY_HIGH,
        attributionEvidence: {
          supportingEvidence: [
            { evidenceId: 'evd-001', evidenceType: 'darknet_listing', excerpt: 'vendor: QuantumVend_01' },
          ],
          contradictingEvidence: [],
          alternativeExplanations: [],
          caveats: [],
          lastEvaluated: '2026-08-14T15:00:00Z',
        },
        verificationStatus: VerificationStatus.PENDING_REVIEW,
        firstSeen: '2026-08-10T03:22:00Z',
        lastSeen: '2026-08-14T09:00:00Z',
        isActive: true,
        sourceReferences: [{ evidenceId: 'evd-001', evidenceType: 'darknet_listing' }],
        investigatorNotes: [],
        tags: [],
      },
      {
        id: 'alias-002',
        entityId: 'ent-001',
        value: '@qvend_order_01',
        type: AliasType.TELEGRAM_HANDLE,
        platform: 'Telegram',
        attributionConfidence: 0.88,
        attributionConfidenceLevel: ConfidenceLevel.HIGH,
        attributionEvidence: {
          supportingEvidence: [
            { evidenceId: 'evd-002', evidenceType: 'telegram_message', excerpt: 'Channel: @qvend_order_01' },
            { evidenceId: 'evd-004', evidenceType: 'seized_device', excerpt: 'telegram.username: @qvend_order_01' },
          ],
          contradictingEvidence: [],
          alternativeExplanations: ['Username may have been impersonated by competitor'],
          caveats: ['Telegram username uniqueness not cryptographically guaranteed'],
          lastEvaluated: '2026-08-14T15:00:00Z',
        },
        verificationStatus: VerificationStatus.UNDER_INVESTIGATION,
        firstSeen: '2026-08-12T10:30:00Z',
        lastSeen: '2026-08-14T09:00:00Z',
        isActive: true,
        sourceReferences: [
          { evidenceId: 'evd-002', evidenceType: 'telegram_message' },
          { evidenceId: 'evd-004', evidenceType: 'seized_device' },
        ],
        investigatorNotes: [],
        tags: [],
      },
      {
        id: 'alias-003',
        entityId: 'ent-001',
        value: 'qv01secure',
        type: AliasType.WICKR_HANDLE,
        platform: 'Wickr',
        attributionConfidence: 0.91,
        attributionConfidenceLevel: ConfidenceLevel.HIGH,
        attributionEvidence: {
          supportingEvidence: [
            { evidenceId: 'evd-001', evidenceType: 'darknet_listing', excerpt: 'wickr: qv01secure' },
            { evidenceId: 'evd-002', evidenceType: 'telegram_message', excerpt: 'Contact via Wickr: qv01secure' },
            { evidenceId: 'evd-004', evidenceType: 'seized_device', excerpt: 'Saved contact: Wickr: qv01secure' },
          ],
          contradictingEvidence: [],
          alternativeExplanations: [],
          caveats: [],
          lastEvaluated: '2026-08-14T15:00:00Z',
        },
        verificationStatus: VerificationStatus.UNDER_INVESTIGATION,
        firstSeen: '2026-08-10T03:22:00Z',
        lastSeen: '2026-08-14T09:00:00Z',
        isActive: true,
        sourceReferences: [
          { evidenceId: 'evd-001', evidenceType: 'darknet_listing' },
          { evidenceId: 'evd-002', evidenceType: 'telegram_message' },
          { evidenceId: 'evd-004', evidenceType: 'seized_device' },
        ],
        investigatorNotes: [],
        tags: [],
      },
    ],
    wallets: [
      {
        id: 'wallet-001',
        entityId: 'ent-001',
        address: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
        network: BlockchainNetwork.BITCOIN,
        label: undefined,
        walletClusterId: 'cluster-001',
        clusterMethod: WalletClusterMethod.CO_SPENDING_HEURISTIC,
        clusterConfidence: 0.88,
        clusterSize: 2,
        attributionConfidence: 0.78,
        attributionConfidenceLevel: ConfidenceLevel.HIGH,
        attributionEvidence: {
          supportingEvidence: [
            { evidenceId: 'evd-001', evidenceType: 'darknet_listing', excerpt: 'btc_address in listing' },
            { evidenceId: 'evd-003', evidenceType: 'blockchain_tx', excerpt: 'Co-spending heuristic match' },
            { evidenceId: 'evd-004', evidenceType: 'seized_device', excerpt: 'Address found in wallet app on seized device' },
          ],
          contradictingEvidence: [],
          alternativeExplanations: ['Address may belong to a custodial exchange that reuses deposit addresses'],
          caveats: ['Co-spending heuristic can produce false positives at 5% rate'],
          lastEvaluated: '2026-08-14T15:00:00Z',
        },
        totalReceivedNative: 1.4821,
        totalSentNative: 1.4712,
        balanceNative: 0.0109,
        totalReceivedUSD: 89342,
        firstTxTimestamp: '2026-03-15T14:22:00Z',
        lastTxTimestamp: '2026-08-11T07:44:32Z',
        txCount: 47,
        isMixer: false,
        isExchange: false,
        hasHighRiskCounterparties: true,
        riskScore: 0.78,
        verificationStatus: VerificationStatus.UNDER_INVESTIGATION,
        sourceReferences: [
          { evidenceId: 'evd-001', evidenceType: 'darknet_listing' },
          { evidenceId: 'evd-003', evidenceType: 'blockchain_tx' },
          { evidenceId: 'evd-004', evidenceType: 'seized_device' },
        ],
        investigatorNotes: [],
        tags: [{ key: 'cluster', value: 'cluster-001', source: 'ALGORITHM' }],
      },
    ],
    infrastructure: [],
    riskScore: 0.78,
    riskFactors: [
      'Active darknet drug vendor with documented sales',
      'Direct correspondence between seized device and darknet identity',
      'Bitcoin address receives funds from known marketplace escrow',
    ],
    evidenceWeighting: {
      supportingEvidence: [
        { evidenceId: 'evd-001', evidenceType: 'darknet_listing' },
        { evidenceId: 'evd-002', evidenceType: 'telegram_message' },
        { evidenceId: 'evd-003', evidenceType: 'blockchain_tx' },
        { evidenceId: 'evd-004', evidenceType: 'seized_device' },
      ],
      contradictingEvidence: [],
      alternativeExplanations: [
        'Digital identities could have been compromised and used by a third party',
        'Username "QuantumVend_01" could be an impersonator of a different vendor',
      ],
      caveats: [
        'Probable link between DEVICE owner and digital identities remains unconfirmed',
        'Real-world identity of device owner requires additional verification',
      ],
      lastEvaluated: '2026-08-14T15:30:00Z',
    },
    processingHistory: [
      {
        timestamp: '2026-08-14T15:00:00Z',
        stage: 'entity_resolution',
        actor: 'ALGORITHM',
        description: 'Linked 3 aliases and 1 wallet via Splink probabilistic matching. Confidence: 0.72',
      },
    ],
    createdAt: '2026-08-14T15:00:00Z',
    updatedAt: '2026-08-14T15:30:00Z',
    investigatorNotes: [],
    auditHistory: [],
    tags: [
      { key: 'category', value: 'dark_web_vendor', source: 'ALGORITHM' },
      { key: 'drug_type', value: 'synthetic_opioid', source: 'ALGORITHM' },
    ],
  },
];

// ─── Mock Leads ────────────────────────────────────────────────────────────────

export const MOCK_LEADS: Lead[] = [
  {
    id: 'lead-001',
    caseId: 'case-001',
    type: LeadType.DARKNET_OPERATION,
    priority: LeadPriority.HIGH,
    status: LeadStatus.UNDER_INVESTIGATION,
    title: 'Potential Dark Web Vendor Identity Cluster — QuantumVend_01',
    summary:
      'Multi-source correlation has identified a POTENTIAL link between a ' +
      'darknet marketplace vendor (QuantumVend_01), a Telegram channel (@qvend_order_01), ' +
      'and a Bitcoin address cluster that received ~$89,000 in synthetic opioid payments. ' +
      'A seized device contains matching wallet addresses and handles. ' +
      'Investigator verification required before any action.',
    priorityScore: 0.78,
    priorityFactors: [
      {
        name: 'Evidence Cross-Modality',
        description: '4 independent source types corroborate the link',
        weight: 0.35,
        score: 0.95,
        rationale: 'Dark web, Telegram, blockchain, and physical device evidence all converge',
      },
      {
        name: 'Financial Volume',
        description: 'Estimated $89,342 in drug-related Bitcoin receipts',
        weight: 0.30,
        score: 0.80,
        rationale: 'High transaction volume indicates active commercial operation',
      },
      {
        name: 'Actionable Intelligence',
        description: 'Seized device provides potential warrant pathway',
        weight: 0.20,
        score: 0.85,
        rationale: 'Physical device links digital identity to potential real-world suspect',
      },
      {
        name: 'Information Completeness',
        description: 'Key gaps remain in real-world identity confirmation',
        weight: 0.15,
        score: 0.45,
        rationale: 'Device owner identity and residential address not yet confirmed',
      },
    ],
    relatedEntityIds: ['ent-001'],
    relatedEvidenceIds: ['evd-001', 'evd-002', 'evd-003', 'evd-004'],
    relatedRelationshipIds: [],
    overallConfidence: 0.72,
    overallConfidenceLevel: ConfidenceLevel.HIGH,
    supportingPoints: [
      'Wickr handle "qv01secure" appears in 3 independent sources: darknet listing, Telegram channel, and seized device contacts',
      'Bitcoin address in darknet listing matches wallet app data on seized device',
      'Co-spending heuristic links addresses into single wallet cluster (confidence: 88%)',
      'Telegram channel operational timing aligns with darknet listing activity patterns',
    ],
    contradictingPoints: [
      'Device owner\'s direct link to darknet vendor identity not yet conclusively established',
      'Seized device was found in a shared residential address — device ownership uncertain',
    ],
    alternativeExplanations: [
      'Digital credentials may have been stolen and used by a third party operating the vendor accounts',
      'Device owner may be a customer, not the vendor — purchasing from QuantumVend_01 rather than operating it',
      'Shared custodial exchange may cause false positive address clustering',
    ],
    recommendedInvestigationSteps: [
      {
        id: 'step-001',
        description: 'Obtain IMEI subscriber records to confirm device owner identity',
        stepType: 'SUBPOENA',
        priority: LeadPriority.CRITICAL,
        estimatedImpact: 'Confirms or eliminates device ownership link',
        isCompleted: false,
      },
      {
        id: 'step-002',
        description: 'Request blockchain exchange records for addresses in cluster-001',
        stepType: 'SUBPOENA',
        priority: LeadPriority.HIGH,
        estimatedImpact: 'Reveals KYC identity at exchange off-ramp',
        isCompleted: false,
      },
      {
        id: 'step-003',
        description: 'Compare PGP public key on darknet listing against seized device key store',
        stepType: 'DATABASE_CHECK',
        priority: LeadPriority.HIGH,
        estimatedImpact: 'Cryptographic proof of vendor identity if key matches device',
        isCompleted: false,
      },
      {
        id: 'step-004',
        description: 'Confirm device was not shared, borrowed, or wiped between seizure and imaging',
        stepType: 'INTERVIEW',
        priority: LeadPriority.MEDIUM,
        estimatedImpact: 'Eliminates third-party compromise alternative explanation',
        isCompleted: false,
      },
    ],
    informationGaps: [
      'Real-world identity of seized device owner',
      'PGP key comparison between listing and device',
      'Exchange KYC records for Bitcoin withdrawal addresses',
      'Residential address confirmation for suspect',
    ],
    gatePassed: true,
    generatedAt: '2026-08-14T16:00:00Z',
    verificationStatus: VerificationStatus.PENDING_REVIEW,
    investigatorNotes: [],
    auditHistory: [],
    tags: [
      { key: 'priority', value: 'high', source: 'ALGORITHM' },
      { key: 'module', value: 'dark_web', source: 'ALGORITHM' },
    ],
    createdAt: '2026-08-14T16:00:00Z',
    updatedAt: '2026-08-14T16:00:00Z',
  },
];

// ─── Mock Hypothesis Matrix ────────────────────────────────────────────────────

export const MOCK_HYPOTHESIS_MATRIX: HypothesisMatrix = {
  id: 'matrix-001',
  caseId: 'case-001',
  leadId: 'lead-001',
  title: 'QuantumVend_01 Operator Identity Assessment',
  question: 'Who is operating the "QuantumVend_01" dark web drug distribution network?',
  hypotheses: [
    {
      id: 'hyp-001',
      hypothesisMatrixId: 'matrix-001',
      title: 'H1: Seized device owner is the sole operator of QuantumVend_01',
      description:
        'The person in possession of the seized Samsung device is the sole operator ' +
        'of the QuantumVend_01 darknet vendor account, the @qvend_order_01 Telegram channel, ' +
        'and the associated Bitcoin wallet cluster.',
      status: HypothesisStatus.LEADING,
      isAlternativeExplanation: false,
      totalInconsistencyScore: 0.12,
      totalConsistencyScore: 3.84,
      weightedScore: 2.91,
      rank: 1,
      isSensitiveToSingleEvidence: false,
      investigatorAssessment: undefined,
      verificationStatus: VerificationStatus.PENDING_REVIEW,
      addedBy: 'ALGORITHM',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
      tags: [],
    },
    {
      id: 'hyp-002',
      hypothesisMatrixId: 'matrix-001',
      title: 'H2: Device owner is a customer or associate, not the operator',
      description:
        'The person in possession of the seized device is a customer or lower-level ' +
        'associate of QuantumVend_01, not the operator. The matching handles and wallet ' +
        'addresses were saved on the device in a transactional context.',
      status: HypothesisStatus.SECONDARY,
      isAlternativeExplanation: true,
      totalInconsistencyScore: 1.80,
      totalConsistencyScore: 0.95,
      weightedScore: -0.62,
      rank: 2,
      isSensitiveToSingleEvidence: true,
      investigatorAssessment: undefined,
      verificationStatus: VerificationStatus.PENDING_REVIEW,
      addedBy: 'ALGORITHM',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
      tags: [],
    },
    {
      id: 'hyp-003',
      hypothesisMatrixId: 'matrix-001',
      title: 'H3: Credentials compromised — unrelated third party operating accounts',
      description:
        'The digital credentials on the seized device were stolen and the account ' +
        'is operated by an unrelated third party. The device owner has no connection ' +
        'to the actual drug distribution network.',
      status: HypothesisStatus.SECONDARY,
      isAlternativeExplanation: true,
      totalInconsistencyScore: 2.45,
      totalConsistencyScore: 0.45,
      weightedScore: -1.84,
      rank: 3,
      isSensitiveToSingleEvidence: false,
      investigatorAssessment: undefined,
      verificationStatus: VerificationStatus.PENDING_REVIEW,
      addedBy: 'ALGORITHM',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
      tags: [],
    },
  ],
  evidenceItems: [
    {
      id: 'evi-001',
      hypothesisMatrixId: 'matrix-001',
      description: 'Wickr handle "qv01secure" appears in both darknet listing and seized device contacts',
      sourceReferences: [
        { evidenceId: 'evd-001', evidenceType: 'darknet_listing' },
        { evidenceId: 'evd-004', evidenceType: 'seized_device' },
      ],
      isDiagnostic: true,
      diagnosticWeight: 0.85,
      credibilityScore: 0.90,
      ratings: {
        'hyp-001': ConsistencyRating.VERY_CONSISTENT,
        'hyp-002': ConsistencyRating.CONSISTENT,
        'hyp-003': ConsistencyRating.INCONSISTENT,
      },
      addedBy: 'ALGORITHM',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
    },
    {
      id: 'evi-002',
      hypothesisMatrixId: 'matrix-001',
      description: 'Bitcoin wallet on seized device matches the address in darknet listing and receives drug payment amounts',
      sourceReferences: [
        { evidenceId: 'evd-001', evidenceType: 'darknet_listing' },
        { evidenceId: 'evd-003', evidenceType: 'blockchain_tx' },
        { evidenceId: 'evd-004', evidenceType: 'seized_device' },
      ],
      isDiagnostic: true,
      diagnosticWeight: 0.90,
      credibilityScore: 0.88,
      ratings: {
        'hyp-001': ConsistencyRating.VERY_CONSISTENT,
        'hyp-002': ConsistencyRating.INCONSISTENT,
        'hyp-003': ConsistencyRating.VERY_INCONSISTENT,
      },
      addedBy: 'ALGORITHM',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
    },
    {
      id: 'evi-003',
      hypothesisMatrixId: 'matrix-001',
      description: 'Telegram channel @qvend_order_01 found logged in on seized device with 847 messages',
      sourceReferences: [
        { evidenceId: 'evd-004', evidenceType: 'seized_device' },
      ],
      isDiagnostic: true,
      diagnosticWeight: 0.70,
      credibilityScore: 0.85,
      ratings: {
        'hyp-001': ConsistencyRating.CONSISTENT,
        'hyp-002': ConsistencyRating.INCONSISTENT,
        'hyp-003': ConsistencyRating.VERY_INCONSISTENT,
      },
      addedBy: 'ALGORITHM',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
    },
    {
      id: 'evi-004',
      hypothesisMatrixId: 'matrix-001',
      description: 'Device seized from shared residential address — multiple occupants possible',
      sourceReferences: [
        { evidenceId: 'evd-004', evidenceType: 'seized_device' },
      ],
      isDiagnostic: true,
      diagnosticWeight: 0.60,
      credibilityScore: 0.75,
      ratings: {
        'hyp-001': ConsistencyRating.NEUTRAL,
        'hyp-002': ConsistencyRating.CONSISTENT,
        'hyp-003': ConsistencyRating.CONSISTENT,
      },
      addedBy: 'INVESTIGATOR',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
    },
  ],
  alternativeExplanations: [
    {
      id: 'alt-001',
      hypothesisMatrixId: 'matrix-001',
      relatedHypothesisId: 'hyp-003',
      title: 'Credential Theft Scenario',
      description: 'The Wickr handle, Telegram account, and Bitcoin wallet private keys may have been stolen from the true operator and installed on this device without the owner\'s knowledge or participation.',
      plausibilityScore: 0.15,
      requiredFalsifyingEvidence: [
        'Operational messages sent from device\'s network connection timestamps',
        'PGP key stored on device matches vendor listing signature',
        'Financial transactions initiated from device IP address',
      ],
      recommendedInvestigationStep: 'Forensic timeline analysis of device login activity and comparison with vendor posting activity timestamps',
      isResolved: false,
      generatedBy: 'RED_TEAM_PROTOCOL',
      addedAt: '2026-08-14T15:30:00Z',
      investigatorNotes: [],
    },
  ],
  leadingHypothesisId: 'hyp-001',
  lastRecalculatedAt: '2026-08-14T16:00:00Z',
  redTeamCompleted: false,
  sufficientForAction: false,
  status: 'ACTIVE',
  createdAt: '2026-08-14T15:30:00Z',
  updatedAt: '2026-08-14T16:00:00Z',
  createdById: 'SYSTEM',
  auditHistory: [],
  tags: [],
};

// ─── Mock Case ─────────────────────────────────────────────────────────────────

export const MOCK_CASE = {
  id: 'case-001',
  caseNumber: 'CH-DRG-2026-00841',
  type: CaseType.DARKNET_VENDOR,
  status: CaseStatus.ACTIVE,
  title: 'Operation Synthetic Cobweb — Dark Web Opioid Vendor Network',
  summary:
    'Investigation into a synthetic opioid distribution network operating via darknet marketplaces ' +
    'and encrypted messaging channels. A darknet vendor identity "QuantumVend_01" has been identified ' +
    'as a potential high-volume supplier. Multi-source digital intelligence has been collected and ' +
    'correlation is underway. Investigator verification required at each stage.',
  classification: ClassificationLevel.CONFIDENTIAL,
  leadInvestigatorId: 'inv-001',
  leadInvestigatorName: 'DC Investigator 1',
  assignedInvestigatorIds: ['inv-001', 'inv-002'],
  entityIds: ['ent-001'],
  evidenceIds: ['evd-001', 'evd-002', 'evd-003', 'evd-004'],
  leadIds: ['lead-001'],
  hypothesisMatrixIds: ['matrix-001'],
  timelineEventIds: [],
  stats: {
    totalEvidence: 4,
    processedEvidence: 4,
    entitiesIdentified: 1,
    entitiesVerified: 0,
    activeLeads: 1,
    criticalLeads: 0,
    openHypotheses: 3,
    evidenceStrengthAverage: 0.72,
    lastActivityAt: '2026-08-14T16:00:00Z',
  },
  openedAt: '2026-08-10T08:00:00Z',
  updatedAt: '2026-08-14T16:00:00Z',
  investigatorNotes: [],
  auditHistory: [],
  tags: [
    { key: 'drug_type', value: 'synthetic_opioid', source: 'ALGORITHM' },
    { key: 'operation', value: 'synthetic_cobweb', source: 'INVESTIGATOR' },
  ],
};

// ─── Dashboard Statistics ─────────────────────────────────────────────────────

export const MOCK_DASHBOARD_STATS = {
  activeCases: 3,
  totalEvidence: 127,
  pendingReview: 12,
  activeLeads: 8,
  criticalLeads: 2,
  entitiesIdentified: 14,
  verifiedEntities: 3,
  pendingVerification: 11,
  blockchainAddressesTracked: 47,
  darkwebListingsMonitored: 23,
  telegramChannelsWatched: 6,
  evidenceIngestionRate: '2.4/hr',
  lastCrawlTimestamp: '2026-08-25T00:05:00Z',
};
