/**
 * MYCELIUM — Evidence Domain Model
 * ─────────────────────────────────────────────────────────────────────────────
 * Represents every digital artifact ingested into the intelligence platform.
 *
 * Critical Design Rule: An EvidenceArtifact is NEVER a conclusion.
 * It is a raw or normalized piece of data with chain of custody.
 */

import type {
  ID,
  ISOTimestamp,
  ConfidenceScore,
  ProcessingStatus,
  ClassificationLevel,
  ProcessingEvent,
  InvestigatorNote,
  AuditEntry,
  GeoCoordinate,
  Tag,
} from './common';

// ─── Evidence Source Types ────────────────────────────────────────────────────

export enum EvidenceSourceType {
  DARKNET_MARKETPLACE = 'DARKNET_MARKETPLACE',   // e.g. HYDRA, AlphaBay-style listings
  DARKNET_FORUM = 'DARKNET_FORUM',               // Forum posts, vendor profiles
  TELEGRAM_CHANNEL = 'TELEGRAM_CHANNEL',         // Telegram message / group
  TELEGRAM_MESSAGE = 'TELEGRAM_MESSAGE',         // Individual message
  BLOCKCHAIN_TRANSACTION = 'BLOCKCHAIN_TRANSACTION',
  BLOCKCHAIN_ADDRESS = 'BLOCKCHAIN_ADDRESS',
  SOCIAL_MEDIA_POST = 'SOCIAL_MEDIA_POST',       // Instagram, Twitter, etc.
  SEIZED_DEVICE = 'SEIZED_DEVICE',               // Data from seized phone/laptop
  DOCUMENT = 'DOCUMENT',                        // PDF, DOCX, scanned file
  IMAGE = 'IMAGE',                               // Photo with potential metadata
  VIDEO = 'VIDEO',                               // Video content
  PHONE_RECORD = 'PHONE_RECORD',                 // CDR / IPDR data
  FINANCIAL_RECORD = 'FINANCIAL_RECORD',         // Bank statements, payment apps
  SURVEILLANCE_LOG = 'SURVEILLANCE_LOG',         // Physical/CCTV log entry
  INFORMANT_REPORT = 'INFORMANT_REPORT',         // Human intelligence
  OSINT_SCRAPE = 'OSINT_SCRAPE',                 // Open source web scrape
  IMPORT_CSV = 'IMPORT_CSV',                    // Bulk CSV import
  API_FEED = 'API_FEED',                         // External intelligence feed
  MANUAL_ENTRY = 'MANUAL_ENTRY',                 // Investigator manual input
}

export enum EvidenceMediaType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  BINARY = 'BINARY',
  STRUCTURED_JSON = 'STRUCTURED_JSON',
  STRUCTURED_CSV = 'STRUCTURED_CSV',
}

// ─── Evidence Source ──────────────────────────────────────────────────────────

/**
 * Describes WHERE a piece of evidence came from.
 * Preserved verbatim for chain of custody.
 */
export interface EvidenceSource {
  id: ID;
  name: string;                         // Human-readable source name
  type: EvidenceSourceType;
  platform?: string;                    // e.g. "Telegram", "Bitcoin", "Instagram"
  url?: string;                         // Original URL if applicable
  onionUrl?: string;                    // .onion address for dark web sources
  collectionMethod: 'AUTOMATED_CRAWL' | 'MANUAL_DOWNLOAD' | 'DEVICE_SEIZURE' | 'API_PULL' | 'INFORMANT';
  collectionAgentId?: string;           // Which crawler/agent collected this
  collectionTimestamp: ISOTimestamp;
  isLive: boolean;                      // Whether source is actively monitored
  reliabilityScore?: ConfidenceScore;   // Historical accuracy of this source
  notes?: string;
  tags: Tag[];
}

// ─── Extraction Results ───────────────────────────────────────────────────────

/** An entity reference extracted from evidence (not yet resolved) */
export interface ExtractedReference {
  extractedValue: string;       // Raw extracted string
  type: string;                 // e.g. 'phone', 'crypto_address', 'username'
  normalisedValue?: string;     // Cleaned/standardised version
  confidence: ConfidenceScore;
  method: 'REGEX' | 'NLP' | 'ML_CLASSIFIER' | 'MANUAL';
  byteOffset?: number;
  excerpt?: string;
}

// ─── Image Intelligence ────────────────────────────────────────────────────────

export interface ImageIntelligence {
  hasExifData: boolean;
  gpsCoordinates?: GeoCoordinate;       // Extracted GPS from EXIF
  cameraMake?: string;
  cameraModel?: string;
  captureTimestamp?: ISOTimestamp;       // From EXIF
  hasModificationIndicators?: boolean;
  detectedObjects?: string[];           // ML object detection results
  detectedText?: string;               // OCR extracted text
  drugProductIndicators?: string[];    // Detected drug-related imagery
}

// ─── Core Evidence Artifact ────────────────────────────────────────────────────

