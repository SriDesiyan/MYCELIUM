/**
 * MYCELIUM — Original Knowledge Graph Engine
 * ─────────────────────────────────────────────────────────────────────────────
 * Comprehensive multi-relational intelligence graph supporting all 9 canonical
 * MYCELIUM node types and 9 forensic edge relationship types.
 *
 * Node Types:
 *   1. Person / Unknown Entity
 *   2. Alias
 *   3. Listing
 *   4. Wallet
 *   5. Transaction
 *   6. Channel
 *   7. Domain
 *   8. Infrastructure
 *   9. Evidence
 *
 * Edge Relationship Types:
 *   1. SAME_IDENTIFIER
 *   2. POSSIBLE_ASSOCIATION
 *   3. TRANSACTION_WITH
 *   4. LISTED_ON
 *   5. COMMUNICATES_VIA
 *   6. HOSTED_ON
 *   7. REFERENCED_BY
 *   8. SHARED_INFRASTRUCTURE
 *   9. TEMPORALLY_RELATED
 *
 * Every edge carries:
 *   - evidenceReferences (direct SHA-256 backed artifacts)
 *   - strength (0.0 to 1.0)
 *   - temporalContext (first seen, last seen, interval)
 *   - relationshipType
 *   - alternativeInterpretation (explicit alternative counter-explanation)
 */

import { generateId, now } from '@/lib/utils';

export enum GraphNodeType {
  PERSON_UNKNOWN = 'PERSON_UNKNOWN',
  ALIAS = 'ALIAS',
  LISTING = 'LISTING',
  WALLET = 'WALLET',
  TRANSACTION = 'TRANSACTION',
  CHANNEL = 'CHANNEL',
  DOMAIN = 'DOMAIN',
  INFRASTRUCTURE = 'INFRASTRUCTURE',
  EVIDENCE = 'EVIDENCE',
}

export enum GraphEdgeType {
  SAME_IDENTIFIER = 'SAME_IDENTIFIER',
  POSSIBLE_ASSOCIATION = 'POSSIBLE_ASSOCIATION',
  TRANSACTION_WITH = 'TRANSACTION_WITH',
  LISTED_ON = 'LISTED_ON',
  COMMUNICATES_VIA = 'COMMUNICATES_VIA',
  HOSTED_ON = 'HOSTED_ON',
  REFERENCED_BY = 'REFERENCED_BY',
  SHARED_INFRASTRUCTURE = 'SHARED_INFRASTRUCTURE',
  TEMPORALLY_RELATED = 'TEMPORALLY_RELATED',
}

export interface GranularGraphNode {
  id: string;
  type: GraphNodeType;
  label: string;
  sublabel?: string;
  category: string;
  confidence: number; // 0.0 - 1.0
  isVerified: boolean;
  x: number;
  y: number;
  metadata?: Record<string, unknown>;
}

export interface GranularGraphEdge {
  id: string;
  source: string;
  target: string;
  relationshipType: GraphEdgeType;
  label: string;
  strength: number; // 0.0 - 1.0
  evidenceReferences: string[]; // e.g. ['evd-001', 'evd-004']
  temporalContext: {
    firstSeen: string;
    lastSeen: string;
    description: string;
  };
  alternativeInterpretation: string;
}

