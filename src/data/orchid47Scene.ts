/**
 * MYCELIUM — ORCHID_47 Intelligence Scene Data
 * ─────────────────────────────────────────────────────────────────────────────
 * Extended 3D scene dataset for the primary demonstration case.
 * Focuses on a fictional synthetic opioid vendor network.
 *
 * ALL DATA IS ENTIRELY SYNTHETIC AND FICTIONAL.
 * No real individuals, organizations, or transactions are referenced.
 * This data exists solely to demonstrate MYCELIUM analytical capabilities.
 */

export type SceneNodeType =
  | 'PERSON_UNKNOWN'
  | 'ALIAS'
  | 'VENDOR_ACCOUNT'
  | 'DRUG_LISTING'
  | 'WALLET'
  | 'TRANSACTION'
  | 'CHANNEL'
  | 'DOMAIN'
  | 'ONION_SERVICE'
  | 'INFRASTRUCTURE'
  | 'EVIDENCE';

export type EdgeSignalType =
  | 'DIRECT'
  | 'RELATIONAL'
  | 'BEHAVIORAL'
  | 'CONTEXTUAL'
  | 'CONTRADICTORY';

export interface SceneNode3D {
  id: string;
  type: SceneNodeType;
  label: string;
  sublabel: string;
  confidence: number;
  isVerified: boolean;
  /** 3D position */
  x: number;
  y: number;
  z: number;
  /** Evidence IDs that reference this node */
  evidenceRefs: string[];
  /** Signal badges to display */
  signals: { type: EdgeSignalType; label: string }[];
  /** Metadata for inspector */
  metadata: Record<string, string>;
  /** Hypotheses about this node */
  hypotheses: { code: string; text: string; support: number; contradict: number }[];
  /** Provenance chain */
  provenance: { stage: string; detail: string; timestamp: string }[];
}

export interface SceneEdge3D {
  id: string;
  source: string;
  target: string;
  signal: EdgeSignalType;
  label: string;
  strength: number;
  particleSpeed: number;
  evidenceRefs: string[];
  alternativeInterpretation: string;
}

// ─── ORCHID_47 3D Scene ───────────────────────────────────────────────────────
// Layout: Orbital clusters with deliberate depth separation
// Y-axis separates logical layers (aliases high, infra low)
// Z-axis provides depth within clusters

