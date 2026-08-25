'use client';

import React from 'react';
import {
  FolderOpen, Shield, Users, Calendar, Clock,
  FileCheck, Download, CheckCircle2, ChevronRight,
  TrendingUp, Database, AlertCircle, Plus
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { formatTimestamp } from '@/lib/utils';

export default function CasesView() {
  const { activeCase, evidence, entities, leads } = useMYCELIUM();

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Case File Management & Evidentiary Dossier
            </h1>
            <span className="myc-badge myc-badge-accent">Case #{activeCase.caseNumber}</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Official police case binder integrating digital exhibits, forensic attribution logs, and audit trails.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="myc-btn myc-btn-ghost">
            <Plus size={14} /> Link Supplementary Exhibit
          </button>
          <button className="myc-btn myc-btn-primary">
            <Download size={14} /> Export Court Brief (.PDF)
          </button>
        </div>
      </div>

      {/* Main Case Summary Dossier */}
      <div className="myc-card" style={{ padding: 22, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
              <span className="myc-badge myc-badge-accent">{activeCase.type}</span>
              <span className="myc-badge myc-badge-medium">{activeCase.classification}</span>
              <span className="myc-badge myc-badge-accent">STATUS: {activeCase.status}</span>
            </div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-text-primary)', margin: 0 }}>
              {activeCase.title}
            </h2>
          </div>

          <div style={{ textAlign: 'right', fontSize: 11, color: 'var(--col-text-muted)' }}>
            <div>Lead Investigator: <strong style={{ color: 'var(--col-text-primary)' }}>{activeCase.leadInvestigatorName}</strong></div>
            <div>Opened: {formatTimestamp(activeCase.openedAt)}</div>
          </div>
        </div>

        <p style={{ fontSize: 13, color: 'var(--col-text-secondary)', lineHeight: 1.6, margin: '0 0 20px 0' }}>
          {activeCase.summary}
        </p>

        {/* Case Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, padding: 14, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
          <div>
            <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>TOTAL EXHIBITS</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-text-primary)', fontFamily: 'var(--font-mono)' }}>
              {activeCase.stats.totalEvidence}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>SUSPECT CLUSTERS</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
              {activeCase.stats.entitiesIdentified}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>ACTIVE ACTION LEADS</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-high)', fontFamily: 'var(--font-mono)' }}>
              {activeCase.stats.activeLeads}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>COMPETING HYPOTHESES</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-text-primary)', fontFamily: 'var(--font-mono)' }}>
              {activeCase.stats.openHypotheses}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>AVG EVIDENCE STRENGTH</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
              {Math.round(activeCase.stats.evidenceStrengthAverage * 100)}%
            </div>
          </div>
        </div>
      </div>

      {/* Case Exhibits Inventory & Timeline */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Linked Exhibits List */}
        <div className="myc-card" style={{ padding: 18 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Database size={16} color="var(--col-accent)" />
              Enrolled Evidence Exhibits ({evidence.length})
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {evidence.map((evd) => (
              <div key={evd.id} className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--col-accent)' }}>{evd.id}</span>
                  <span style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>{formatTimestamp(evd.acquisitionTimestamp)}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--col-text-primary)' }}>
                  {evd.source.name}
                </div>
                <div style={{ fontSize: 10, color: 'var(--col-text-secondary)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
                  SHA-256: {evd.contentHash.substring(0, 24)}...
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investigative Team & Assignment */}
        <div className="myc-card" style={{ padding: 18 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Users size={16} color="var(--col-accent)" />
              Assigned Officers & Chain of Custody Handlers
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--col-text-primary)' }}>DC Investigator 1 (Lead Officer)</div>
                <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>Special Operations / Cyber-Narcotics</div>
              </div>
              <span className="myc-badge myc-badge-accent">LEAD</span>
            </div>

            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--col-text-primary)' }}>Financial Analyst 2</div>
                <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>Crypto Forensics & FIU Liaison</div>
              </div>
              <span className="myc-badge myc-badge-neutral">MEMBER</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