export class KnowledgeGraphEngine {
  /**
   * Generates the canonical demonstration knowledge graph containing all 9 node types and 9 edge types.
   */
  static getFullDemoGraph(): { nodes: GranularGraphNode[]; edges: GranularGraphEdge[] } {
    const nodes: GranularGraphNode[] = [
      // 1. Person / Unknown Entity
      {
        id: 'node-person-1',
        type: GraphNodeType.PERSON_UNKNOWN,
        label: 'Suspect Cluster #01 (QuantumVend)',
        sublabel: 'Target Entity',
        category: 'Entity',
        confidence: 0.78,
        isVerified: false,
        x: 480,
        y: 260,
      },
      // 2. Alias
      {
        id: 'node-alias-1',
        type: GraphNodeType.ALIAS,
        label: 'qv01secure (Wickr)',
        sublabel: 'Encrypted Handle',
        category: 'Identity',
        confidence: 0.95,
        isVerified: false,
        x: 680,
        y: 180,
      },
      // 3. Listing
      {
        id: 'node-listing-1',
        type: GraphNodeType.LISTING,
        label: '5g Synth Fentanyl Listing',
        sublabel: '0.0082 BTC ($512)',
        category: 'Commercial',
        confidence: 0.98,
        isVerified: true,
        x: 280,
        y: 120,
      },
      // 4. Wallet
      {
        id: 'node-wallet-1',
        type: GraphNodeType.WALLET,
        label: '1BvBMSEYstWetq...VN2',
        sublabel: 'Bitcoin Deposit Wallet',
        category: 'Financial',
        confidence: 0.99,
        isVerified: true,
        x: 260,
        y: 380,
      },
      // 5. Transaction
      {
        id: 'node-tx-1',
        type: GraphNodeType.TRANSACTION,
        label: 'TX abc123def... (0.0082 BTC)',
        sublabel: 'Block 812445',
        category: 'Financial',
        confidence: 0.99,
        isVerified: true,
        x: 100,
        y: 460,
      },
      // 6. Channel
      {
        id: 'node-channel-1',
        type: GraphNodeType.CHANNEL,
        label: '@qvend_order_01',
        sublabel: 'Telegram Order Channel',
        category: 'Communications',
        confidence: 0.94,
        isVerified: false,
        x: 720,
        y: 340,
      },
      // 7. Domain
      {
        id: 'node-domain-1',
        type: GraphNodeType.DOMAIN,
        label: 'tormarket3xm5mz3.onion',
        sublabel: 'Darknet Market Hidden Service',
        category: 'Infrastructure',
        confidence: 0.99,
        isVerified: true,
        x: 480,
        y: 80,
      },
      // 8. Infrastructure
      {
        id: 'node-infra-1',
        type: GraphNodeType.INFRASTRUCTURE,
        label: 'Server 194.26.29.114 (AS208046)',
        sublabel: 'Apache ModStatus Leaked IP',
        category: 'Infrastructure',
        confidence: 0.88,
        isVerified: false,
        x: 680,
        y: 60,
      },
      // 9. Evidence
      {
        id: 'node-evd-1',
        type: GraphNodeType.EVIDENCE,
        label: 'Seized Samsung S23 Device',
        sublabel: 'Forensic Exhibit evd-004',
        category: 'Evidence Exhibit',
        confidence: 0.99,
        isVerified: true,
        x: 480,
        y: 460,
      },
    ];

    const edges: GranularGraphEdge[] = [
      // 1. SAME_IDENTIFIER
      {
        id: 'edge-1',
        source: 'node-person-1',
        target: 'node-alias-1',
        relationshipType: GraphEdgeType.SAME_IDENTIFIER,
        label: 'SAME_IDENTIFIER',
        strength: 0.92,
        evidenceReferences: ['evd-001', 'evd-002', 'evd-004'],
        temporalContext: {
          firstSeen: '2026-08-10T03:22:00Z',
          lastSeen: '2026-08-14T09:00:00Z',
          description: 'Observed active across 4-day operational cycle',
        },
        alternativeInterpretation: 'Handle could be an impersonation or borrowed identity.',
      },
      // 2. LISTED_ON
      {
        id: 'edge-2',
        source: 'node-listing-1',
        target: 'node-domain-1',
        relationshipType: GraphEdgeType.LISTED_ON,
        label: 'LISTED_ON',
        strength: 0.98,
        evidenceReferences: ['evd-001'],
        temporalContext: {
          firstSeen: '2026-08-10T03:22:00Z',
          lastSeen: '2026-08-10T03:22:00Z',
          description: 'Crawled snapshot on TorMarket',
        },
        alternativeInterpretation: 'Listing could be archived or mirrored by third-party scraper.',
      },
      // 3. POSSIBLE_ASSOCIATION
      {
        id: 'edge-3',
        source: 'node-person-1',
        target: 'node-listing-1',
        relationshipType: GraphEdgeType.POSSIBLE_ASSOCIATION,
        label: 'POSSIBLE_ASSOCIATION',
        strength: 0.86,
        evidenceReferences: ['evd-001', 'evd-004'],
        temporalContext: {
          firstSeen: '2026-08-10T03:22:00Z',
          lastSeen: '2026-08-14T11:00:00Z',
          description: 'Commercial vendor handle matches suspect device',
        },
        alternativeInterpretation: 'Suspect could be customer purchasing from listing rather than vendor.',
      },
      // 4. COMMUNICATES_VIA
      {
        id: 'edge-4',
        source: 'node-person-1',
        target: 'node-channel-1',
        relationshipType: GraphEdgeType.COMMUNICATES_VIA,
        label: 'COMMUNICATES_VIA',
        strength: 0.94,
        evidenceReferences: ['evd-002', 'evd-004'],
        temporalContext: {
          firstSeen: '2026-08-12T10:30:00Z',
          lastSeen: '2026-08-14T09:00:00Z',
          description: 'Client session found logged in on seized hardware',
        },
        alternativeInterpretation: 'Channel may have multiple shared administrators.',
      },
      // 5. TRANSACTION_WITH
      {
        id: 'edge-5',
        source: 'node-wallet-1',
        target: 'node-tx-1',
        relationshipType: GraphEdgeType.TRANSACTION_WITH,
        label: 'TRANSACTION_WITH',
        strength: 0.99,
        evidenceReferences: ['evd-003'],
        temporalContext: {
          firstSeen: '2026-08-11T07:44:32Z',
          lastSeen: '2026-08-11T07:44:32Z',
          description: 'On-chain Bitcoin transaction block 812445',
        },
        alternativeInterpretation: 'Payment could be for non-illicit transaction if wallet is reused.',
      },
      // 6. HOSTED_ON
      {
        id: 'edge-6',
        source: 'node-domain-1',
        target: 'node-infra-1',
        relationshipType: GraphEdgeType.HOSTED_ON,
        label: 'HOSTED_ON',
        strength: 0.88,
        evidenceReferences: ['evd-001'],
        temporalContext: {
          firstSeen: '2026-08-10T03:22:00Z',
          lastSeen: '2026-08-10T03:22:00Z',
          description: 'Apache mod_status IP exposure on hidden service',
        },
        alternativeInterpretation: 'Shared hosting server or reverse proxy IP.',
      },
      // 7. REFERENCED_BY
      {
        id: 'edge-7',
        source: 'node-person-1',
        target: 'node-evd-1',
        relationshipType: GraphEdgeType.REFERENCED_BY,
        label: 'REFERENCED_BY',
        strength: 0.96,
        evidenceReferences: ['evd-004'],
        temporalContext: {
          firstSeen: '2026-08-14T11:00:00Z',
          lastSeen: '2026-08-14T11:00:00Z',
          description: 'Search warrant execution recovery',
        },
        alternativeInterpretation: 'Device found in common area of multi-occupant dwelling.',
      },
      // 8. SHARED_INFRASTRUCTURE
      {
        id: 'edge-8',
        source: 'node-alias-1',
        target: 'node-channel-1',
        relationshipType: GraphEdgeType.SHARED_INFRASTRUCTURE,
        label: 'SHARED_INFRASTRUCTURE',
        strength: 0.89,
        evidenceReferences: ['evd-002'],
        temporalContext: {
          firstSeen: '2026-08-12T10:30:00Z',
          lastSeen: '2026-08-12T10:30:00Z',
          description: 'Telegram bio directs customers to Wickr handle',
        },
        alternativeInterpretation: 'Public handle redirection without verified mutual ownership.',
      },
      // 9. TEMPORALLY_RELATED
      {
        id: 'edge-9',
        source: 'node-tx-1',
        target: 'node-listing-1',
        relationshipType: GraphEdgeType.TEMPORALLY_RELATED,
        label: 'TEMPORALLY_RELATED',
        strength: 0.85,
        evidenceReferences: ['evd-001', 'evd-003'],
        temporalContext: {
          firstSeen: '2026-08-10T03:22:00Z',
          lastSeen: '2026-08-11T07:44:32Z',
          description: 'Crypto payment occurred within 28 hours of listing batch posting',
        },
        alternativeInterpretation: 'Coincidental timing with unrelated drug transaction.',
      },
    ];

    return { nodes, edges };
  }
}
