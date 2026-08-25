'use client';

import React from 'react';
import {
  X, ChevronRight, CheckCircle2, XCircle, AlertTriangle,
  Shield, Hash, Clock, Database, Link, HelpCircle, FileText,
  Activity, Layers, Eye, Network
} from 'lucide-react';
import type { SceneNode3D } from '@/data/orchid47Scene';

const NODE_TYPE_CSS: Record<string, string> = {
  PERSON_UNKNOWN:  'person',
  ALIAS:           'alias',
  VENDOR_ACCOUNT:  'listing',
  DRUG_LISTING:    'listing',
  WALLET:          'wallet',
  TRANSACTION:     'transaction',
  CHANNEL:         'channel',
  DOMAIN:          'domain',
  ONION_SERVICE:   'domain',
  INFRASTRUCTURE:  'infra',
  EVIDENCE:        'evidence',
};

const NODE_TYPE_LABEL: Record<string, string> = {
  PERSON_UNKNOWN:  'UNKNOWN ENTITY',
  ALIAS:           'ALIAS / HANDLE',
  VENDOR_ACCOUNT:  'VENDOR ACCOUNT',
  DRUG_LISTING:    'DRUG LISTING',
  WALLET:          'CRYPTO WALLET',
  TRANSACTION:     'TRANSACTION',
  CHANNEL:         'COMM. CHANNEL',
  DOMAIN:          'CLEARNET DOMAIN',
  ONION_SERVICE:   'ONION SERVICE',
  INFRASTRUCTURE:  'INFRASTRUCTURE',
  EVIDENCE:        'EVIDENCE OBJECT',
};

const HYPOTHESIS_COLORS: Record<string, string> = {
  H1: 'var(--sig-green)',
  H2: 'var(--sig-blue-hi)',
  H3: 'var(--sig-amber-hi)',
  H4: 'var(--sig-red-hi)',
};