export const ORCHID47_NODES: SceneNode3D[] = [
  // ── CENTRAL TARGET ────────────────────────────────────────────────────────
  {
    id: 'n-central',
    type: 'PERSON_UNKNOWN',
    label: 'ORCHID_47',
    sublabel: 'Target Entity Cluster — Synthetic Opioid Vendor',
    confidence: 0.0,  // No confirmed identity
    isVerified: false,
    x: 0, y: 0, z: 0,
    evidenceRefs: ['evd-001', 'evd-002', 'evd-003', 'evd-004'],
    signals: [
      { type: 'DIRECT', label: 'Cross-Platform Alias Match' },
      { type: 'BEHAVIORAL', label: 'Consistent Posting Pattern' },
    ],
    metadata: {
      'First Observed': '2026-03-12T04:17:00Z',
      'Last Observed':  '2026-08-21T22:44:00Z',
      'Status':         'POTENTIAL ASSOCIATION — NOT CONFIRMED',
      'Sufficiency Gate': 'PARTIAL',
      'Case':           'CH-DRG-2026-00841',
    },
    hypotheses: [
      { code: 'H1', text: 'Single vendor operating under multiple aliases across markets', support: 4, contradict: 1 },
      { code: 'H2', text: 'Multiple affiliated individuals sharing infrastructure', support: 2, contradict: 3 },
      { code: 'H3', text: 'Compromised or hijacked account(s) — original entity distinct from current operator', support: 1, contradict: 4 },
      { code: 'H4', text: 'Insufficient evidence — investigator review required', support: 0, contradict: 5 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'TorMarket automated crawler — src-001', timestamp: '2026-08-10T03:22:00Z' },
      { stage: 'NORMALIZATION', detail: 'Alias extraction and Unicode normalization', timestamp: '2026-08-10T03:24:12Z' },
      { stage: 'ENTITY RESOLUTION', detail: 'Multi-signal clustering — confidence 0.78', timestamp: '2026-08-10T03:25:00Z' },
      { stage: 'GRAPH CONNECTION', detail: 'Linked to 9 nodes, 11 edges', timestamp: '2026-08-10T03:25:45Z' },
      { stage: 'INVESTIGATOR REVIEW', detail: 'Awaiting sworn verification — Badge #842', timestamp: '' },
    ],
  },

  // ── ALIAS CLUSTER (orbit r=30, y=8) ───────────────────────────────────────
  {
    id: 'n-alias-1',
    type: 'ALIAS',
    label: 'orchid.vendor',
    sublabel: 'TorMarket handle — 847 sales',
    confidence: 0.81,
    isVerified: false,
    x: 26, y: 8, z: 15,
    evidenceRefs: ['evd-001'],
    signals: [
      { type: 'DIRECT', label: 'Exact Handle Match' },
      { type: 'RELATIONAL', label: 'Shared PGP Key Fragment' },
    ],
    metadata: {
      'Platform':  'TorMarket',
      'Handle':    'orchid.vendor',
      'Sales':     '847',
      'Rating':    '4.9 / 5.0',
      'First Active': '2026-01-14',
      'Last Active':  '2026-08-19',
    },
    hypotheses: [
      { code: 'H1', text: 'Same operator as ORCHID_47 central entity', support: 4, contradict: 0 },
      { code: 'H2', text: 'Separate affiliated vendor using shared branding', support: 1, contradict: 3 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'TorMarket crawler — src-001', timestamp: '2026-08-10T03:22:00Z' },
      { stage: 'NORMALIZATION', detail: 'Handle normalization, lowercase', timestamp: '2026-08-10T03:23:00Z' },
      { stage: 'ENTITY RESOLUTION', detail: 'Clustered with central via PGP overlap', timestamp: '2026-08-10T03:25:00Z' },
    ],
  },
  {
    id: 'n-alias-2',
    type: 'ALIAS',
    label: '0rchid_47',
    sublabel: 'DarkAlley handle — 312 sales',
    confidence: 0.69,
    isVerified: false,
    x: -24, y: 9, z: 18,
    evidenceRefs: ['evd-001'],
    signals: [
      { type: 'BEHAVIORAL', label: 'Writing Style Match (74%)' },
      { type: 'CONTEXTUAL', label: 'Operational Timing Overlap' },
    ],
    metadata: {
      'Platform':  'DarkAlley Market',
      'Handle':    '0rchid_47',
      'Sales':     '312',
      'Rating':    '4.7 / 5.0',
      'First Active': '2026-02-28',
      'Last Active':  '2026-08-15',
    },
    hypotheses: [
      { code: 'H1', text: 'Same operator — deliberate leet substitution pattern', support: 3, contradict: 1 },
      { code: 'H2', text: 'Different operator using similar branding — insufficient to conclude', support: 2, contradict: 2 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'DarkAlley market OSINT — manual collection', timestamp: '2026-08-11T09:00:00Z' },
      { stage: 'NORMALIZATION', detail: 'Leet-speak normalization applied', timestamp: '2026-08-11T09:05:00Z' },
      { stage: 'ENTITY RESOLUTION', detail: 'Behavioral pattern matching', timestamp: '2026-08-11T09:10:00Z' },
    ],
  },
  {
    id: 'n-alias-3',
    type: 'ALIAS',
    label: 'ORCHID47',
    sublabel: 'Seized device handle — Instagram',
    confidence: 0.73,
    isVerified: false,
    x: 5, y: 12, z: -28,
    evidenceRefs: ['evd-004'],
    signals: [
      { type: 'DIRECT', label: 'Device Contact List Match' },
      { type: 'CONTEXTUAL', label: 'Instagram Handle Identical' },
    ],
    metadata: {
      'Platform':  'Instagram (OSINT)',
      'Handle':    'ORCHID47',
      'Followers': '412',
      'Posts':     '38',
      'Source':    'Seized Samsung S23 — SN-2026-4471',
    },
    hypotheses: [
      { code: 'H1', text: 'Same entity — device ownership links to Instagram handle', support: 3, contradict: 1 },
      { code: 'H2', text: 'Device user is customer of ORCHID_47 vendor, not the vendor', support: 2, contradict: 2 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'Seized Samsung S23 — forensic extraction', timestamp: '2026-08-14T11:00:00Z' },
      { stage: 'NORMALIZATION', detail: 'Contact list extraction + deduplication', timestamp: '2026-08-14T12:15:00Z' },
    ],
  },

  // ── VENDOR ACCOUNTS (orbit r=55, y=-10) ───────────────────────────────────
  {
    id: 'n-vendor-1',
    type: 'VENDOR_ACCOUNT',
    label: 'TorMarket Vendor Profile',
    sublabel: 'Active — Synthetic Opioids, Stimulants',
    confidence: 0.81,
    isVerified: false,
    x: 52, y: -10, z: 8,
    evidenceRefs: ['evd-001'],
    signals: [
      { type: 'DIRECT', label: 'Handle Links to Alias n-alias-1' },
      { type: 'RELATIONAL', label: 'Wallet Funding Pattern Match' },
    ],
    metadata: {
      'Market':       'TorMarket',
      'Vendor Level': 'Level 4',
      'Total Sales':  '1,159',
      'Listings':     '7 active',
      'Bond Paid':    '0.12 BTC',
      'Escrow Wallet': '1A3mV...f8Kx',
      'PGP Fingerprint': '4F2A...E9C1',
    },
    hypotheses: [
      { code: 'H1', text: 'Vendor is ORCHID_47 central entity', support: 5, contradict: 1 },
      { code: 'H2', text: 'Account operated by an employee or associate', support: 2, contradict: 3 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'TorMarket crawler — automated', timestamp: '2026-08-10T03:22:00Z' },
      { stage: 'NORMALIZATION', detail: 'Profile data normalization', timestamp: '2026-08-10T03:24:00Z' },
      { stage: 'GRAPH CONNECTION', detail: 'Linked to alias n-alias-1 via PGP', timestamp: '2026-08-10T03:25:00Z' },
    ],
  },
  {
    id: 'n-vendor-2',
    type: 'VENDOR_ACCOUNT',
    label: 'DarkAlley Vendor Profile',
    sublabel: 'Active — Synthetic Cannabinoids',
    confidence: 0.62,
    isVerified: false,
    x: -48, y: -12, z: 22,
    evidenceRefs: ['evd-001'],
    signals: [
      { type: 'BEHAVIORAL', label: 'Identical Product Description Phrasing' },
      { type: 'CONTEXTUAL', label: 'Operating Hours Overlap' },
    ],
    metadata: {
      'Market':       'DarkAlley Market',
      'Vendor Level': 'Level 2',
      'Total Sales':  '312',
      'Listings':     '4 active',
      'Bond Paid':    '0.05 BTC',
    },
    hypotheses: [
      { code: 'H1', text: 'Same operator as TorMarket vendor — dual-market strategy', support: 3, contradict: 2 },
      { code: 'H2', text: 'Separate entity with overlapping product source', support: 2, contradict: 3 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'DarkAlley OSINT — manual collection', timestamp: '2026-08-11T09:00:00Z' },
      { stage: 'NORMALIZATION', detail: 'Product description NLP extraction', timestamp: '2026-08-11T09:06:00Z' },
    ],
  },

  // ── DRUG LISTINGS (orbit r=75, y=-18) ─────────────────────────────────────
  {
    id: 'n-listing-1',
    type: 'DRUG_LISTING',
    label: 'SYNTH-OPI-ALPHA',
    sublabel: '100mg Synthetic Opioid — $480',
    confidence: 0.95,
    isVerified: true,
    x: 70, y: -18, z: 24,
    evidenceRefs: ['evd-001'],
    signals: [{ type: 'DIRECT', label: 'Crawled Listing Evidence' }],
    metadata: {
      'Listing ID':   'TM-LT-20264481',
      'Category':     'Synthetic Opioid',
      'Price':        '$480 / 100mg',
      'Ship From':    'Netherlands (claimed)',
      'Ship To':      'UK, EU, US',
      'Reviews':      '41',
      'Rating':       '5.0',
      'Status':       'ACTIVE',
    },
    hypotheses: [
      { code: 'H1', text: 'Listing operated by ORCHID_47 via n-vendor-1', support: 5, contradict: 0 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'TorMarket crawler', timestamp: '2026-08-10T03:22:00Z' },
      { stage: 'NORMALIZATION', detail: 'Drug category classification', timestamp: '2026-08-10T03:24:00Z' },
    ],
  },
  {
    id: 'n-listing-2',
    type: 'DRUG_LISTING',
    label: 'SYNTH-OPI-BETA',
    sublabel: '250mg Synthetic Opioid — $1,100',
    confidence: 0.95,
    isVerified: true,
    x: 76, y: -20, z: -5,
    evidenceRefs: ['evd-001'],
    signals: [{ type: 'DIRECT', label: 'Crawled Listing Evidence' }],
    metadata: {
      'Listing ID':   'TM-LT-20264482',
      'Category':     'Synthetic Opioid',
      'Price':        '$1,100 / 250mg',
      'Ship From':    'Netherlands (claimed)',
      'Status':       'ACTIVE',
    },
    hypotheses: [{ code: 'H1', text: 'Same vendor as n-listing-1', support: 5, contradict: 0 }],
    provenance: [
      { stage: 'SOURCE', detail: 'TorMarket crawler', timestamp: '2026-08-10T03:22:00Z' },
    ],
  },
  {
    id: 'n-listing-3',
    type: 'DRUG_LISTING',
    label: 'SYNTH-STIM-01',
    sublabel: 'Novel Stimulant — $220',
    confidence: 0.91,
    isVerified: true,
    x: 60, y: -22, z: 42,
    evidenceRefs: ['evd-001'],
    signals: [{ type: 'DIRECT', label: 'Crawled Listing Evidence' }],
    metadata: {
      'Listing ID':   'TM-LT-20264490',
      'Category':     'Novel Stimulant',
      'Price':        '$220 / 50mg',
      'Status':       'ACTIVE',
    },
    hypotheses: [{ code: 'H1', text: 'Same vendor — expanded product range', support: 4, contradict: 1 }],
    provenance: [{ stage: 'SOURCE', detail: 'TorMarket crawler', timestamp: '2026-08-10T03:22:00Z' }],
  },
  {
    id: 'n-listing-4',
    type: 'DRUG_LISTING',
    label: 'DA-SYNTH-CANNA',
    sublabel: 'Synthetic Cannabinoid — $180',
    confidence: 0.87,
    isVerified: true,
    x: -55, y: -20, z: 42,
    evidenceRefs: ['evd-001'],
    signals: [{ type: 'RELATIONAL', label: 'Related Vendor Account' }],
    metadata: {
      'Listing ID':   'DA-LT-20263811',
      'Category':     'Synthetic Cannabinoid',
      'Price':        '$180 / 1g',
      'Status':       'ACTIVE',
    },
    hypotheses: [{ code: 'H1', text: 'DarkAlley listing — potential same supply chain', support: 3, contradict: 2 }],
    provenance: [{ stage: 'SOURCE', detail: 'DarkAlley OSINT manual collection', timestamp: '2026-08-11T09:00:00Z' }],
  },

  // ── WALLETS (orbit r=90, y=5) ──────────────────────────────────────────────
  {
    id: 'n-wallet-1',
    type: 'WALLET',
    label: '1A3mV...f8Kx',
    sublabel: 'Primary BTC — 1.4821 BTC received',
    confidence: 0.88,
    isVerified: false,
    x: 82, y: 5, z: -18,
    evidenceRefs: ['evd-002', 'evd-003'],
    signals: [
      { type: 'DIRECT', label: 'TorMarket Escrow Source' },
      { type: 'RELATIONAL', label: 'UTXO Co-Spend Cluster' },
    ],
    metadata: {
      'Address':      '1A3mVBzS8Rv9F2e4qKjH7pxf8Kx',
      'Network':      'Bitcoin',
      'Total Received': '1.4821 BTC ($89,342)',
      'UTXO Count':   '23',
      'Cluster Size': '4 co-spend addresses',
      'First Tx':     '2026-01-14',
      'Last Tx':      '2026-08-18',
    },
    hypotheses: [
      { code: 'H1', text: 'Primary operational wallet controlled by ORCHID_47', support: 5, contradict: 0 },
      { code: 'H2', text: 'Shared wallet — multiple operators contributing', support: 1, contradict: 4 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'Bitcoin blockchain — Blockchair API', timestamp: '2026-08-13T09:15:00Z' },
      { stage: 'NORMALIZATION', detail: 'UTXO clustering — 4 co-spend addresses identified', timestamp: '2026-08-13T09:20:00Z' },
      { stage: 'GRAPH CONNECTION', detail: 'Linked to TorMarket escrow reference in evd-001', timestamp: '2026-08-13T09:25:00Z' },
    ],
  },
  {
    id: 'n-wallet-2',
    type: 'WALLET',
    label: '3Fq8R...n2Wx',
    sublabel: 'Secondary BTC — co-spend cluster',
    confidence: 0.71,
    isVerified: false,
    x: 88, y: 8, z: 20,
    evidenceRefs: ['evd-003'],
    signals: [{ type: 'RELATIONAL', label: 'UTXO Co-Spend Link' }],
    metadata: {
      'Address':      '3Fq8RJhTkL4p7QmXn2Wx',
      'Network':      'Bitcoin',
      'Total Received': '0.3214 BTC',
      'Note':         'Co-spend detected with n-wallet-1 in 3 transactions',
    },
    hypotheses: [
      { code: 'H1', text: 'Controlled by same entity — change address reuse', support: 3, contradict: 1 },
      { code: 'H2', text: 'Separate individual — shared transaction fees only', support: 2, contradict: 3 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'Bitcoin blockchain — UTXO analysis', timestamp: '2026-08-13T09:22:00Z' },
    ],
  },

  // ── TRANSACTIONS (dynamic, y=-3) ──────────────────────────────────────────
  {
    id: 'n-tx-1',
    type: 'TRANSACTION',
    label: 'TX: a3f2...8c1d',
    sublabel: '0.142 BTC — Aug 18, 2026',
    confidence: 0.99,
    isVerified: true,
    x: 72, y: -3, z: 8,
    evidenceRefs: ['evd-003'],
    signals: [{ type: 'DIRECT', label: 'Blockchain Transaction Record' }],
    metadata: {
      'TXID':     'a3f2b8e1c4d7f9a2b5c8d1e4f7a0b3c6d9e2f5a8b1c4d7e0f3a6b9c2d5e8f1a4',
      'Amount':   '0.142 BTC ($8,540)',
      'Fee':      '0.00023 BTC',
      'Block':    '849,241',
      'Confirmations': '4,812',
      'Direction': 'IN (Market Payout)',
    },
    hypotheses: [{ code: 'H1', text: 'TorMarket sale payout to n-wallet-1', support: 5, contradict: 0 }],
    provenance: [{ stage: 'SOURCE', detail: 'Bitcoin blockchain — confirmed', timestamp: '2026-08-18T14:22:00Z' }],
  },
  {
    id: 'n-tx-2',
    type: 'TRANSACTION',
    label: 'TX: d9b4...2e7f',
    sublabel: '0.089 BTC — Repeat Counterparty',
    confidence: 0.99,
    isVerified: true,
    x: 92, y: -4, z: -10,
    evidenceRefs: ['evd-003'],
    signals: [
      { type: 'DIRECT', label: 'Blockchain Transaction Record' },
      { type: 'BEHAVIORAL', label: 'Repeat Counterparty Pattern' },
    ],
    metadata: {
      'TXID':     'd9b4c1e8f5a2b9c6d3e0f7a4b1c8d5e2f9a6b3c0d7e4f1a8b5c2d9e6f3a0b7c4',
      'Amount':   '0.089 BTC ($5,340)',
      'Counterparty': 'bc1q3f...8m2k (repeat — 4 transactions)',
      'Pattern':  'Weekly interval — suspected supplier payment',
    },
    hypotheses: [
      { code: 'H1', text: 'Supplier payment — procurement of precursors', support: 4, contradict: 1 },
      { code: 'H2', text: 'Unrelated recurring payment — insufficient evidence', support: 2, contradict: 3 },
    ],
    provenance: [{ stage: 'SOURCE', detail: 'Bitcoin blockchain', timestamp: '2026-08-15T10:00:00Z' }],
  },

  // ── COMMUNICATION CHANNEL (orbit r=85, y=14) ───────────────────────────────
  {
    id: 'n-channel-1',
    type: 'CHANNEL',
    label: 'Telegram: OrchidSupply',
    sublabel: '2,412 subscribers — Announcement channel',
    confidence: 0.76,
    isVerified: false,
    x: -30, y: 14, z: -70,
    evidenceRefs: ['evd-002'],
    signals: [
      { type: 'RELATIONAL', label: 'Handle Mentioned in TorMarket PGP' },
      { type: 'BEHAVIORAL', label: 'Posting Hours Match Vendor Activity' },
    ],
    metadata: {
      'Channel':      '@OrchidSupply',
      'Subscribers':  '2,412',
      'Posts':        '342',
      'Created':      '2026-01-10',
      'Language':     'English',
      'Admin Count':  '1 (inferred)',
    },
    hypotheses: [
      { code: 'H1', text: 'Channel operated by same entity — cross-promotion', support: 4, contradict: 1 },
      { code: 'H2', text: 'Third-party reseller channel — no direct operator link', support: 2, contradict: 3 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'Telegram channel monitor — src-002', timestamp: '2026-08-12T14:50:00Z' },
      { stage: 'NORMALIZATION', detail: 'Message extraction and metadata collection', timestamp: '2026-08-12T14:55:00Z' },
    ],
  },

  // ── ONION DOMAIN (orbit r=95, y=-6) ───────────────────────────────────────
  {
    id: 'n-domain-1',
    type: 'ONION_SERVICE',
    label: 'orchid[...]onion',
    sublabel: 'Personal storefront — v3 hidden service',
    confidence: 0.68,
    isVerified: false,
    x: -18, y: -6, z: -92,
    evidenceRefs: ['evd-001'],
    signals: [
      { type: 'BEHAVIORAL', label: 'Uptime Pattern Matches Vendor Activity' },
      { type: 'CONTEXTUAL', label: 'Referenced in TorMarket Vendor Bio' },
    ],
    metadata: {
      'Onion Address': 'orchid4x7f2k9m3p1...onion (v3)',
      'First Seen':    '2026-02-01',
      'Last Seen':     '2026-08-20',
      'Server Software': 'Nginx (inferred)',
      'Certificate':   'Self-signed',
      'Hosting':       'Tor Hidden Service',
    },
    hypotheses: [
      { code: 'H1', text: 'Personal storefront operated by ORCHID_47', support: 3, contradict: 1 },
      { code: 'H2', text: 'Third-party marketplace mirror — not directly operated', support: 2, contradict: 2 },
      { code: 'H3', text: 'CONTRADICTORY: Onion uptime inconsistent with vendor response times', support: 0, contradict: 4 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'TorMarket vendor bio reference', timestamp: '2026-08-10T03:25:00Z' },
      { stage: 'NORMALIZATION', detail: 'Onion address extraction + metadata', timestamp: '2026-08-10T03:28:00Z' },
    ],
  },
  {
    id: 'n-domain-2',
    type: 'DOMAIN',
    label: 'orchid-store.net',
    sublabel: 'Clearnet backup — suspended',
    confidence: 0.55,
    isVerified: false,
    x: -8, y: -4, z: -72,
    evidenceRefs: [],
    signals: [{ type: 'CONTEXTUAL', label: 'Domain Name Pattern Match' }],
    metadata: {
      'Domain':    'orchid-store.net',
      'Status':    'SUSPENDED (registrar)',
      'Registrar': 'Namecheap (privacy proxy)',
      'Registered': '2026-01-08',
      'Suspended':  '2026-07-14',
    },
    hypotheses: [
      { code: 'H1', text: 'Related to ORCHID_47 — naming convention match', support: 2, contradict: 2 },
      { code: 'H2', text: 'Coincidental name — INSUFFICIENT EVIDENCE', support: 1, contradict: 3 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'OSINT domain research', timestamp: '2026-08-16T10:00:00Z' },
    ],
  },

  // ── INFRASTRUCTURE (orbit r=105, y=-20) ───────────────────────────────────
  {
    id: 'n-infra-1',
    type: 'INFRASTRUCTURE',
    label: 'VPS: AS204428',
    sublabel: 'Bulletproof hosting — Latvia',
    confidence: 0.65,
    isVerified: false,
    x: -20, y: -22, z: -100,
    evidenceRefs: [],
    signals: [
      { type: 'CONTEXTUAL', label: 'IP Range Overlap with Onion Exit Patterns' },
    ],
    metadata: {
      'ASN':       'AS204428 — Serverius Hosting',
      'IP Range':  '195.201.x.x (masked)',
      'Location':  'Latvia (Riga)',
      'Type':      'Bulletproof VPS (suspected)',
      'Evidence':  'WEAK — Contextual signal only',
    },
    hypotheses: [
      { code: 'H1', text: 'Infrastructure used by ORCHID_47 for Tor hidden service', support: 2, contradict: 2 },
      { code: 'H2', text: 'Unrelated — INSUFFICIENT EVIDENCE to conclude', support: 3, contradict: 1 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'IP intelligence — OSINT', timestamp: '2026-08-17T08:00:00Z' },
    ],
  },

  // ── EVIDENCE NODES ────────────────────────────────────────────────────────
  {
    id: 'n-evd-device',
    type: 'EVIDENCE',
    label: 'Samsung S23 Seizure',
    sublabel: 'SN-2026-4471 — Forensic extraction',
    confidence: 0.94,
    isVerified: true,
    x: 20, y: 18, z: -38,
    evidenceRefs: ['evd-004'],
    signals: [{ type: 'DIRECT', label: 'Physically Seized Evidence' }],
    metadata: {
      'Device':     'Samsung Galaxy S23',
      'Serial':     'SN-2026-4471',
      'Case Ref':   'CH-DRG-2026-00841',
      'Extracted':  '2026-08-14T11:00:00Z',
      'Tool':       'Cellebrite UFED',
      'Hash (SHA-256)': 'a4f2...d8c1',
      'Integrity':  'VERIFIED',
    },
    hypotheses: [
      { code: 'H1', text: 'Device belongs to primary operator of ORCHID_47 network', support: 3, contradict: 1 },
      { code: 'H2', text: 'Device belongs to a customer or associate — not the vendor', support: 3, contradict: 2 },
    ],
    provenance: [
      { stage: 'SOURCE', detail: 'Physical seizure under warrant', timestamp: '2026-08-14T11:00:00Z' },
      { stage: 'NORMALIZATION', detail: 'Cellebrite extraction — 4,218 artifacts', timestamp: '2026-08-14T13:30:00Z' },
      { stage: 'PROCESSING', detail: 'Alias, contact, and wallet extraction', timestamp: '2026-08-14T14:00:00Z' },
      { stage: 'GRAPH CONNECTION', detail: 'Linked to alias n-alias-3 via contact list', timestamp: '2026-08-14T14:30:00Z' },
    ],
  },
];

