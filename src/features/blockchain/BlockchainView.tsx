'use client';

import React, { useState } from 'react';
import {
  Bitcoin, ArrowRight, ShieldCheck, AlertCircle,
  ExternalLink, Layers, Search, DollarSign,
  TrendingDown, CornerDownRight, CheckCircle2, Shuffle
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { formatTimestamp, shortenAddress } from '@/lib/utils';

interface MockTxTrace {
  txid: string;
  timestamp: string;
  from: string;
  to: string;
  amountBTC: number;
  amountUSD: number;
  category: 'ESCROW_PAYMENT' | 'PEELING_CHAIN' | 'EXCHANGE_DEPOSIT' | 'MIXER_INPUT';
  riskScore: number;
}

const MOCK_TRACES: MockTxTrace[] = [
  {
    txid: 'abc123def456789000abc123def456789000abc123def456789000abc123def4',
    timestamp: '2026-08-11T07:44:32Z',
    from: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
    to: '3FZbgi29cpjq2GjdwV8eyHuJJnkLtktZc5',
    amountBTC: 0.0080,
    amountUSD: 512.40,
    category: 'ESCROW_PAYMENT',
    riskScore: 0.85,
  },
  {
    txid: 'e4f5a6b7c8d9012345e4f5a6b7c8d9012345e4f5a6b7c8d9012345e4f5a6b7c8',
    timestamp: '2026-08-11T12:18:05Z',
    from: '3FZbgi29cpjq2GjdwV8eyHuJJnkLtktZc5',
    to: 'bc1qpeelchain873648123984712983719827391827',
    amountBTC: 0.0078,
    amountUSD: 499.20,
    category: 'PEELING_CHAIN',
    riskScore: 0.90,
  },
  {
    txid: '9988776655443322110099887766554433221100998877665544332211009988',
    timestamp: '2026-08-12T03:04:11Z',
    from: 'bc1qpeelchain873648123984712983719827391827',
    to: '1KrakenDepositHotWallet87436281726487126',
    amountBTC: 0.0075,
    amountUSD: 480.00,
    category: 'EXCHANGE_DEPOSIT',
    riskScore: 0.65,
  },
];

export default function BlockchainView() {
  const [selectedTx, setSelectedTx] = useState<MockTxTrace>(MOCK_TRACES[0]);

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Cryptocurrency Forensics & Ledger Tracing
            </h1>
            <span className="myc-badge myc-badge-accent">UTXO Co-Spend Heuristic</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            On-chain transaction graphs, peeling chain decomposition, wallet cluster identification, and exchange off-ramp linking.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="myc-btn myc-btn-ghost">
            <Search size={14} /> Scan Address
          </button>
          <button className="myc-btn myc-btn-primary">
            <Shuffle size={14} /> Run Cluster Resolution
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        <div className="myc-stat-card">
          <div className="myc-stat-label">Total Traced Volume</div>
          <div className="myc-stat-value" style={{ color: 'var(--col-accent)' }}>$89,342</div>
          <div className="myc-stat-sublabel">1.4821 BTC across 47 TXs</div>
        </div>

        <div className="myc-stat-card">
          <div className="myc-stat-label">Co-Spend Wallet Cluster</div>
          <div className="myc-stat-value">cluster-001</div>
          <div className="myc-stat-sublabel">2 UTXO addresses grouped</div>
        </div>

        <div className="myc-stat-card">
          <div className="myc-stat-label">Identified Off-Ramp</div>
          <div className="myc-stat-value" style={{ color: 'var(--col-high)' }}>Kraken EU</div>
          <div className="myc-stat-sublabel">Subpoena candidate identified</div>
        </div>

        <div className="myc-stat-card">
          <div className="myc-stat-label">Mixer / Peeling Activity</div>
          <div className="myc-stat-value" style={{ color: 'var(--col-critical)' }}>Detected</div>
          <div className="myc-stat-sublabel">3-hop obfuscation chain</div>
        </div>
      </div>

      {/* Transaction Flow Timeline & Peeling Chain */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        {/* Left: Interactive Hop Chain */}
        <div className="myc-card" style={{ padding: 20 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Bitcoin size={16} color="var(--col-accent)" />
              Multi-Hop Transaction Flow & Peeling Chain Analysis
            </div>
            <span className="myc-badge myc-badge-neutral">3 Hops Traced</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {MOCK_TRACES.map((tx, idx) => {
              const isSelected = selectedTx.txid === tx.txid;
              return (
                <div
                  key={tx.txid}
                  className="myc-card"
                  style={{
                    padding: 14,
                    background: isSelected ? 'var(--col-bg-active)' : 'var(--col-bg-elevated)',
                    borderColor: isSelected ? 'var(--col-accent)' : 'var(--col-border-subtle)',
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelectedTx(tx)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="myc-badge myc-badge-accent">Hop {idx + 1}</span>
                      <span className="myc-badge myc-badge-neutral">{tx.category}</span>
                    </div>
                    <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--col-text-muted)' }}>
                      {formatTimestamp(tx.timestamp)}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
                    <span style={{ color: 'var(--col-text-secondary)' }}>{shortenAddress(tx.from)}</span>
                    <ArrowRight size={13} color="var(--col-accent)" />
                    <span style={{ color: 'var(--col-text-primary)', fontWeight: 600 }}>{shortenAddress(tx.to)}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--col-text-muted)' }}>
                    <span>Amount: <strong style={{ color: 'var(--col-text-primary)' }}>{tx.amountBTC} BTC</strong> (${tx.amountUSD.toFixed(2)})</span>
                    <span>Risk Score: <strong style={{ color: 'var(--col-critical)' }}>{Math.round(tx.riskScore * 100)}%</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Forensic Transaction Inspector */}
        <div className="myc-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <ShieldCheck size={16} color="var(--col-accent)" />
              TX Inspection & Evidence Grounding
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 2 }}>
              Transaction Hash (SHA-256)
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--col-accent)', wordBreak: 'break-all', padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              {selectedTx.txid}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--col-border-subtle)', paddingBottom: 6 }}>
              <span style={{ color: 'var(--col-text-muted)' }}>Category:</span>
              <span className="myc-badge myc-badge-accent">{selectedTx.category}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--col-border-subtle)', paddingBottom: 6 }}>
              <span style={{ color: 'var(--col-text-muted)' }}>Native Value:</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--col-text-primary)' }}>{selectedTx.amountBTC} BTC</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--col-border-subtle)', paddingBottom: 6 }}>
              <span style={{ color: 'var(--col-text-muted)' }}>USD Valuation:</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--col-accent)', fontWeight: 600 }}>${selectedTx.amountUSD.toFixed(2)}</span>
            </div>
          </div>

          <div className="myc-warning-banner" style={{ fontSize: 11 }}>
            <AlertCircle size={14} style={{ flexShrink: 0 }} />
            <div>
              <strong>Subpoena Opportunity:</strong> The destination wallet corresponds to a deposit address cluster belonging to Kraken Exchange. A MLAT or judicial production order can resolve account KYC information.
            </div>
          </div>

          <button className="myc-btn myc-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Generate Subpoena Package (.PDF)
          </button>
        </div>
      </div>
    </div>
  );
}
