'use client';

/**
 * MYCELIUM — Module Info Panel
 * Overlay information panels for non-graph intelligence views.
 */

import React from 'react';
import { Clock } from 'lucide-react';
import type { WorkspaceMode } from './LeftIntelligenceRail';
import { useMYCELIUM } from '@/store/intelligence';
import { VerificationStatus } from '@/types/common';
import { ORCHID47_NODES, ORCHID47_EDGES } from '@/data/orchid47Scene';

// ─── Evidence View ─────────────────────────────────────────────────────────────

function EvidenceView() {
  const { evidence } = useMYCELIUM();

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Evidence Exhibits</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>CH-DRG-2026-00841 · {evidence.length} ARTIFACTS INGESTED · 100% MERKLE VERIFIED</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {evidence.map((evd) => (
          <div key={evd.id} style={{ padding: '10px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', borderLeft: '2px solid var(--sig-green)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--sig-green)', fontWeight: 700, minWidth: 70 }}>
              {evd.id.toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'var(--text-primary)', fontWeight: 600, marginBottom: 2 }}>{evd.source.name}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {evd.mediaType} · {evd.contentHash?.slice(0, 12)}...
              </div>
            </div>
            <div>
              <span className="myc-status-pill active" style={{ fontSize: 8 }}>{evd.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Entity View ───────────────────────────────────────────────────────────────

function EntityView() {
  const { entities } = useMYCELIUM();

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Entity Resolution</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>MULTI-SIGNAL CLUSTERING · {entities.length} ENTITIES RESOLVED</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {entities.map((entity) => (
          <div key={entity.id} style={{ padding: '10px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>{entity.displayName}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-muted)', marginTop: 2 }}>{entity.type}</div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <span className={`myc-status-pill ${entity.verificationStatus === VerificationStatus.CONFIRMED ? 'active' : 'warning'}`} style={{ fontSize: 8 }}>
                {entity.verificationStatus}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Hypothesis View ───────────────────────────────────────────────────────────

function HypothesisView() {
  const { hypothesisMatrices } = useMYCELIUM();

  const matrix = hypothesisMatrices[0];
  if (!matrix) return <div style={{ padding: 20, color: 'var(--text-muted)' }}>No hypothesis matrix loaded.</div>;

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>ACH — Analysis of Competing Hypotheses</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--sig-purple-hi)', letterSpacing: '0.1em' }}>MATRIX: {matrix.id} · {matrix.hypotheses.length} COMPETING HYPOTHESES · HEUER METHODOLOGY</div>
      </div>

      {matrix.hypotheses.map((h, i) => {
        const supportCount = matrix.evidenceItems.filter(ei => {
          const r = ei.ratings[h.id];
          return r === 'CONSISTENT' || r === 'VERY_CONSISTENT';
        }).length;
        const contradictCount = matrix.evidenceItems.filter(ei => {
          const r = ei.ratings[h.id];
          return r === 'INCONSISTENT' || r === 'VERY_INCONSISTENT';
        }).length;
        const colors = ['var(--sig-green)', 'var(--sig-blue-hi)', 'var(--sig-amber)', 'var(--sig-red-hi)'];
        const col = colors[i % 4];

        return (
          <div key={h.id} style={{ padding: '12px 14px', marginBottom: 4, background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', borderLeft: `2px solid ${col}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, color: col }}>H{i + 1}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginLeft: 10 }}>{h.title}</span>
              </div>
              <span className={`myc-status-pill ${h.status === 'LEADING' ? 'active' : h.status === 'ELIMINATED' ? 'critical' : 'info'}`} style={{ fontSize: 8, flexShrink: 0, marginLeft: 12 }}>
                {h.status}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 6 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--sig-green)' }}>+{supportCount} SUPPORT</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--sig-red-hi)' }}>-{contradictCount} CONTRADICT</div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <div className="myc-conf-bar" style={{ flex: 1 }}>
                  <div className="myc-conf-fill" style={{ width: `${(supportCount / Math.max(1, supportCount + contradictCount)) * 100}%`, background: col }} />
                </div>
              </div>
            </div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{h.description}</div>
          </div>
        );
      })}

      <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(123,94,167,0.06)', border: '1px solid rgba(123,94,167,0.25)', borderRadius: 1 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--sig-purple-hi)', fontWeight: 700, marginBottom: 4 }}>INVESTIGATOR GUIDANCE — ACH RED TEAM REQUIRED</div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          Before escalating any hypothesis to judicial action, a Red Team review is required. This matrix requires sworn investigator verification (Badge #842).
        </div>
      </div>
    </div>
  );
}

// ─── Leads View ────────────────────────────────────────────────────────────────

function LeadsView() {
  const { leads } = useMYCELIUM();

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Investigative Leads</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>EXPLAINABLE · EVIDENCE-SUPPORTED · VERIFIABLE</div>
      </div>
      {leads.map((lead) => (
        <div key={lead.id} style={{ marginBottom: 4, padding: '12px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', borderLeft: `2px solid ${lead.priority === 'CRITICAL' ? 'var(--sig-red)' : lead.priority === 'HIGH' ? 'var(--sig-amber)' : 'var(--sig-blue)'}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-muted)', marginBottom: 2 }}>{lead.id.toUpperCase()}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{lead.title}</div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <span className={`myc-status-pill ${lead.priority === 'CRITICAL' ? 'critical' : lead.priority === 'HIGH' ? 'warning' : 'info'}`} style={{ fontSize: 8 }}>
                {lead.priority}
              </span>
              <span className="myc-status-pill info" style={{ fontSize: 8 }}>{lead.status}</span>
            </div>
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.5 }}>{lead.summary}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Provenance View ───────────────────────────────────────────────────────────

function ProvenanceView() {
  const nodeCount = ORCHID47_NODES.length;
  const edgeCount = ORCHID47_EDGES.length;

  const verifiedNodes = ORCHID47_NODES.filter(n => n.isVerified).length;

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Merkle Audit Trail</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--sig-green)', letterSpacing: '0.1em' }}>
          127 ARTIFACTS · 100% VERIFIED · IMMUTABLE CHAIN
        </div>
      </div>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, marginBottom: 16 }}>
        {[
          { label: 'Graph Nodes', value: nodeCount, color: 'var(--sig-blue-hi)' },
          { label: 'Relationships', value: edgeCount, color: 'var(--sig-purple-hi)' },
          { label: 'Verified Nodes', value: verifiedNodes, color: 'var(--sig-green-hi)' },
          { label: 'Unverified', value: nodeCount - verifiedNodes, color: 'var(--sig-amber-hi)' },
        ].map(item => (
          <div key={item.label} style={{ padding: '12px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-display)', color: item.color }}>{item.value}</div>
            <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 2 }}>{item.label.toUpperCase()}</div>
          </div>
        ))}
      </div>

      {/* Node provenance summary */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {ORCHID47_NODES.slice(0, 8).map((node) => (
          <div key={node.id} style={{ padding: '8px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-dim)', width: 100, flexShrink: 0 }}>
              {node.id.toUpperCase()}
            </div>
            <div style={{ flex: 1, fontSize: 10, color: 'var(--text-secondary)' }}>{node.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: node.isVerified ? 'var(--sig-green)' : 'var(--sig-amber)' }}>
              {node.isVerified ? '✓ VERIFIED' : '○ PENDING'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-dim)' }} suppressHydrationWarning>
              {node.provenance[0]?.timestamp ? node.provenance[0].timestamp.split('T')[0] : '—'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Blockchain View ───────────────────────────────────────────────────────────

function BlockchainView() {
  const wallets = ORCHID47_NODES.filter(n => n.type === 'WALLET');
  const txs = ORCHID47_NODES.filter(n => n.type === 'TRANSACTION');

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Blockchain Forensics</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>BITCOIN NETWORK · UTXO CLUSTER ANALYSIS · TRANSACTION GRAPH</div>
      </div>

      <div style={{ marginBottom: 12, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--sig-amber)', letterSpacing: '0.08em' }}>WALLETS</div>
      {wallets.map(w => (
        <div key={w.id} style={{ marginBottom: 4, padding: '10px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', borderLeft: '2px solid var(--sig-amber)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--sig-amber-hi)', marginBottom: 4 }}>{w.label}</div>
          {Object.entries(w.metadata).map(([k, v]) => (
            <div key={k} className="myc-data-row">
              <span className="myc-data-label">{k}</span>
              <span className="myc-data-value">{v}</span>
            </div>
          ))}
        </div>
      ))}

      <div style={{ margin: '12px 0 8px', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--sig-orange)', letterSpacing: '0.08em' }}>TRANSACTIONS</div>
      {txs.map(tx => (
        <div key={tx.id} style={{ marginBottom: 4, padding: '10px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', borderLeft: '2px solid var(--sig-orange)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--sig-orange-hi)', marginBottom: 4 }}>{tx.label}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{tx.sublabel}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Dark Web View ─────────────────────────────────────────────────────────────

function DarkWebView() {
  const onions = ORCHID47_NODES.filter(n => n.type === 'ONION_SERVICE' || n.type === 'DOMAIN');
  const vendors = ORCHID47_NODES.filter(n => n.type === 'VENDOR_ACCOUNT');

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Dark Web Intelligence</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>TORMARKET · DARKALLEY · ONION SERVICES · INFRASTRUCTURE ANALYSIS</div>
      </div>

      <div style={{ marginBottom: 12, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--sig-purple-hi)', letterSpacing: '0.08em' }}>ONION SERVICES & DOMAINS</div>
      {onions.map(on => (
        <div key={on.id} style={{ marginBottom: 4, padding: '10px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', borderLeft: '2px solid var(--sig-purple)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--sig-purple-hi)', marginBottom: 4 }}>{on.label}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>{on.sublabel}</div>
          {Object.entries(on.metadata).map(([k, v]) => (
            <div key={k} className="myc-data-row">
              <span className="myc-data-label">{k}</span>
              <span className="myc-data-value">{v}</span>
            </div>
          ))}
        </div>
      ))}

      <div style={{ margin: '12px 0 8px', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--sig-orange)', letterSpacing: '0.08em' }}>VENDOR ACCOUNTS</div>
      {vendors.map(v => (
        <div key={v.id} style={{ marginBottom: 4, padding: '10px 14px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', borderLeft: '2px solid var(--sig-orange)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--sig-orange-hi)', marginBottom: 4 }}>{v.label}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{v.sublabel}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Cases View ────────────────────────────────────────────────────────────────

function CasesView() {
  const { activeCase } = useMYCELIUM();

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Case File Dossier</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>{activeCase.caseNumber}</div>
      </div>
      <div style={{ padding: '16px', background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)' }}>
        <div style={{ marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{activeCase.title}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{activeCase.summary}</div>
        </div>
        {([
          ['Case Number', activeCase.caseNumber],
          ['Classification', activeCase.classification],
          ['Status', activeCase.status],
          ['Opened', activeCase.openedAt ? activeCase.openedAt.split('T')[0] : '—'],
          ['Lead Investigator', activeCase.leadInvestigatorId],
        ] as [string, string][]).map(([k, v]) => (
          <div key={k} className="myc-data-row">
            <span className="myc-data-label">{k}</span>
            <span className="myc-data-value">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Temporal View ─────────────────────────────────────────────────────────────

function TemporalView() {
  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Temporal Replay</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
          USE THE BOTTOM DOCK TIMELINE TO REPLAY THE INVESTIGATION
        </div>
      </div>
      <div style={{ padding: 20, background: 'rgba(11,25,41,0.8)', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 11 }}>
        <Clock size={32} strokeWidth={1} style={{ margin: '0 auto 12px', display: 'block', color: 'var(--sig-blue)' }} />
        Use the timeline scrubber in the bottom dock to replay investigation events.
        <br /><br />
        Click any event node on the timeline to jump to that point and highlight relevant graph nodes.
        <br /><br />
        Press <span style={{ fontFamily: 'var(--font-mono)', background: 'var(--surface-2)', padding: '1px 5px', borderRadius: 2 }}>Space</span> to play/pause the temporal replay.
      </div>
    </div>
  );
}

// ─── Module Panel Router ──────────────────────────────────────────────────────

interface ModuleInfoPanelProps {
  mode: WorkspaceMode;
}

export default function ModuleInfoPanel({ mode }: ModuleInfoPanelProps) {
  const views: Partial<Record<WorkspaceMode, React.ComponentType>> = {
    evidence:     EvidenceView,
    entities:     EntityView,
    hypotheses:   HypothesisView,
    leads:        LeadsView,
    cases:        CasesView,
    provenance:   ProvenanceView,
    blockchain:   BlockchainView,
    darkweb:      DarkWebView,
    temporal:     TemporalView,
  };

  const View = views[mode];
  if (!View) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflowY: 'auto',
        background: 'rgba(5, 8, 13, 0.88)',
        backdropFilter: 'blur(12px)',
        animation: 'myc-fade-in 0.2s ease',
      }}
    >
      <View />
    </div>
  );
}