// ─── EDGES ────────────────────────────────────────────────────────────────────

export const ORCHID47_EDGES: SceneEdge3D[] = [
  // Central → Aliases
  { id: 'e-c-a1', source: 'n-central', target: 'n-alias-1', signal: 'DIRECT', label: 'SAME IDENTIFIER', strength: 0.81, particleSpeed: 1.2, evidenceRefs: ['evd-001'], alternativeInterpretation: 'Coincidental naming — insufficient to conclude identity' },
  { id: 'e-c-a2', source: 'n-central', target: 'n-alias-2', signal: 'BEHAVIORAL', label: 'BEHAVIORAL SIMILARITY', strength: 0.69, particleSpeed: 0.8, evidenceRefs: ['evd-001'], alternativeInterpretation: 'Different operator using similar branding strategy' },
  { id: 'e-c-a3', source: 'n-central', target: 'n-alias-3', signal: 'CONTEXTUAL', label: 'CONTEXTUAL SIGNAL', strength: 0.63, particleSpeed: 0.6, evidenceRefs: ['evd-004'], alternativeInterpretation: 'Device user is a customer of ORCHID_47, not the operator' },

  // Aliases → Vendors
  { id: 'e-a1-v1', source: 'n-alias-1', target: 'n-vendor-1', signal: 'DIRECT', label: 'SAME ACCOUNT', strength: 0.92, particleSpeed: 1.5, evidenceRefs: ['evd-001'], alternativeInterpretation: 'Account transferred to new operator' },
  { id: 'e-a2-v2', source: 'n-alias-2', target: 'n-vendor-2', signal: 'BEHAVIORAL', label: 'POSSIBLE ASSOCIATION', strength: 0.65, particleSpeed: 0.7, evidenceRefs: ['evd-001'], alternativeInterpretation: 'Independent vendor using similar style' },

  // Vendors → Listings
  { id: 'e-v1-l1', source: 'n-vendor-1', target: 'n-listing-1', signal: 'DIRECT', label: 'OPERATES LISTING', strength: 0.95, particleSpeed: 1.0, evidenceRefs: ['evd-001'], alternativeInterpretation: 'None — direct attribution confirmed' },
  { id: 'e-v1-l2', source: 'n-vendor-1', target: 'n-listing-2', signal: 'DIRECT', label: 'OPERATES LISTING', strength: 0.95, particleSpeed: 1.0, evidenceRefs: ['evd-001'], alternativeInterpretation: 'None — direct attribution confirmed' },
  { id: 'e-v1-l3', source: 'n-vendor-1', target: 'n-listing-3', signal: 'DIRECT', label: 'OPERATES LISTING', strength: 0.92, particleSpeed: 1.0, evidenceRefs: ['evd-001'], alternativeInterpretation: 'None — direct attribution confirmed' },
  { id: 'e-v2-l4', source: 'n-vendor-2', target: 'n-listing-4', signal: 'RELATIONAL', label: 'POSSIBLE LISTING', strength: 0.75, particleSpeed: 0.8, evidenceRefs: ['evd-001'], alternativeInterpretation: 'Different operator, similar product profile' },

  // Vendor → Wallet
  { id: 'e-v1-w1', source: 'n-vendor-1', target: 'n-wallet-1', signal: 'DIRECT', label: 'PAYMENT TO WALLET', strength: 0.88, particleSpeed: 1.3, evidenceRefs: ['evd-002', 'evd-003'], alternativeInterpretation: 'Shared wallet among multiple vendors' },

  // Wallet → Transactions
  { id: 'e-w1-t1', source: 'n-wallet-1', target: 'n-tx-1', signal: 'DIRECT', label: 'TRANSACTION RECORD', strength: 0.99, particleSpeed: 2.0, evidenceRefs: ['evd-003'], alternativeInterpretation: 'None — blockchain verified' },
  { id: 'e-w1-t2', source: 'n-wallet-1', target: 'n-tx-2', signal: 'DIRECT', label: 'TRANSACTION RECORD', strength: 0.99, particleSpeed: 2.0, evidenceRefs: ['evd-003'], alternativeInterpretation: 'None — blockchain verified' },
  { id: 'e-w1-w2', source: 'n-wallet-1', target: 'n-wallet-2', signal: 'RELATIONAL', label: 'UTXO CO-SPEND', strength: 0.71, particleSpeed: 0.9, evidenceRefs: ['evd-003'], alternativeInterpretation: 'Coincidental co-spend — different owner' },

  // Central → Channel
  { id: 'e-c-ch1', source: 'n-central', target: 'n-channel-1', signal: 'RELATIONAL', label: 'REFERENCED IN BIO', strength: 0.76, particleSpeed: 0.7, evidenceRefs: ['evd-002'], alternativeInterpretation: 'Reseller promoting vendor — no direct operational link' },

  // Central → Onion / Domain
  { id: 'e-c-on1', source: 'n-central', target: 'n-domain-1', signal: 'BEHAVIORAL', label: 'BEHAVIORAL LINK', strength: 0.68, particleSpeed: 0.6, evidenceRefs: ['evd-001'], alternativeInterpretation: 'Third-party storefront — not operator-controlled' },
  { id: 'e-on1-d2', source: 'n-domain-1', target: 'n-domain-2', signal: 'CONTEXTUAL', label: 'NAME PATTERN', strength: 0.45, particleSpeed: 0.4, evidenceRefs: [], alternativeInterpretation: 'Coincidental naming — insufficient evidence' },

  // Domain → Infrastructure
  { id: 'e-on1-i1', source: 'n-domain-1', target: 'n-infra-1', signal: 'CONTEXTUAL', label: 'POSSIBLE HOST', strength: 0.55, particleSpeed: 0.5, evidenceRefs: [], alternativeInterpretation: 'No confirmed attribution — weak contextual signal' },

  // Device evidence → Aliases
  { id: 'e-evd-a3', source: 'n-evd-device', target: 'n-alias-3', signal: 'DIRECT', label: 'DEVICE CONTACT', strength: 0.73, particleSpeed: 1.1, evidenceRefs: ['evd-004'], alternativeInterpretation: 'Device user contacted ORCHID_47 as a customer' },
  { id: 'e-evd-c', source: 'n-evd-device', target: 'n-central', signal: 'CONTEXTUAL', label: 'DEVICE LINK', strength: 0.58, particleSpeed: 0.6, evidenceRefs: ['evd-004'], alternativeInterpretation: 'Device belongs to customer, associate, or household member' },
];