/**
 * The foundational unit of MYCELIUM intelligence.
 * Every analytical conclusion traces back to one or more EvidenceArtifacts.
 */
export interface EvidenceArtifact {
  id: ID;
  caseId?: ID;                              // Associated case (optional)
  source: EvidenceSource;

  // Classification & Security
  classification: ClassificationLevel;

  // Content
  mediaType: EvidenceMediaType;
  rawContent?: string;                      // Original text/JSON content
  normalizedContent?: string;               // Normalized version
  contentHash: string;                      // SHA-256 of original content
  contentSizeBytes?: number;

  // Timestamps
  acquisitionTimestamp: ISOTimestamp;       // When MYCELIUM received it
  eventTimestamp?: ISOTimestamp;            // When the event actually occurred
  processedTimestamp?: ISOTimestamp;

  // Processing
  status: ProcessingStatus;
  processingHistory: ProcessingEvent[];

  // Extractions
  extractedReferences: ExtractedReference[];
  imageIntelligence?: ImageIntelligence;

  // Provenance
  ingestionOperatorId?: string;             // Who/what ingested this
  cryptographicSignature?: string;          // Ed25519 signature of content hash
  merkleLeafHash?: string;                  // Position in audit Merkle tree

  // Annotation
  investigatorNotes: InvestigatorNote[];
  auditHistory: AuditEntry[];
  tags: Tag[];

  // Integrity flags
  isRedacted: boolean;                      // Content has been redacted
  isPrimary: boolean;                       // Primary vs derived evidence
  parentEvidenceId?: ID;                    // For derived/processed versions
}

// ─── Drug Listing ─────────────────────────────────────────────────────────────

export enum DrugType {
  COCAINE = 'COCAINE',
  HEROIN = 'HEROIN',
  METHAMPHETAMINE = 'METHAMPHETAMINE',
  MDMA = 'MDMA',
  FENTANYL = 'FENTANYL',
  CANNABIS = 'CANNABIS',
  LSD = 'LSD',
  KETAMINE = 'KETAMINE',
  OPIOID_SYNTHETIC = 'OPIOID_SYNTHETIC',
  PRESCRIPTION_CONTROLLED = 'PRESCRIPTION_CONTROLLED',
  UNKNOWN = 'UNKNOWN',
}

export enum DrugUnit {
  GRAM = 'g',
  MILLIGRAM = 'mg',
  KILOGRAM = 'kg',
  UNIT = 'unit',
  OUNCE = 'oz',
  POUND = 'lb',
}

/** A drug marketplace listing extracted from evidence */
export interface DrugListing {
  id: ID;
  evidenceId: ID;                           // Parent evidence artifact

  vendorHandle?: string;
  vendorPgpFingerprint?: string;

  title?: string;
  description?: string;
  detectedDrugType: DrugType;
  detectedDrugTypeConfidence: ConfidenceScore;
  quantity?: number;
  unit?: DrugUnit;
  priceAmount?: number;
  priceCurrency?: string;                   // 'BTC', 'XMR', 'USD', etc.
  cryptoPaymentAddresses: string[];

  marketplace?: string;                     // e.g. 'AlphaBay', 'Tor Market'
  listingUrl?: string;
  onionUrl?: string;

  shippingOrigin?: string;                  // Country/region
  shippingDestinations?: string[];

  // ML Classification
  classificationMethod: 'KEYWORD_MATCH' | 'ML_CLASSIFIER' | 'LLM' | 'MANUAL';
  classificationConfidence: ConfidenceScore;
  rawClassificationInput?: string;

  extractedTimestamp: ISOTimestamp;
  isActive?: boolean;

  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

// ─── Channel / Communication ───────────────────────────────────────────────────

export enum ChannelType {
  TELEGRAM = 'TELEGRAM',
  WICKR = 'WICKR',
  SESSION = 'SESSION',
  SIGNAL = 'SIGNAL',
  WHATSAPP = 'WHATSAPP',
  DARKNET_FORUM = 'DARKNET_FORUM',
  IRC = 'IRC',
  EMAIL = 'EMAIL',
  SMS = 'SMS',
  UNKNOWN_ENCRYPTED = 'UNKNOWN_ENCRYPTED',
}

/** A communication channel associated with drug operations */
export interface CommunicationChannel {
  id: ID;
  evidenceId: ID;

  type: ChannelType;
  identifier: string;                       // Channel ID, username, group name
  displayName?: string;
  memberCount?: number;
  description?: string;
  isPublic: boolean;
  joinUrl?: string;

  // Crypto payment handles embedded in channel
  embeddedCryptoAddresses: string[];
  embeddedContactHandles: string[];

  firstSeen: ISOTimestamp;
  lastActive?: ISOTimestamp;

  investigatorNotes: InvestigatorNote[];
  tags: Tag[];
}

// ─── Timeline Event from Evidence ────────────────────────────────────────────

export interface EvidenceTimelineMarker {
  evidenceId: ID;
  timestamp: ISOTimestamp;
  timestampConfidence: ConfidenceScore;
  description: string;
  type: string;
}
