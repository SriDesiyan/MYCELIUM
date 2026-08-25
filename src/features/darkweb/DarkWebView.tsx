'use client';

import React, { useState } from 'react';
import {
  Globe, ShieldAlert, Key, Search, ShoppingBag,
  Cpu, AlertTriangle, Eye, CheckCircle2, Lock, Terminal,
  ExternalLink, FileCode
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { formatTimestamp } from '@/lib/utils';

export default function DarkWebView() {
  const [activeTab, setActiveTab] = useState<'listings' | 'deanonymization' | 'pgp'>('listings');

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Dark Web & Onion Intelligence Engine
            </h1>
            <span className="myc-badge myc-badge-accent">Tor .onion Crawlers Active</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Automated marketplace scraping, vendor profile reconciliation, PGP key tracking, and infrastructure leak scanning.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className={`myc-btn ${activeTab === 'listings' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
            onClick={() => setActiveTab('listings')}
          >
            <ShoppingBag size={14} /> Market Listings
          </button>
          <button
            className={`myc-btn ${activeTab === 'deanonymization' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
            onClick={() => setActiveTab('deanonymization')}
          >
            <ShieldAlert size={14} /> Deanonymization Signals
          </button>
          <button
            className={`myc-btn ${activeTab === 'pgp' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
            onClick={() => setActiveTab('pgp')}
          >
            <Key size={14} /> PGP Keyring Matrix
          </button>
        </div>
      </div>

      {activeTab === 'listings' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20 }}>
          {/* Listings Table */}
          <div className="myc-card" style={{ padding: 20 }}>
            <div className="myc-section-header">
              <div className="myc-section-title">
                <Globe size={16} color="var(--col-accent)" />
                Scraped Illicit Substance Listings
              </div>
              <span className="myc-badge myc-badge-neutral">3 Monitored Markets</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="myc-badge myc-badge-critical">SYNTHETIC OPIOID</span>
                    <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--col-accent)' }}>TorMarket</span>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>2026-08-10 03:22 UTC</span>
                </div>

                <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
                  Ultra-Pure Synthetic Fentanyl Analogue (5g) — Stealth Shipping
                </h3>

                <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', margin: '0 0 10px 0' }}>
                  Vendor: <strong style={{ color: 'var(--col-accent)' }}>QuantumVend_01</strong> · Escrow Price: <strong>0.0082 BTC (~$512)</strong> · Ships from: Worldwide
                </p>

                <div style={{ display: 'flex', gap: 8, fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                  <span className="myc-badge myc-badge-neutral">PGP Required</span>
                  <span className="myc-badge myc-badge-neutral">Wickr: qv01secure</span>
                  <span className="myc-badge myc-badge-accent">ML Classification: 97.4%</span>
                </div>
              </div>

              <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="myc-badge myc-badge-high">METHAMPHETAMINE</span>
                    <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--col-accent)' }}>AlphaDark</span>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>2026-08-09 18:40 UTC</span>
                </div>

                <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
                  Crystal Meth HQ D-Meth 98% purity (28g / 1oz)
                </h3>

                <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', margin: '0 0 10px 0' }}>
                  Vendor: <strong style={{ color: 'var(--col-accent)' }}>ApexSupply_EU</strong> · Escrow Price: <strong>0.014 BTC (~$890)</strong> · Ships from: DE/NL
                </p>

                <div style={{ display: 'flex', gap: 8, fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                  <span className="myc-badge myc-badge-neutral">PGP: 7E4B92C...</span>
                  <span className="myc-badge myc-badge-accent">ML Classification: 99.1%</span>
                </div>
              </div>
            </div>
          </div>

          {/* ML Classifier & Drug Taxonomy */}
          <div className="myc-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="myc-section-header">
              <div className="myc-section-title">
                <Cpu size={16} color="var(--col-accent)" />
                ML Drug Extraction Model
              </div>
            </div>

            <div style={{ fontSize: 12, color: 'var(--col-text-secondary)' }}>
              BERT/BioBERT fine-tuned on chemical nomenclature and darknet slang dictionaries.
            </div>

            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                <span style={{ color: 'var(--col-text-muted)' }}>Model Version:</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--col-text-primary)' }}>mycelium-substance-v3.1</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                <span style={{ color: 'var(--col-text-muted)' }}>Precision / Recall:</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--col-accent)' }}>98.2% / 96.7%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                <span style={{ color: 'var(--col-text-muted)' }}>Active Slang Terms:</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--col-text-primary)' }}>4,821 patterns</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'deanonymization' && (
        <div className="myc-card" style={{ padding: 20 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <ShieldAlert size={16} color="var(--col-critical)" />
              OnionScan-Style Hidden Service Deanonymization Leaks
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
              <span className="myc-badge myc-badge-critical" style={{ marginBottom: 8 }}>APACHE MOD_STATUS LEAK</span>
              <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
                Server Status Page Accessible
              </h4>
              <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: 0 }}>
                Server IP address leaked via unconfigured /server-status endpoint on hidden service: <strong>194.26.29.114 (AS208046)</strong>.
              </p>
            </div>

            <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
              <span className="myc-badge myc-badge-high" style={{ marginBottom: 8 }}>EXIF GPS COORDINATES</span>
              <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
                Product Image Geotag Retained
              </h4>
              <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: 0 }}>
                Listing image contained unstripped EXIF tags with camera serial and GPS coordinate: <strong>52.3676° N, 4.9041° E (Amsterdam)</strong>.
              </p>
            </div>

            <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
              <span className="myc-badge myc-badge-accent" style={{ marginBottom: 8 }}>CLEARNET PGP MATCH</span>
              <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
                PGP Key Published on GitHub / Keyserver
              </h4>
              <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: 0 }}>
                Vendor public key fingerprint matches public developer key registered to email on keys.openpgp.org.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pgp' && (
        <div className="myc-card" style={{ padding: 20 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Key size={16} color="var(--col-accent)" />
              PGP Key Attribution & Identity Cross-Correlation
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, background: 'var(--col-bg-elevated)', padding: 16, borderRadius: 6, color: 'var(--col-text-secondary)' }}>
            <div style={{ color: 'var(--col-accent)', marginBottom: 8 }}>// PGP KEY FINGERPRINT MATCH: A1B2 C3D4 E5F6 7890 1234 5678 9ABC DEF0 1234 5678</div>
            <div>UserID: QuantumVend Security &lt;qv01secure@proton.me&gt;</div>
            <div>Key Size: RSA 4096 / Created: 2025-11-14 / Algorithm: Ed25519</div>
            <div style={{ marginTop: 8, color: 'var(--col-text-primary)' }}>
              Linked Artifacts: evd-001 (TorMarket Listing) · evd-004 (Samsung S23 Seized Keychain)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
