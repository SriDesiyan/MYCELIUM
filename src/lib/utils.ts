/**
 * MYCELIUM — Core Utility Library
 * Pure functions with no side effects.
 */

import type { ConfidenceScore, ConfidenceLevel, ISOTimestamp, ID } from '@/types/common';
import { ConfidenceLevel as CL } from '@/types/common';

// ─── ID Generation ────────────────────────────────────────────────────────────

export function generateId(): ID {
  // Uses crypto.randomUUID when available (browser/Node 14+)
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// ─── Timestamps ───────────────────────────────────────────────────────────────

export function now(): ISOTimestamp {
  return new Date().toISOString();
}

export function toISO(date: Date | number | string): ISOTimestamp {
  return new Date(date).toISOString();
}

export function formatTimestamp(iso: ISOTimestamp): string {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  }) + ' UTC';
}

export function timeAgo(iso: ISOTimestamp): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  if (days > 0) return `${days}d ago`;
  if (hrs > 0) return `${hrs}h ago`;
  if (mins > 0) return `${mins}m ago`;
  return 'just now';
}

// ─── Confidence Utilities ─────────────────────────────────────────────────────

export function scoreToConfidenceLevel(score: ConfidenceScore): ConfidenceLevel {
  if (score >= 0.95) return CL.VERIFIED;
  if (score >= 0.80) return CL.VERY_HIGH;
  if (score >= 0.65) return CL.HIGH;
  if (score >= 0.40) return CL.MODERATE;
  if (score >= 0.20) return CL.LOW;
  return CL.SPECULATIVE;
}

export function confidenceLevelToScore(level: ConfidenceLevel): ConfidenceScore {
  const scores: Record<ConfidenceLevel, number> = {
    [CL.VERIFIED]: 1.0,
    [CL.VERY_HIGH]: 0.875,
    [CL.HIGH]: 0.725,
    [CL.MODERATE]: 0.525,
    [CL.LOW]: 0.30,
    [CL.SPECULATIVE]: 0.10,
  };
  return scores[level];
}

export function confidenceLevelLabel(level: ConfidenceLevel): string {
  const labels: Record<ConfidenceLevel, string> = {
    [CL.VERIFIED]: 'Verified',
    [CL.VERY_HIGH]: 'Very High',
    [CL.HIGH]: 'High',
    [CL.MODERATE]: 'Moderate',
    [CL.LOW]: 'Low',
    [CL.SPECULATIVE]: 'Speculative',
  };
  return labels[level];
}

/** Returns a Tailwind-compatible color class for confidence */
export function confidenceLevelColor(level: ConfidenceLevel): string {
  const colors: Record<ConfidenceLevel, string> = {
    [CL.VERIFIED]: 'text-emerald-400',
    [CL.VERY_HIGH]: 'text-green-400',
    [CL.HIGH]: 'text-lime-400',
    [CL.MODERATE]: 'text-yellow-400',
    [CL.LOW]: 'text-orange-400',
    [CL.SPECULATIVE]: 'text-red-400',
  };
  return colors[level];
}

export function confidenceLevelBgColor(level: ConfidenceLevel): string {
  const colors: Record<ConfidenceLevel, string> = {
    [CL.VERIFIED]: 'bg-emerald-900/40 border-emerald-700',
    [CL.VERY_HIGH]: 'bg-green-900/40 border-green-700',
    [CL.HIGH]: 'bg-lime-900/40 border-lime-700',
    [CL.MODERATE]: 'bg-yellow-900/40 border-yellow-700',
    [CL.LOW]: 'bg-orange-900/40 border-orange-700',
    [CL.SPECULATIVE]: 'bg-red-900/40 border-red-700',
  };
  return colors[level];
}

export function formatConfidenceScore(score: ConfidenceScore): string {
  return `${Math.round(score * 100)}%`;
}

// ─── Hash Utilities ────────────────────────────────────────────────────────────

export async function sha256(content: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(content);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback simple hash for SSR
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(64, '0');
}

export function shortHash(hash: string): string {
  return hash.substring(0, 8) + '...' + hash.substring(hash.length - 8);
}

// ─── Crypto Address Utilities ─────────────────────────────────────────────────

export function shortenAddress(address: string): string {
  if (!address || address.length < 16) return address;
  return address.substring(0, 8) + '...' + address.substring(address.length - 8);
}

export function detectAddressNetwork(address: string): string {
  if (/^1[a-zA-HJ-NP-Z0-9]{25,34}$/.test(address)) return 'BITCOIN';
  if (/^3[a-zA-HJ-NP-Z0-9]{25,34}$/.test(address)) return 'BITCOIN';
  if (/^bc1[a-zA-HJ-NP-Z0-9]{39,59}$/.test(address)) return 'BITCOIN';
  if (/^0x[a-fA-F0-9]{40}$/.test(address)) return 'ETHEREUM';
  if (/^T[a-zA-Z0-9]{33}$/.test(address)) return 'TRON';
  if (/^4[0-9AB][a-fA-F0-9]{93}$/.test(address)) return 'MONERO';
  return 'UNKNOWN';
}

// ─── Text Utilities ────────────────────────────────────────────────────────────

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '…';
}

export function toTitleCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function classNames(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

// ─── Array Utilities ──────────────────────────────────────────────────────────

export function groupBy<T>(arr: T[], key: (item: T) => string): Record<string, T[]> {
  return arr.reduce((acc, item) => {
    const k = key(item);
    (acc[k] ??= []).push(item);
    return acc;
  }, {} as Record<string, T[]>);
}

export function sortByField<T>(arr: T[], field: keyof T, direction: 'asc' | 'desc' = 'desc'): T[] {
  return [...arr].sort((a, b) => {
    const av = a[field];
    const bv = b[field];
    if (av < bv) return direction === 'asc' ? -1 : 1;
    if (av > bv) return direction === 'asc' ? 1 : -1;
    return 0;
  });
}
