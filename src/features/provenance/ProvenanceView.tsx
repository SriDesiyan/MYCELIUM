'use client';

import React from 'react';
import {
  ShieldCheck, Lock, Key, Hash, CheckCircle2,
  FileCheck2, Download, AlertCircle, RefreshCw, Cpu
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { formatTimestamp } from '@/lib/utils';

interface AuditLedgerEntry {
  index: number;
  timestamp: string;
  actor: string;
  action: string;
  targetId: string;
  previousHash: string;
  leafHash: string;
  verified: boolean;
}

const MOCK_LEDGER: AuditLedgerEntry[] = [
  {
    index: 1042,
    timestamp: '2026-08-10T03:22:05Z',
    actor: 'TOR_CRAWLER_BOT',
    action: 'EVIDENCE_INGESTION',
    targetId: 'evd-001',
    previousHash: '0000000000000000000a4b7e8d2c1f9e8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d',
    leafHash: 'a3f8e1c9d2b407e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
    verified: true,
  },
  {
    index: 1043,
    timestamp: '2026-08-12T14:50:05Z',
    actor: 'TELEGRAM_MONITOR_WORKER',
    action: 'EVIDENCE_INGESTION',
    targetId: 'evd-002',
    previousHash: 'a3f8e1c9d2b407e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
    leafHash: 'b4e9f2d3c4a508f6a2b3c4d5e6f7a2b3c4d5e6f7a2b3c4d5e6f7a2b3c4d5e6',
    verified: true,
  },
  {
    index: 1044,
    timestamp: '2026-08-13T09:15:05Z',
    actor: 'BLOCKCHAIR_API_SYNCHRONIZER',
    action: 'EVIDENCE_INGESTION',
    targetId: 'evd-003',
    previousHash: 'b4e9f2d3c4a508f6a2b3c4d5e6f7a2b3c4d5e6f7a2b3c4d5e6f7a2b3c4d5e6',
    leafHash: 'c5f0a3e4d5b609a7b3c4d5e6f8a3b4c5d6e7f8a3b4c5d6e7f8a3b4c5d6e7f8',
    verified: true,
  },
  {
    index: 1045,
    timestamp: '2026-08-14T11:00:30Z',
    actor: 'DC Investigator 1 (Badge #842)',
    action: 'DEVICE_SEIZURE_CHAIN_OF_CUSTODY',
    targetId: 'evd-004',
    previousHash: 'c5f0a3e4d5b609a7b3c4d5e6f8a3b4c5d6e7f8a3b4c5d6e7f8a3b4c5d6e7f8',
    leafHash: 'd6a1b4f5e6c710b8c4d5e6f7a4b5c6d7e8f9a4b5c6d7e8f9a4b5c6d7e8f9a4',
    verified: true,
  },
  {
    index: 1046,
    timestamp: '2026-08-14T15:00:00Z',
    actor: 'SPLINK_ENTITY_RESOLUTION_ENGINE',
    action: 'ENTITY_CLUSTER_PROPOSAL',
    targetId: 'ent-001',
    previousHash: 'd6a1b4f5e6c710b8c4d5e6f7a4b5c6d7e8f9a4b5c6d7e8f9a4b5c6d7e8f9a4',
    leafHash: 'e7b2c5a6d7e821c9d5e6f7a8b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4',
    verified: true,
  },
];

export default function ProvenanceView() {
  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Cryptographic Provenance & Merkle Audit Ledger
            </h1>
            <span className="myc-badge myc-badge-accent">Tessera-Inspired Merkle Tree</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Tamper-evident, cryptographically verifiable log of all evidence ingestions, algorithmic modifications, and investigator overrides.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="myc-btn myc-btn-ghost">
            <RefreshCw size={14} /> Verify Ledger State
          </button>
          <button className="myc-btn myc-btn-primary">
            <FileCheck2 size={14} /> Export Court Verification Certificate
          </button>
        </div>
      </div>

      {/* Merkle Root Card */}
      <div className="myc-card" style={{ padding: 20, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Lock size={18} color="var(--col-accent)" />
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              CURRENT CANONICAL MERKLE ROOT
            </span>
          </div>
          <span className="myc-badge myc-badge-accent">✓ INTEGRITY VERIFIED (Ed25519)</span>
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--col-accent)', background: 'var(--col-bg-elevated)', padding: 12, borderRadius: 6, wordBreak: 'break-all' }}>
          0x9a8f4c3b2e1d0f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a
        </div>
      </div>

      {/* Ledger Table */}
      <div className="myc-card" style={{ padding: 20 }}>
        <div className="myc-section-header">
          <div className="myc-section-title">
            <ShieldCheck size={16} color="var(--col-accent)" />
            Append-Only Audit Trail Records
          </div>
          <span style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>
            {MOCK_LEDGER.length} Logged Transactions
          </span>
        </div>

        <table className="myc-table">
          <thead>
            <tr>
              <th style={{ width: '8%' }}>Block #</th>
              <th style={{ width: '16%' }}>Timestamp (UTC)</th>
              <th style={{ width: '22%' }}>Actor / Authority</th>
              <th style={{ width: '20%' }}>Action Event</th>
              <th style={{ width: '14%' }}>Target Entity</th>
              <th style={{ width: '20%', textAlign: 'right' }}>Leaf SHA-256</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_LEDGER.map((entry) => (
              <tr key={entry.index}>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--col-accent)' }}>
                  #{entry.index}
                </td>
                <td style={{ fontSize: 11, color: 'var(--col-text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  {formatTimestamp(entry.timestamp)}
                </td>
                <td style={{ fontSize: 12, fontWeight: 500, color: 'var(--col-text-primary)' }}>
                  {entry.actor}
                </td>
                <td>
                  <span className="myc-badge myc-badge-neutral">{entry.action}</span>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--col-text-muted)' }}>
                  {entry.targetId}
                </td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--col-text-secondary)' }}>
                  {entry.leafHash.substring(0, 16)}...
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
