'use client';

import React, { useState } from 'react';
import {
  AlertTriangle, FileSearch, Users, Target, Brain,
  Bitcoin, Globe, Activity, Clock, ChevronRight,
  ShieldCheck, TrendingUp, Zap, Database, CheckCircle2,
  XCircle, Sparkles, UserCheck, Scale, Lock, Fingerprint,
  ArrowRight, Shield, Layers, Eye
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import dynamic from 'next/dynamic';
import { SufficiencyGatingEngine, SufficiencyVerdict } from '@/services/intelligence/sufficiencyGating';
import { ExplainableLeadEngine, LeadTriagePriority } from '@/services/intelligence/explainableLeadEngine';
import { formatTimestamp, timeAgo, formatConfidenceScore, shortenAddress } from '@/lib/utils';

const EvidenceConstellation3D = dynamic(
  () => import('@/components/3d/EvidenceConstellation3D'),
  {
    ssr: false,
    loading: () => (
      <div style={{ height: 310, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--col-bg-surface)', color: 'var(--col-text-muted)', fontSize: 11 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="animate-spin-slow" style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--col-accent)', borderTopColor: 'transparent' }} />
          Initializing Evidence Constellation...
        </div>
      </div>
    ),
  }
);

export default function CommandCenter() {
  const { activeCase, dashboardStats, evidence, entities, setActiveModule, selectLead } = useMYCELIUM();
  const [viewMode3D, setViewMode3D] = useState<boolean>(true);

  // Evidence Sufficiency Gate status
  const gateEval = SufficiencyGatingEngine.evaluate({
    targetSubject: 'QuantumVend_01 (TorMarket)',
    hasDirectIdentifierOverlap: true,
    hasCryptographicOverlap: true,
    hasFinancialLinkage: true,
    hasRepeatedCounterparty: true,
    hasTemporalOverlap: true,
    hasInfrastructureColocation: true,
    sourceModalityCount: 4,
  });

  const lead = ExplainableLeadEngine.getQuantumVendLead();

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* ─── ROW 1: ACTIVE CASE BANNER & TELEMETRY ─── */}
      <div className="myc-panel" style={{ padding: '14px 18px', background: 'var(--col-bg-surface)', borderColor: 'var(--col-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
              <span className="myc-badge myc-badge-accent">CASE #{activeCase.caseNumber}</span>
              <span className="myc-badge myc-badge-warning">{activeCase.classification}</span>
              <span className="myc-badge myc-badge-accent">ACTIVE INVESTIGATION</span>
            </div>
            <h1 style={{ fontSize: 16, fontWeight: 800, color: 'var(--col-text-primary)', margin: '0 0 4px 0', letterSpacing: '-0.01em' }}>
              {activeCase.title}
            </h1>
            <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: 0 }}>
              Lead Officer: <strong style={{ color: 'var(--col-text-primary)' }}>{activeCase.leadInvestigatorName}</strong> · Target: <strong>Synthetic Opioid Multi-Channel Trafficking Cell</strong>
            </p>
          </div>

          {/* KPI Metrics */}
          <div style={{ display: 'flex', gap: 16, textAlign: 'right' }}>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--col-text-dim)', textTransform: 'uppercase' }}>Evidence Items</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--col-text-primary)', fontFamily: 'var(--font-mono)' }}>127</div>
              <div style={{ fontSize: 9, color: 'var(--col-accent)' }}>100% Verified</div>
            </div>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--col-text-dim)', textTransform: 'uppercase' }}>Traced Crypto</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>$89,342</div>
              <div style={{ fontSize: 9, color: 'var(--col-text-muted)' }}>1.4821 BTC</div>
            </div>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--col-text-dim)', textTransform: 'uppercase' }}>Sufficiency Gate</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>CLEARED</div>
              <div style={{ fontSize: 9, color: 'var(--col-accent)' }}>Quality: 92%</div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── ROW 2: 3D LIVING EVIDENCE CONSTELLATION & SUFFICIENCY STATUS ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 16 }}>
        {/* 3D Living Network Hero */}
        <div className="myc-panel" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--col-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="myc-panel-title">
              <Sparkles size={14} color="var(--col-accent)" />
              Living Evidence Constellation & Topological Nexus
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className={`myc-btn ${viewMode3D ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
                style={{ fontSize: 10, padding: '2px 8px' }}
                onClick={() => setViewMode3D(true)}
              >
                3D WebGL
              </button>
              <button
                className={`myc-btn ${!viewMode3D ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
                style={{ fontSize: 10, padding: '2px 8px' }}
                onClick={() => setViewMode3D(false)}
              >
                2D Topo
              </button>
              <button
                className="myc-btn myc-btn-ghost"
                style={{ fontSize: 10, padding: '2px 8px' }}
                onClick={() => setActiveModule('graph')}
              >
                Open Graph Workspace <ChevronRight size={12} />
              </button>
            </div>
          </div>

          <div style={{ flex: 1, minHeight: 310, position: 'relative' }}>
            {viewMode3D ? (
              <EvidenceConstellation3D height={310} />
            ) : (
              <div style={{ height: 310, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--col-bg-surface)', color: 'var(--col-text-muted)', fontSize: 11 }}>
                2D Schematic Topology View Active (9 Nodes · 9 Relational Edges)
              </div>
            )}
          </div>
        </div>

        {/* Evidence Sufficiency Gate Monitor */}
        <div className="myc-panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Shield size={14} color="var(--col-accent)" />
              Evidence Sufficiency Gate
            </div>
            <span className="myc-badge myc-badge-accent">VERDICT: {gateEval.verdict}</span>
          </div>

          <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: 0 }}>
            {gateEval.reasoning}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '6px 0' }}>
            {gateEval.dimensions.map((dim) => (
              <div key={dim.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 8px', background: 'var(--col-bg-elevated)', borderRadius: 3 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {dim.isMet ? <CheckCircle2 size={13} color="var(--col-accent)" /> : <XCircle size={13} color="var(--col-critical)" />}
                  <span style={{ fontSize: 11, color: 'var(--col-text-primary)', fontWeight: 500 }}>{dim.name}</span>
                </div>
                <span style={{ fontSize: 10, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
                  {Math.round(dim.score * 100)}%
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'auto' }}>
            <button
              className="myc-btn myc-btn-primary"
              style={{ width: '100%', justifyContent: 'center', fontSize: 11 }}
              onClick={() => setActiveModule('guided-investigation')}
            >
              Launch Interactive Guided Pipeline <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* ─── ROW 3: TRIAGE LEADS, HYPOTHESIS CONFLICT, & EMERGING ENTITY CLUSTERS ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        {/* Card 1: Top Intelligence Lead (Explainable) */}
        <div className="myc-panel">
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Target size={14} color="var(--col-accent)" />
              Prioritized Intelligence Lead
            </div>
            <span className="myc-badge myc-badge-critical">HIGH PRIORITY</span>
          </div>

          <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
            {lead.title}
          </h3>

          <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', lineHeight: 1.4, margin: '0 0 10px 0' }}>
            {lead.questions.whatWasDiscovered}
          </p>

          <div style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 4, marginBottom: 12 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 2 }}>
              Statutory Subpoena Next Step:
            </div>
            <div style={{ fontSize: 11, color: 'var(--col-accent)' }}>
              {lead.questions.whatShouldInvestigatorInvestigateNext[0].action}
            </div>
          </div>

          <button
            className="myc-btn myc-btn-ghost"
            style={{ width: '100%', justifyContent: 'center', fontSize: 11 }}
            onClick={() => setActiveModule('leads')}
          >
            Review 6-Question Dossier <ChevronRight size={12} />
          </button>
        </div>

        {/* Card 2: ACH Hypothesis Conflict & Inconsistency Alert */}
        <div className="myc-panel">
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Brain size={14} color="var(--col-accent)" />
              Competing Hypotheses (ACH)
            </div>
            <span className="myc-badge myc-badge-accent">H1 LEADING (0.40 Penalty)</span>
          </div>

          <div style={{ fontSize: 11, color: 'var(--col-text-secondary)', marginBottom: 8, fontStyle: 'italic' }}>
            "Who is operating the QuantumVend_01 drug network?"
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
            <div style={{ padding: 6, background: 'rgba(0,192,139,0.06)', border: '1px solid rgba(0,192,139,0.25)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-accent)' }}>H1: Same Entity (Primary Actor)</strong>
              <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>Inconsistency: 0.40 · Corroborated by physical hardware</div>
            </div>

            <div style={{ padding: 6, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-text-primary)' }}>H2: Associated Co-Conspirators</strong>
              <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>Inconsistency: 0.95 · Transaction co-spending link</div>
            </div>

            <div style={{ padding: 6, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-text-primary)' }}>H3: Independent Entities</strong>
              <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>Inconsistency: 1.80 · Refuted by unique Wickr handle</div>
            </div>
          </div>

          <button
            className="myc-btn myc-btn-ghost"
            style={{ width: '100%', justifyContent: 'center', fontSize: 11 }}
            onClick={() => setActiveModule('hypotheses')}
          >
            Open Diagnostic Matrix <ChevronRight size={12} />
          </button>
        </div>

        {/* Card 3: Emerging Suspect Entity Cluster & Multi-Signal Linkage */}
        <div className="myc-panel">
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Users size={14} color="var(--col-accent)" />
              Emerging Entity Cluster
            </div>
            <span className="myc-badge myc-badge-warning">UNDER REVIEW</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--col-bg-elevated)', border: '1px solid var(--col-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Fingerprint size={16} color="var(--col-accent)" />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--col-text-primary)' }}>QuantumVend_01</div>
              <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>4 Linked Digital Identifiers · 1 Seized Device</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 10, fontFamily: 'var(--font-mono)', marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 6px', background: 'var(--col-bg-elevated)', borderRadius: 2 }}>
              <span style={{ color: 'var(--col-text-muted)' }}>Telegram:</span>
              <span style={{ color: 'var(--col-text-primary)' }}>@qvend_order_01</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 6px', background: 'var(--col-bg-elevated)', borderRadius: 2 }}>
              <span style={{ color: 'var(--col-text-muted)' }}>Wickr:</span>
              <span style={{ color: 'var(--col-text-primary)' }}>qv01secure</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 6px', background: 'var(--col-bg-elevated)', borderRadius: 2 }}>
              <span style={{ color: 'var(--col-text-muted)' }}>Bitcoin:</span>
              <span style={{ color: 'var(--col-accent)' }}>1BvB...VN2</span>
            </div>
          </div>

          <button
            className="myc-btn myc-btn-ghost"
            style={{ width: '100%', justifyContent: 'center', fontSize: 11 }}
            onClick={() => setActiveModule('entities')}
          >
            Inspect Entity Resolution <ChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
