/**
 * MYCELIUM — OSINT & Evidence Ingestion Adapter
 * ─────────────────────────────────────────────────────────────────────────────
 * Normalizes multi-source digital artifacts, OSINT indicators, chat transcripts,
 * domains, infrastructure indicators, and case records into canonical MYCELIUM formats.
 *
 * Capabilities integrated from:
 * - ArkhamMirror (multi-format document chunking & token extraction)
 * - OpenOSINT / Maigret (identifier pattern recognition)
 * - TorCrawl & ThreatIntel (structured platform scrapers)
 */

import type { EvidenceArtifact, EvidenceSource, ExtractedReference } from '@/types/evidence';
import { EvidenceSourceType, EvidenceMediaType } from '@/types/evidence';
import { ProcessingStatus, ClassificationLevel } from '@/types/common';
import { generateId, now, sha256 } from '@/lib/utils';

export interface RawArtifactPayload {
  sourceName: string;
  sourceType: EvidenceSourceType;
  platform?: string;
  url?: string;
  onionUrl?: string;
  content: string;
  classification?: ClassificationLevel;
  eventTimestamp?: string;
}

export interface ExtractedOSINTData {
  emails: string[];
  phones: string[];
  cryptoAddresses: { address: string; network: string }[];
  usernames: string[];
  domains: string[];
  onionDomains: string[];
  pgpKeys: string[];
  ips: string[];
}

export class OSINTAdapter {
  /**
   * Fast regex-based identifier extraction from unstructured text.
   */
  static extractIdentifiers(text: string): ExtractedOSINTData {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b/g;
    const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,9}/g;
    const btcRegex = /\b(bc1[a-zA-HJ-NP-Z0-9]{39,59}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})\b/g;
    const ethRegex = /\b0x[a-fA-F0-9]{40}\b/g;
    const tronRegex = /\bT[a-zA-HJ-NP-Z0-9]{33}\b/g;
    const moneroRegex = /\b4[0-9AB][a-zA-Z0-9]{93}\b/g;
    const onionRegex = /\b[a-z2-7]{16,56}\.onion\b/gi;
    const ipRegex = /\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g;
    const pgpRegex = /\b(?:[0-9A-Fa-f]{4}\s*){10}\b|\b[0-9A-Fa-f]{40}\b/g;
    const handleRegex = /(?:@)([a-zA-Z0-9_]{3,32})/g;

    const emails = Array.from(new Set(text.match(emailRegex) || []));
    const phones = Array.from(new Set((text.match(phoneRegex) || []).filter(p => p.replace(/\D/g, '').length >= 8)));
    const ips = Array.from(new Set((text.match(ipRegex) || []).filter(ip => !ip.startsWith('127.') && !ip.startsWith('0.'))));
    const onionDomains = Array.from(new Set(text.match(onionRegex) || []));
    const pgpKeys = Array.from(new Set(text.match(pgpRegex) || []));

    const handles: string[] = [];
    let match;
    while ((match = handleRegex.exec(text)) !== null) {
      handles.push(match[1]);
    }

    const cryptoAddresses: { address: string; network: string }[] = [];
    (text.match(btcRegex) || []).forEach(addr => cryptoAddresses.push({ address: addr, network: 'BITCOIN' }));
    (text.match(ethRegex) || []).forEach(addr => cryptoAddresses.push({ address: addr, network: 'ETHEREUM' }));
    (text.match(tronRegex) || []).forEach(addr => cryptoAddresses.push({ address: addr, network: 'TRON' }));
    (text.match(moneroRegex) || []).forEach(addr => cryptoAddresses.push({ address: addr, network: 'MONERO' }));

    return {
      emails,
      phones,
      cryptoAddresses,
      usernames: Array.from(new Set(handles)),
      domains: [],
      onionDomains,
      pgpKeys,
      ips,
    };
  }

  /**
   * Ingests raw payload into a fully structured, hashed MYCELIUM EvidenceArtifact.
   */
  static async ingestRawPayload(payload: RawArtifactPayload): Promise<EvidenceArtifact> {
    const contentHash = await sha256(payload.content);
    const osint = this.extractIdentifiers(payload.content);

    const extractedReferences: ExtractedReference[] = [];

    osint.usernames.forEach(u => extractedReferences.push({
      extractedValue: u,
      type: 'username',
      confidence: 0.92,
      method: 'REGEX',
    }));

    osint.cryptoAddresses.forEach(c => extractedReferences.push({
      extractedValue: c.address,
      type: `${c.network.toLowerCase()}_address`,
      confidence: 0.98,
      method: 'REGEX',
    }));

    osint.emails.forEach(e => extractedReferences.push({
      extractedValue: e,
      type: 'email_address',
      confidence: 0.96,
      method: 'REGEX',
    }));

    osint.phones.forEach(p => extractedReferences.push({
      extractedValue: p,
      type: 'phone_number',
      confidence: 0.88,
      method: 'REGEX',
    }));

    osint.onionDomains.forEach(o => extractedReferences.push({
      extractedValue: o,
      type: 'onion_domain',
      confidence: 0.99,
      method: 'REGEX',
    }));

    osint.ips.forEach(ip => extractedReferences.push({
      extractedValue: ip,
      type: 'ip_address',
      confidence: 0.90,
      method: 'REGEX',
    }));

    const source: EvidenceSource = {
      id: generateId(),
      name: payload.sourceName,
      type: payload.sourceType,
      platform: payload.platform,
      url: payload.url,
      onionUrl: payload.onionUrl,
      collectionMethod: payload.sourceType === EvidenceSourceType.SEIZED_DEVICE ? 'DEVICE_SEIZURE' : 'AUTOMATED_CRAWL',
      collectionTimestamp: now(),
      isLive: true,
      reliabilityScore: 0.85,
      tags: [],
    };

    return {
      id: `evd-${generateId().substring(0, 8)}`,
      source,
      classification: payload.classification || ClassificationLevel.CONFIDENTIAL,
      mediaType: EvidenceMediaType.TEXT,
      rawContent: payload.content,
      contentHash,
      contentSizeBytes: new Blob([payload.content]).size,
      acquisitionTimestamp: now(),
      eventTimestamp: payload.eventTimestamp || now(),
      status: ProcessingStatus.COMPLETE,
      processingHistory: [
        {
          timestamp: now(),
          stage: 'ingestion',
          actor: 'ALGORITHM',
          description: `Ingested via OSINTAdapter from ${payload.sourceName}`,
        },
        {
          timestamp: now(),
          stage: 'normalization',
          actor: 'ALGORITHM',
          description: `Extracted ${extractedReferences.length} structured indicators`,
        },
      ],
      extractedReferences,
      investigatorNotes: [],
      auditHistory: [],
      isRedacted: false,
      isPrimary: true,
      tags: [],
    };
  }
}
