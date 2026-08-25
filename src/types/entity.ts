/**
 * MYCELIUM — Entity Domain Model
 * ─────────────────────────────────────────────────────────────────────────────
 * An "entity" is a real-world person, organization, infrastructure node, or
 * digital identity that MYCELIUM has resolved from fragmented evidence.
 *
 * CRITICAL DESIGN RULE:
 * ─────────────────────
 * An entity is NEVER described as "confirmed" or "identified" based solely
 * on algorithmic matching. Entities carry:
 *   • confidence scores for all attribute associations
 *   • supporting evidence references
 *   • contradicting evidence references
 *   • alternative explanations
 *   • investigator verification status
 *
 * The platform represents POTENTIAL ASSOCIATIONS, not facts.
 */

import type {
  ID,
  ISOTimestamp,
  ConfidenceScore,
  ConfidenceLevel,
  VerificationStatus,
  ProcessingEvent,
  SourceReference,
  InvestigatorNote,
  AuditEntry,
  GeoCoordinate,
  EvidenceWeighting,
  Tag,
} from './common';

// ─── Entity Types ─────────────────────────────────────────────────────────────

export enum EntityType {
  PERSON = 'PERSON',
  ORGANIZATION = 'ORGANIZATION',
  VENDOR = 'VENDOR',              // Dark web vendor identity
  SYNDICATE = 'SYNDICATE',        // Suspected trafficking group
  INFRASTRUCTURE = 'INFRASTRUCTURE',  // Server, IP, domain
  FINANCIAL_ACCOUNT = 'FINANCIAL_ACCOUNT',
  DEVICE = 'DEVICE',
  LOCATION = 'LOCATION',          // Physical location / drop site
  UNKNOWN = 'UNKNOWN',
}

// ─── Alias ────────────────────────────────────────────────────────────────────

/**
 * A digital identity or alias attributed to an entity.
 * Multiple aliases may be linked to one entity via entity resolution.
 * The link itself has a confidence score and evidence weighting.
 */
export interface Alias {
  id: ID;
  entityId?: ID;                          // The resolved entity (if linked)

  value: string;                          // The raw alias string
  type: AliasType;
  platform?: string;                      // Platform where found

  // Attribution confidence to the parent entity
  attributionConfidence: ConfidenceScore;
  attributionConfidenceLevel: ConfidenceLevel;
  attributionEvidence: EvidenceWeighting;
  verificationStatus: VerificationStatus;

  firstSeen: ISOTimestamp;
  lastSeen?: ISOTimestamp;
  isActive?: boolean;

  sourceReferences: SourceReference[];
  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

export enum AliasType {
  USERNAME = 'USERNAME',
  PGP_FINGERPRINT = 'PGP_FINGERPRINT',
  EMAIL_ADDRESS = 'EMAIL_ADDRESS',
  PHONE_NUMBER = 'PHONE_NUMBER',
  TELEGRAM_HANDLE = 'TELEGRAM_HANDLE',
  WICKR_HANDLE = 'WICKR_HANDLE',
  SESSION_ID = 'SESSION_ID',
  REAL_NAME = 'REAL_NAME',
  ALIAS_NAME = 'ALIAS_NAME',             // Known alias / street name
  PASSPORT_NUMBER = 'PASSPORT_NUMBER',
  NATIONAL_ID = 'NATIONAL_ID',
  VEHICLE_REG = 'VEHICLE_REG',
  IP_ADDRESS = 'IP_ADDRESS',
  MAC_ADDRESS = 'MAC_ADDRESS',
  DEVICE_IMEI = 'DEVICE_IMEI',
  DEVICE_IMSI = 'DEVICE_IMSI',
  UNKNOWN = 'UNKNOWN',
}

// ─── Crypto Wallet ────────────────────────────────────────────────────────────

export enum BlockchainNetwork {
  BITCOIN = 'BITCOIN',
  ETHEREUM = 'ETHEREUM',
  MONERO = 'MONERO',
  TRON = 'TRON',                // USDT-TRC20 common for drug payments
  LITECOIN = 'LITECOIN',
  DASH = 'DASH',
  ZCASH = 'ZCASH',
  UNKNOWN = 'UNKNOWN',
}

export enum WalletClusterMethod {
  CO_SPENDING_HEURISTIC = 'CO_SPENDING_HEURISTIC',      // Common-input ownership
  CHANGE_ADDRESS_HEURISTIC = 'CHANGE_ADDRESS_HEURISTIC',
  DUST_ATTACK_LINKING = 'DUST_ATTACK_LINKING',
  EXCHANGE_TAG = 'EXCHANGE_TAG',
  MANUAL_INVESTIGATOR = 'MANUAL_INVESTIGATOR',
}

/**
 * A cryptocurrency wallet address with forensic metadata.
 * May be attributed to an entity with a specific confidence score.
 */
export interface Wallet {
  id: ID;
  entityId?: ID;                          // Attributed entity (if resolved)