// ─── Live Evidence Event Stream ────────────────────────────────────────────────

export interface LiveEvent {
  id: string;
  timestamp: string;
  type: 'LISTING' | 'WALLET' | 'ALIAS' | 'ONION' | 'CONTRADICT' | 'HYPOTHESIS' | 'TRANSACTION' | 'DEVICE';
  title: string;
  description: string;
  nodeId?: string;
  strength: 'HIGH' | 'MEDIUM' | 'LOW';
}

export const LIVE_EVENTS: LiveEvent[] = [
  { id: 'ev-001', timestamp: '2026-08-25T18:44:00Z', type: 'LISTING', title: 'NEW MARKETPLACE LISTING DETECTED', description: 'orchid.vendor added product SYNTH-OPI-GAMMA to TorMarket. Price: $890/200mg.', nodeId: 'n-vendor-1', strength: 'HIGH' },
  { id: 'ev-002', timestamp: '2026-08-25T17:22:00Z', type: 'TRANSACTION', title: 'WALLET ACTIVITY CORRELATED', description: '0.089 BTC outflow from n-wallet-1 to known repeat counterparty. 4th occurrence this month.', nodeId: 'n-tx-2', strength: 'HIGH' },
  { id: 'ev-003', timestamp: '2026-08-25T15:10:00Z', type: 'ALIAS', title: 'ALIAS REUSED ACROSS SOURCE', description: 'Handle "0rchid_47" observed on a third marketplace (SilkRoad3). Confidence: 0.61.', nodeId: 'n-alias-2', strength: 'MEDIUM' },
  { id: 'ev-004', timestamp: '2026-08-25T12:48:00Z', type: 'ONION', title: 'ONION INFRASTRUCTURE CHANGE DETECTED', description: 'orchid[...]onion migrated to new onion v3 address. Previous address decommissioned.', nodeId: 'n-domain-1', strength: 'MEDIUM' },
  { id: 'ev-005', timestamp: '2026-08-25T09:30:00Z', type: 'CONTRADICT', title: 'CONTRADICTORY EVIDENCE DETECTED', description: 'Onion service uptime pattern inconsistent with TorMarket vendor response times. See n-domain-1.', nodeId: 'n-domain-1', strength: 'HIGH' },
  { id: 'ev-006', timestamp: '2026-08-24T22:14:00Z', type: 'HYPOTHESIS', title: 'HYPOTHESIS REQUIRES INVESTIGATOR REVIEW', description: 'H2 (Multiple affiliated individuals) has gained 2 supporting evidence items. Review ACH matrix.', nodeId: 'n-central', strength: 'HIGH' },
  { id: 'ev-007', timestamp: '2026-08-24T18:00:00Z', type: 'DEVICE', title: 'DEVICE FORENSIC ANALYSIS COMPLETE', description: 'Samsung S23 (SN-2026-4471) analysis complete. 4,218 artifacts extracted. Alias n-alias-3 confirmed via contact list.', nodeId: 'n-evd-device', strength: 'HIGH' },
  { id: 'ev-008', timestamp: '2026-08-24T14:30:00Z', type: 'WALLET', title: 'NEW UTXO CO-SPEND DETECTED', description: 'Address 3Fq8R...n2Wx identified as co-spend cluster member with n-wallet-1. Blockchain forensics updated.', nodeId: 'n-wallet-2', strength: 'MEDIUM' },
  { id: 'ev-009', timestamp: '2026-08-23T11:00:00Z', type: 'ALIAS', title: 'ALIAS REUSED ACROSS SOURCE', description: 'ORCHID47 handle confirmed on seized device contact list. Cross-platform identifier reuse detected.', nodeId: 'n-alias-3', strength: 'HIGH' },
  { id: 'ev-010', timestamp: '2026-08-22T09:00:00Z', type: 'LISTING', title: 'LISTING REVIEW COUNT SURGE', description: 'SYNTH-OPI-ALPHA gained 8 new reviews in 24h — unusual spike. Possible synthetic reviews pattern.', nodeId: 'n-listing-1', strength: 'LOW' },
];