interface Props {
  node: SceneNode3D | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function RightInvestigatorInspector({ node, isOpen, onClose }: Props) {
  if (!node) return (
    <aside className={`myc-inspector ${isOpen ? 'open' : ''}`}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10, color: 'var(--text-muted)', padding: 20, textAlign: 'center' }}>
        <Eye size={28} strokeWidth={1} />
        <div style={{ fontSize: 11, lineHeight: 1.5 }}>
          Select a node in the intelligence graph to open the investigation dossier.
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.08em' }}>
          AWAITING ENTITY SELECTION
        </div>
      </div>
    </aside>
  );

  const typeClass = NODE_TYPE_CSS[node.type] || 'evidence';
  const typeLabel = NODE_TYPE_LABEL[node.type] || node.type;
  const confPct = Math.round(node.confidence * 100);

  return (
    <aside className={`myc-inspector ${isOpen ? 'open' : ''}`}>
      {/* Header */}
      <div className="myc-inspector-header">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="myc-inspector-entity-type">
            <span className={`myc-node-type ${typeClass}`}>{typeLabel}</span>
          </div>
          <div className="myc-inspector-entity-name" style={{ marginTop: 6 }}>
            {node.label}
          </div>
          <div className="myc-inspector-entity-id">{node.sublabel}</div>
        </div>
        <button className="myc-inspector-close" onClick={onClose}>
          <X size={13} />
        </button>
      </div>

      <div className="myc-inspector-body">
        {/* Entity Status */}
        <div className="myc-inspector-section">
          <div className="myc-inspector-section-title">
            <Activity size={11} />
            Entity Status
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 3 }}>
                IDENTITY CONFIDENCE
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-display)', color: confPct === 0 ? 'var(--sig-red-hi)' : confPct > 75 ? 'var(--sig-green-hi)' : 'var(--sig-amber-hi)' }}>
                {confPct === 0 ? 'N/A' : `${confPct}%`}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 3 }}>
                VERIFICATION
              </div>
              <span className={`myc-status-pill ${node.isVerified ? 'active' : 'warning'}`} style={{ fontSize: 8 }}>
                {node.isVerified ? <><CheckCircle2 size={9} /> VERIFIED</> : <><AlertTriangle size={9} /> UNVERIFIED</>}
              </span>
            </div>
          </div>

          {node.confidence > 0 && (
            <div className="myc-conf-bar" style={{ marginBottom: 6 }}>
              <div
                className="myc-conf-fill"
                style={{
                  width: `${confPct}%`,
                  background: confPct > 75 ? 'var(--sig-green)' : confPct > 50 ? 'var(--sig-amber)' : 'var(--sig-red)',
                }}
              />
            </div>
          )}

          {/* Disclaimer */}
          <div style={{ fontSize: 9, color: 'var(--sig-amber)', fontFamily: 'var(--font-mono)', padding: '4px 6px', background: 'rgba(198,138,10,0.08)', border: '1px solid rgba(198,138,10,0.2)', borderRadius: 1, lineHeight: 1.4 }}>
            ⚠ POTENTIAL ASSOCIATION — NOT CONFIRMED
            {'\n'}Investigator verification required before action.
          </div>
        </div>

        {/* Signals */}
        {node.signals.length > 0 && (
          <div className="myc-inspector-section">
            <div className="myc-inspector-section-title">
              <Link size={11} />
              Why This Connection?
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {node.signals.map((sig, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: '1px solid rgba(15,34,54,0.6)' }}>
                  <span className={`myc-signal ${sig.type.toLowerCase()}`}>
                    {sig.type.replace('_', ' ')}
                  </span>
                  <span style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{sig.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Metadata */}
        <div className="myc-inspector-section">
          <div className="myc-inspector-section-title">
            <Database size={11} />
            Entity Metadata
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {Object.entries(node.metadata).map(([k, v]) => (
              <div key={k} className="myc-data-row">
                <span className="myc-data-label">{k}</span>
                <span className="myc-data-value" style={{ fontFamily: v.startsWith('20') || v.startsWith('1') || v.startsWith('3') ? 'var(--font-mono)' : 'inherit' }}>
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Competing Hypotheses */}
        {node.hypotheses.length > 0 && (
          <div className="myc-inspector-section">
            <div className="myc-inspector-section-title">
              <HelpCircle size={11} />
              Competing Hypotheses
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {node.hypotheses.map((h) => (
                <div key={h.code} className="myc-hypothesis-row">
                  <span className="myc-hypothesis-code" style={{ color: HYPOTHESIS_COLORS[h.code] || 'var(--sig-purple-hi)' }}>
                    {h.code}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="myc-hypothesis-text">{h.text}</div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--sig-green)' }}>
                        +{h.support} support
                      </span>
                      <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--sig-red-hi)' }}>
                        -{h.contradict} contradict
                      </span>
                    </div>
                    {/* Mini bar */}
                    <div style={{ marginTop: 4, height: 2, background: 'var(--surface-2)', borderRadius: 1, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(h.support / (h.support + h.contradict + 0.001)) * 100}%`, background: HYPOTHESIS_COLORS[h.code] || 'var(--sig-purple)' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 8, padding: '6px 8px', background: 'rgba(123,94,167,0.08)', border: '1px solid rgba(123,94,167,0.2)', borderRadius: 1 }}>
              <div style={{ fontSize: 9, color: 'var(--sig-purple-hi)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                INVESTIGATOR REVIEW REQUIRED
              </div>
              <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>
                These hypotheses require sworn investigator verification before any judicial action.
              </div>
            </div>
          </div>
        )}

        {/* Evidence References */}
        {node.evidenceRefs.length > 0 && (
          <div className="myc-inspector-section">
            <div className="myc-inspector-section-title">
              <FileText size={11} />
              Supporting Evidence
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {node.evidenceRefs.map((ref) => (
                <span key={ref} style={{ fontFamily: 'var(--font-mono)', fontSize: 9, padding: '2px 6px', background: 'rgba(0, 204, 144, 0.08)', border: '1px solid rgba(0, 204, 144, 0.25)', borderRadius: 1, color: 'var(--sig-green)' }}>
                  {ref.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Provenance Chain */}
        {node.provenance.length > 0 && (
          <div className="myc-inspector-section">
            <div className="myc-inspector-section-title">
              <Shield size={11} />
              Evidence Provenance Chain
            </div>
            <div style={{ paddingLeft: 4 }}>
              {node.provenance.map((step, i) => (
                <div key={i} className="myc-provenance-step">
                  <div className="myc-provenance-dot">{i + 1}</div>
                  <div className="myc-provenance-content">
                    <div className="myc-provenance-stage">{step.stage}</div>
                    <div className="myc-provenance-detail">{step.detail}</div>
                    {step.timestamp && (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-dim)', marginTop: 2 }} suppressHydrationWarning>
                        {step.timestamp.replace('T', ' ').replace('Z', ' UTC')}
                      </div>
                    )}
                    {!step.timestamp && (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--sig-amber)', marginTop: 2 }}>
                        PENDING — AWAITING INVESTIGATOR
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Action */}
        <div className="myc-inspector-section" style={{ borderBottom: 'none' }}>
          <div className="myc-inspector-section-title">
            <Layers size={11} />
            Recommended Investigator Action
          </div>
          <div style={{ padding: '8px', background: 'rgba(29, 126, 191, 0.06)', border: '1px solid rgba(29, 126, 191, 0.2)', borderRadius: 1 }}>
            <div style={{ fontSize: 10, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Conduct cross-platform alias verification for this entity before escalation.
              Cross-reference with seizure evidence (SN-2026-4471) and blockchain forensics before forming any formal hypothesis.
            </div>
            <button style={{
              marginTop: 8,
              padding: '5px 10px',
              fontSize: 9,
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              background: 'rgba(29, 126, 191, 0.15)',
              border: '1px solid rgba(29, 126, 191, 0.4)',
              borderRadius: 1,
              color: 'var(--sig-blue-hi)',
            }}>
              MARK FOR REVIEW — BADGE #842
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
