/**
 * MYCELIUM — Relationship, Signal & Graph Types
 * ─────────────────────────────────────────────────────────────────────────────
 * Represents relationships between entities in the knowledge graph,
 * and the signals that support those relationships.
 */

import type {
  ID,
  ISOTimestamp,
  ConfidenceScore,
  ConfidenceLevel,
  VerificationStatus,
  EvidenceWeighting,
  InvestigatorNote,
  Tag,
} from './common';

// ─── Relationship Types ────────────────────────────────────────────────────────

export enum RelationshipType {
  // Criminal Network
  CO_CONSPIRATOR = 'CO_CONSPIRATOR',
  SUPPLIER_OF = 'SUPPLIER_OF',
  CUSTOMER_OF = 'CUSTOMER_OF',
  DISTRIBUTOR_FOR = 'DISTRIBUTOR_FOR',
  MONEY_LAUNDERING_FOR = 'MONEY_LAUNDERING_FOR',
  COURIER_FOR = 'COURIER_FOR',

  // Communications
  COMMUNICATES_WITH = 'COMMUNICATES_WITH',
  OPERATES_CHANNEL = 'OPERATES_CHANNEL',
  SHARES_CHANNEL = 'SHARES_CHANNEL',

  // Financial
  SENDS_FUNDS_TO = 'SENDS_FUNDS_TO',
  RECEIVES_FUNDS_FROM = 'RECEIVES_FUNDS_FROM',
  CO_OWNS_WALLET = 'CO_OWNS_WALLET',
  USES_SAME_EXCHANGE = 'USES_SAME_EXCHANGE',

  // Infrastructure
  OPERATES = 'OPERATES',
  CO_LOCATED_WITH = 'CO_LOCATED_WITH',
  HOSTED_BY = 'HOSTED_BY',

  // Identity
  SAME_PERSON_AS = 'SAME_PERSON_AS',    // Entity resolution result — REQUIRES HIGH CONFIDENCE
  KNOWN_ALIAS_OF = 'KNOWN_ALIAS_OF',

  // Physical
  USES_DROP_AT = 'USES_DROP_AT',
  CO_LOCATED_AT = 'CO_LOCATED_AT',

  // Organizational
  MEMBER_OF = 'MEMBER_OF',
  LEADS = 'LEADS',

  UNKNOWN = 'UNKNOWN',
}

// ─── Signal ────────────────────────────────────────────────────────────────────

export enum SignalType {
  // Identity signals
  SHARED_USERNAME = 'SHARED_USERNAME',
  SHARED_PGP_KEY = 'SHARED_PGP_KEY',
  SHARED_PHONE_NUMBER = 'SHARED_PHONE_NUMBER',
  SHARED_EMAIL = 'SHARED_EMAIL',
  SIMILAR_WRITING_STYLE = 'SIMILAR_WRITING_STYLE',

  // Behavioral
  SHARED_OPERATIONAL_HOURS = 'SHARED_OPERATIONAL_HOURS',
  SHARED_GEOLOCATION = 'SHARED_GEOLOCATION',
  SHARED_PRODUCT_TEMPLATE = 'SHARED_PRODUCT_TEMPLATE',

  // Financial
  CO_SPENDING_HEURISTIC = 'CO_SPENDING_HEURISTIC',
  SHARED_EXCHANGE_DEPOSIT = 'SHARED_EXCHANGE_DEPOSIT',
  TRANSACTION_CHAIN = 'TRANSACTION_CHAIN',

  // Infrastructure
  SHARED_IP_ADDRESS = 'SHARED_IP_ADDRESS',
  SHARED_SSL_CERTIFICATE = 'SHARED_SSL_CERTIFICATE',
  SHARED_SERVER = 'SHARED_SERVER',

  // Communication
  DIRECT_MESSAGE = 'DIRECT_MESSAGE',
  SHARED_CHANNEL = 'SHARED_CHANNEL',
  COMMON_CONTACT = 'COMMON_CONTACT',

  // Dark web
  VENDOR_PRODUCT_OVERLAP = 'VENDOR_PRODUCT_OVERLAP',
  SHARED_ONION_INFRASTRUCTURE = 'SHARED_ONION_INFRASTRUCTURE',
  PGP_SIGNATURE_MATCH = 'PGP_SIGNATURE_MATCH',
}

/**
 * A signal is a single piece of evidence that supports a relationship
 * between two entities. Multiple signals form a relationship.
 */
export interface Signal {
  id: ID;
  relationshipId: ID;
  type: SignalType;

  description: string;
  rawValue?: string;                    // The actual matching value (e.g. shared address)

  confidence: ConfidenceScore;
  evidenceIds: ID[];                    // Source evidence artifacts
  detectedAt: ISOTimestamp;
  detectedBy: 'ALGORITHM' | 'INVESTIGATOR' | 'IMPORT';

  // Is this signal uniquely diagnostic?
  isDiagnostic: boolean;
  diagnosticRationale?: string;

  investigatorNotes: InvestigatorNote[];
}

// ─── Relationship ─────────────────────────────────────────────────────────────

/**
 * A potentially-identified relationship between two entities.
 *
 * IMPORTANT: A relationship is an ANALYTICAL ASSERTION, not a fact.
 * It requires investigator verification before any official action.
 */
export interface Relationship {
  id: ID;
  caseId?: ID;

  sourceEntityId: ID;
  targetEntityId: ID;
  type: RelationshipType;

  // Direction
  isBidirectional: boolean;

  // Evidence Base
  signals: Signal[];
  evidenceWeighting: EvidenceWeighting;

  // Computed strength
  overallConfidence: ConfidenceScore;
  overallConfidenceLevel: ConfidenceLevel;
  signalCount: number;

  // Temporal
  firstObservedAt?: ISOTimestamp;
  lastObservedAt?: ISOTimestamp;
  estimatedStartDate?: ISOTimestamp;
  estimatedEndDate?: ISOTimestamp;
  isOngoing: boolean;

  // Investigator
  verificationStatus: VerificationStatus;
  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
  createdAt: ISOTimestamp;
  updatedAt: ISOTimestamp;
}

// ─── Knowledge Graph State ─────────────────────────────────────────────────────

export interface KnowledgeGraphNode {
  id: ID;
  entityId: ID;
  entityType: string;
  displayName: string;
  riskScore?: number;
  confidenceLevel: ConfidenceLevel;
  verificationStatus: VerificationStatus;
  // Layout
  x?: number;
  y?: number;
  size?: number;
  color?: string;
}

export interface KnowledgeGraphEdge {
  id: ID;
  relationshipId: ID;
  sourceNodeId: ID;
  targetNodeId: ID;
  type: RelationshipType;
  confidence: ConfidenceScore;
  signalCount: number;
  label?: string;
  width?: number;
  color?: string;
}

export interface KnowledgeGraph {
  id: ID;
  caseId?: ID;
  nodes: KnowledgeGraphNode[];
  edges: KnowledgeGraphEdge[];
  lastUpdated: ISOTimestamp;
  stats: {
    totalNodes: number;
    totalEdges: number;
    suspectNodes: number;
    pendingReviewEdges: number;
    averageConfidence: number;
  };
}
