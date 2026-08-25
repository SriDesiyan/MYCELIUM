/**
 * MYCELIUM — Multi-Signal Entity Resolution Adapter
 * ─────────────────────────────────────────────────────────────────────────────
 * Probabilistic record linkage, alias matching, and identifier correlation.
 *
 * Capabilities integrated from:
 * - Splink (Fellegi-Sunter EM weight calculations & waterfall explanations)
 * - ECARE & Meridian (multi-signal correlation & epistemic caveats)
 * - OSINT Entity Resolution (Jaro-Winkler, Levenshtein, Token Sort ensembles)
 */

import type { Entity, Alias, Wallet } from '@/types/entity';
import { EntityType, AliasType, BlockchainNetwork } from '@/types/entity';
import { ConfidenceLevel, VerificationStatus } from '@/types/common';
import { generateId, now, scoreToConfidenceLevel } from '@/lib/utils';

export interface SimilarityMatchBreakdown {
  attribute: string;
  sourceValue: string;
  targetValue: string;
  metric: 'EXACT' | 'JARO_WINKLER' | 'LEVENSHTEIN' | 'SUBSTRING' | 'CO_OCCURRENCE';
  score: number;
  weightContribution: number;
}

export interface EntityResolutionResult {
  matchScore: number;
  confidenceLevel: ConfidenceLevel;
  breakdowns: SimilarityMatchBreakdown[];
  isProposedMerge: boolean;
  rationales: string[];
  caveats: string[];
}

export class EntityResolutionAdapter {
  /**
   * Calculates Jaro-Winkler similarity between two strings (0.0 to 1.0).
   */
  static jaroWinkler(s1: string, s2: string): number {
    const a = s1.toLowerCase().trim();
    const b = s2.toLowerCase().trim();
    if (a === b) return 1.0;
    if (!a.length || !b.length) return 0.0;

    const matchDistance = Math.floor(Math.max(a.length, b.length) / 2) - 1;
    const aMatches = new Array(a.length).fill(false);
    const bMatches = new Array(b.length).fill(false);

    let matches = 0;
    for (let i = 0; i < a.length; i++) {
      const start = Math.max(0, i - matchDistance);
      const end = Math.min(i + matchDistance + 1, b.length);
      for (let j = start; j < end; j++) {
        if (!bMatches[j] && a[i] === b[j]) {
          aMatches[i] = true;
          bMatches[j] = true;
          matches++;
          break;
        }
      }
    }

    if (matches === 0) return 0.0;

    let k = 0;
    let transpositions = 0;
    for (let i = 0; i < a.length; i++) {
      if (aMatches[i]) {
        while (!bMatches[k]) k++;
        if (a[i] !== b[k]) transpositions++;
        k++;
      }
    }

    const jaro = (matches / a.length + matches / b.length + (matches - transpositions / 2) / matches) / 3;

    // Winkler prefix bonus
    let prefix = 0;
    for (let i = 0; i < Math.min(4, Math.min(a.length, b.length)); i++) {
      if (a[i] === b[i]) prefix++;
      else break;
    }

    return jaro + prefix * 0.1 * (1 - jaro);
  }

  /**
   * Levenshtein edit distance normalized to 0.0 - 1.0 similarity.
   */
  static normalizedLevenshtein(s1: string, s2: string): number {
    const a = s1.toLowerCase().trim();
    const b = s2.toLowerCase().trim();
    if (a === b) return 1.0;
    if (!a.length) return 0.0;
    if (!b.length) return 0.0;

    const matrix: number[][] = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            matrix[i][j - 1] + 1,     // insertion
            matrix[i - 1][j] + 1      // deletion
          );
        }
      }
    }

    const distance = matrix[b.length][a.length];
    const maxLen = Math.max(a.length, b.length);
    return 1 - distance / maxLen;
  }

  /**
   * Multi-signal comparison between two entity profiles (Splink-inspired waterfall scoring).
   */
  static compareEntities(e1: Entity, e2: Entity): EntityResolutionResult {
    const breakdowns: SimilarityMatchBreakdown[] = [];
    const rationales: string[] = [];
    const caveats: string[] = [];

    let totalWeight = 0;
    let earnedWeight = 0;

    // 1. Username / Alias comparisons
    e1.aliases.forEach(a1 => {
      e2.aliases.forEach(a2 => {
        if (a1.type === a2.type) {
          const jw = this.jaroWinkler(a1.value, a2.value);
          if (jw >= 0.85) {
            const weight = a1.type === AliasType.PGP_FINGERPRINT ? 4.0 : a1.type === AliasType.PHONE_NUMBER ? 3.5 : 2.5;
            totalWeight += weight;
            earnedWeight += weight * jw;

            breakdowns.push({
              attribute: `Alias (${a1.type})`,
              sourceValue: a1.value,
              targetValue: a2.value,
              metric: jw === 1.0 ? 'EXACT' : 'JARO_WINKLER',
              score: jw,
              weightContribution: Number((weight * jw).toFixed(2)),
            });

            rationales.push(`Strong similarity on ${a1.type}: "${a1.value}" vs "${a2.value}" (${Math.round(jw * 100)}%)`);
          }
        }
      });
    });

    // 2. Crypto Wallet Address overlap
    e1.wallets.forEach(w1 => {
      e2.wallets.forEach(w2 => {
        if (w1.address.toLowerCase() === w2.address.toLowerCase()) {
          const weight = 4.5;
          totalWeight += weight;
          earnedWeight += weight;

          breakdowns.push({
            attribute: 'Cryptocurrency Wallet',
            sourceValue: w1.address,
            targetValue: w2.address,
            metric: 'EXACT',
            score: 1.0,
            weightContribution: weight,
          });

          rationales.push(`Exact match on ${w1.network} wallet address: ${w1.address}`);
        } else if (w1.walletClusterId && w1.walletClusterId === w2.walletClusterId) {
          const weight = 3.0;
          totalWeight += weight;
          earnedWeight += weight * 0.9;

          breakdowns.push({
            attribute: 'Co-Spending Wallet Cluster',
            sourceValue: w1.walletClusterId,
            targetValue: w2.walletClusterId,
            metric: 'CO_OCCURRENCE',
            score: 0.9,
            weightContribution: 2.7,
          });

          rationales.push(`Addresses belong to the same UTXO co-spend cluster: ${w1.walletClusterId}`);
        }
      });
    });

    // Default weight baseline
    if (totalWeight === 0) {
      totalWeight = 1.0;
      earnedWeight = 0.05;
    }

    const matchScore = Math.min(1.0, Number((earnedWeight / totalWeight).toFixed(3)));
    const confidenceLevel = scoreToConfidenceLevel(matchScore);
    const isProposedMerge = matchScore >= 0.70;

    if (isProposedMerge) {
      caveats.push('Algorithmic recommendation only: Must not be treated as a confirmed identity without human investigator verification.');
      caveats.push('Consider alternative explanations such as account credential theft or shared proxy infrastructure.');
    }

    return {
      matchScore,
      confidenceLevel,
      breakdowns,
      isProposedMerge,
      rationales,
      caveats,
    };
  }
}