// ─── Timeline Events ───────────────────────────────────────────────────────────

export interface TimelineEvent {
  id: string;
  date: string;
  label: string;
  type: 'ALIAS' | 'LISTING' | 'TRANSACTION' | 'EVIDENCE' | 'CHANNEL' | 'INFRASTRUCTURE';
  nodeId: string;
  significance: number; // 0-1
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 'te-001', date: '2026-01-08', label: 'orchid-store.net registered', type: 'INFRASTRUCTURE', nodeId: 'n-domain-2', significance: 0.4 },
  { id: 'te-002', date: '2026-01-10', label: 'Telegram @OrchidSupply created', type: 'CHANNEL', nodeId: 'n-channel-1', significance: 0.5 },
  { id: 'te-003', date: '2026-01-14', label: 'TorMarket vendor account activated', type: 'ALIAS', nodeId: 'n-alias-1', significance: 0.8 },
  { id: 'te-004', date: '2026-02-01', label: 'Onion hidden service first observed', type: 'INFRASTRUCTURE', nodeId: 'n-domain-1', significance: 0.6 },
  { id: 'te-005', date: '2026-02-28', label: 'DarkAlley account 0rchid_47 activated', type: 'ALIAS', nodeId: 'n-alias-2', significance: 0.7 },
  { id: 'te-006', date: '2026-03-12', label: 'First SYNTH-OPI-ALPHA listing', type: 'LISTING', nodeId: 'n-listing-1', significance: 0.9 },
  { id: 'te-007', date: '2026-04-20', label: 'First significant BTC transaction', type: 'TRANSACTION', nodeId: 'n-tx-1', significance: 0.8 },
  { id: 'te-008', date: '2026-06-15', label: 'Repeat counterparty pattern identified', type: 'TRANSACTION', nodeId: 'n-tx-2', significance: 0.85 },
  { id: 'te-009', date: '2026-08-14', label: 'Samsung S23 seized under warrant', type: 'EVIDENCE', nodeId: 'n-evd-device', significance: 1.0 },
  { id: 'te-010', date: '2026-08-19', label: 'Most recent TorMarket activity', type: 'LISTING', nodeId: 'n-vendor-1', significance: 0.7 },
  { id: 'te-011', date: '2026-08-25', label: 'New listing detected — investigation active', type: 'LISTING', nodeId: 'n-listing-1', significance: 0.95 },
];