  address: string;
  network: BlockchainNetwork;
  label?: string;                         // Known exchange or service tag

  // Clustering
  walletClusterId?: string;               // UnionFind cluster identifier
  clusterMethod?: WalletClusterMethod;
  clusterConfidence?: ConfidenceScore;
  clusterSize?: number;                   // Number of co-clustered addresses

  // Attribution
  attributionConfidence?: ConfidenceScore;
  attributionConfidenceLevel?: ConfidenceLevel;
  attributionEvidence?: EvidenceWeighting;

  // Financial summary (populated from blockchain trace)
  totalReceivedNative?: number;           // In native currency
  totalSentNative?: number;
  balanceNative?: number;
  totalReceivedUSD?: number;
  firstTxTimestamp?: ISOTimestamp;
  lastTxTimestamp?: ISOTimestamp;
  txCount?: number;

  // Risk flags
  isMixer?: boolean;
  isExchange?: boolean;
  hasHighRiskCounterparties?: boolean;
  riskScore?: ConfidenceScore;            // 0.0 (clean) – 1.0 (high risk)

  verificationStatus: VerificationStatus;
  sourceReferences: SourceReference[];
  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

// ─── Transaction ─────────────────────────────────────────────────────────────

export interface Transaction {
  id: ID;
  network: BlockchainNetwork;
  txHash: string;
  blockNumber?: number;
  timestamp?: ISOTimestamp;

  inputs: TransactionIO[];
  outputs: TransactionIO[];

  fee?: number;
  feeUSD?: number;
  totalValueNative?: number;
  totalValueUSD?: number;

  // Forensic flags
  isCoinJoin?: boolean;
  isMixerOutput?: boolean;
  isPeelingChain?: boolean;
  hopDepth?: number;                      // Distance from known suspicious origin

  sourceReferences: SourceReference[];
  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

export interface TransactionIO {
  address: string;
  walletId?: ID;                          // Linked Wallet object if resolved
  valueNative: number;
  valueUSD?: number;
  isChange?: boolean;
}

// ─── Infrastructure ────────────────────────────────────────────────────────────

export enum InfrastructureType {
  IP_ADDRESS = 'IP_ADDRESS',
  DOMAIN = 'DOMAIN',
  ONION_DOMAIN = 'ONION_DOMAIN',
  SERVER = 'SERVER',
  CDN = 'CDN',
  VPN_EXIT = 'VPN_EXIT',
  TOR_EXIT_NODE = 'TOR_EXIT_NODE',
}

/**
 * An infrastructure node (IP, domain, onion address) associated with
 * drug operations or suspect communications.
 */
export interface Infrastructure {
  id: ID;
  entityId?: ID;

  type: InfrastructureType;
  value: string;                          // IP address, domain name, etc.

  // Deanonymization signals (from OnionScan-style analysis)
  deanonymizationSignals: DeanonymizationSignal[];

  // WHOIS / Hosting
  registrar?: string;
  registrationDate?: ISOTimestamp;
  registrantCountry?: string;
  asn?: string;
  hostingProvider?: string;

