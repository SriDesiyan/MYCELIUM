/**
 * MYCELIUM — Drug Intelligence & Substance Classification Adapter
 * ─────────────────────────────────────────────────────────────────────────────
 * Automated classification of illicit substance listings, street slang mapping,
 * and multi-channel evidence categorization for law enforcement intelligence.
 *
 * Capabilities integrated from:
 * - Instagram_drugdealer_detection (Slang dictionary and hashtag parsing patterns)
 * - HyGCL-DC (Substance classification taxonomy & dealer intent models)
 * - CopSight (Forensic evidence organization schemas)
 *
 * STRICT LAW ENFORCEMENT COMPLIANCE:
 * Designed exclusively for post-ingestion evidence analysis, investigative classification,
 * and prosecution dossier preparation. Contains no sourcing or purchasing mechanisms.
 */

import { DrugType, DrugUnit } from '@/types/evidence';
import type { DrugListing } from '@/types/evidence';

export interface SubstanceClassification {
  detectedCategory: DrugType;
  confidenceScore: number;
  matchedSlangKeywords: string[];
  purityEstimatedPercent?: number;
  isHighPotencyThreat: boolean;
  legalScheduleReference: string;
}

const SLANG_DICTIONARY: Record<string, { category: DrugType; isHighThreat: boolean; schedule: string }> = {
  'fent': { category: DrugType.FENTANYL, isHighThreat: true, schedule: 'Schedule II (Controlled)' },
  'fentanyl': { category: DrugType.FENTANYL, isHighThreat: true, schedule: 'Schedule II (Controlled)' },
  'china white': { category: DrugType.HEROIN, isHighThreat: true, schedule: 'Schedule I (Controlled)' },
  'synthetic opioid': { category: DrugType.OPIOID_SYNTHETIC, isHighThreat: true, schedule: 'Schedule I/II' },
  'nitazene': { category: DrugType.OPIOID_SYNTHETIC, isHighThreat: true, schedule: 'Schedule I (Synthetic)' },
  'ice': { category: DrugType.METHAMPHETAMINE, isHighThreat: true, schedule: 'Schedule II' },
  'meth': { category: DrugType.METHAMPHETAMINE, isHighThreat: true, schedule: 'Schedule II' },
  'crystal': { category: DrugType.METHAMPHETAMINE, isHighThreat: true, schedule: 'Schedule II' },
  'coke': { category: DrugType.COCAINE, isHighThreat: false, schedule: 'Schedule II' },
  'blow': { category: DrugType.COCAINE, isHighThreat: false, schedule: 'Schedule II' },
  'yayo': { category: DrugType.COCAINE, isHighThreat: false, schedule: 'Schedule II' },
  'molly': { category: DrugType.MDMA, isHighThreat: false, schedule: 'Schedule I' },
  'ecstasy': { category: DrugType.MDMA, isHighThreat: false, schedule: 'Schedule I' },
  'special k': { category: DrugType.KETAMINE, isHighThreat: false, schedule: 'Schedule III' },
  'ket': { category: DrugType.KETAMINE, isHighThreat: false, schedule: 'Schedule III' },
  'acid': { category: DrugType.LSD, isHighThreat: false, schedule: 'Schedule I' },
  'lucy': { category: DrugType.LSD, isHighThreat: false, schedule: 'Schedule I' },
  'weed': { category: DrugType.CANNABIS, isHighThreat: false, schedule: 'Schedule I' },
  'bud': { category: DrugType.CANNABIS, isHighThreat: false, schedule: 'Schedule I' },
};

export class DrugIntelAdapter {
  /**
   * Analyzes an evidentiary text snippet to identify substance categories and threat levels.
   */
  static classifyText(text: string): SubstanceClassification {
    const normalized = text.toLowerCase();
    const matchedSlang: string[] = [];

    let topCategory = DrugType.UNKNOWN;
    let isHighThreat = false;
    let schedule = 'Unclassified';
    let matchCount = 0;

    Object.entries(SLANG_DICTIONARY).forEach(([term, info]) => {
      const regex = new RegExp(`\\b${term}\\b`, 'i');
      if (regex.test(normalized)) {
        matchedSlang.push(term);
        matchCount++;
        topCategory = info.category;
        if (info.isHighThreat) isHighThreat = true;
        schedule = info.schedule;
      }
    });

    const confidence = matchCount > 0 ? Math.min(0.98, 0.70 + matchCount * 0.1) : 0.10;

    return {
      detectedCategory: topCategory,
      confidenceScore: Number(confidence.toFixed(2)),
      matchedSlangKeywords: matchedSlang,
      isHighPotencyThreat: isHighThreat,
      legalScheduleReference: schedule,
    };
  }
}