  // Geolocation (approximate)
  geoApproximate?: GeoCoordinate;
  geoCountry?: string;
  geoCity?: string;

  firstSeen: ISOTimestamp;
  lastSeen?: ISOTimestamp;
  isActive?: boolean;
  isKnownBadActor?: boolean;

  attributionConfidence?: ConfidenceScore;
  attributionEvidence?: EvidenceWeighting;

  verificationStatus: VerificationStatus;
  sourceReferences: SourceReference[];
  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

export enum DeanonymizationSignalType {
  APACHE_MOD_STATUS_LEAK = 'APACHE_MOD_STATUS_LEAK',
  EXIF_GPS_COORDINATES = 'EXIF_GPS_COORDINATES',
  EXIF_CAMERA_SERIAL = 'EXIF_CAMERA_SERIAL',
  PGP_KEY_CLEARNET_MATCH = 'PGP_KEY_CLEARNET_MATCH',
  BITCOIN_ADDRESS_REUSE = 'BITCOIN_ADDRESS_REUSE',
  SSH_HOST_KEY_REUSE = 'SSH_HOST_KEY_REUSE',
  SSL_CERTIFICATE_MATCH = 'SSL_CERTIFICATE_MATCH',
  DIRECTORY_LISTING_LEAK = 'DIRECTORY_LISTING_LEAK',
  JAVASCRIPT_FINGERPRINT = 'JAVASCRIPT_FINGERPRINT',
  TIMING_CORRELATION = 'TIMING_CORRELATION',
}

export interface DeanonymizationSignal {
  type: DeanonymizationSignalType;
  value?: string;
  description: string;
  confidence: ConfidenceScore;
  detectedAt: ISOTimestamp;
  sourceReferences: SourceReference[];
}

// ─── Entity ────────────────────────────────────────────────────────────────────

/**
 * A resolved entity in the MYCELIUM knowledge graph.
 *
 * IMPORTANT: "resolved" does NOT mean "confirmed".
 * It means MYCELIUM has algorithmically linked multiple digital identifiers
 * together with a specific confidence score and evidence weighting.
 *
 * Investigators must VERIFY all entity resolutions.
 */
export interface Entity {
  id: ID;
  caseId?: ID;
  type: EntityType;

  // Display Name — may be a pseudonym, alias, or partial real name
  displayName: string;

  // How this entity was created
  resolutionMethod: 'ALGORITHM' | 'INVESTIGATOR' | 'IMPORT' | 'INFORMANT';
  overallConfidence: ConfidenceScore;
  overallConfidenceLevel: ConfidenceLevel;
  verificationStatus: VerificationStatus;

  // Associated digital identifiers
  aliases: Alias[];
  wallets: Wallet[];
  infrastructure: Infrastructure[];

  // Risk Assessment
  riskScore?: ConfidenceScore;            // 0.0 – 1.0
  riskFactors?: string[];

  // Biographic attributes (extremely uncertain — always carry confidence)
  probableCountry?: AttributedValue<string>;
  probableCity?: AttributedValue<string>;
  probableLanguages?: AttributedValue<string>[];
  estimatedAge?: AttributedValue<string>;
  gender?: AttributedValue<string>;

  // Evidence weighting
  evidenceWeighting: EvidenceWeighting;

  // Processing
  processingHistory: ProcessingEvent[];
  createdAt: ISOTimestamp;
  updatedAt: ISOTimestamp;

  // Annotation
  investigatorNotes: InvestigatorNote[];
  auditHistory: AuditEntry[];
  tags: Tag[];
}

/**
 * A value attribution: the value itself, plus the evidence and confidence
 * that supports it. Used for uncertain attributes on entities.
 */
export interface AttributedValue<T> {
  value: T;
  confidence: ConfidenceScore;
  sourceReferences: SourceReference[];
  alternativeValues?: Array<{ value: T; confidence: ConfidenceScore }>;
}
