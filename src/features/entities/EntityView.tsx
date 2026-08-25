'use client';

import React, { useState } from 'react';
import {
  Users, ShieldAlert, CheckCircle2, XCircle, AlertTriangle,
  Fingerprint, Smartphone, Key, AtSign, Globe,
  FileText, ArrowRight, Shield, RefreshCw, Plus,
  Layers, Check, HelpCircle
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import {
  formatTimestamp, formatConfidenceScore, confidenceLevelColor,
  confidenceLevelBgColor
} from '@/lib/utils';
import type { Entity, Alias, Wallet } from '@/types/entity';
import { VerificationStatus, ConfidenceLevel } from '@/types/common';

export default function EntityView() {
  const { entities, selectedEntityId, selectEntity } = useMYCELIUM();
  const [selectedAlias, setSelectedAlias] = useState<Alias | null>(null);

  const entity = entities.find(e => e.id === selectedEntityId) || entities[0];

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* View Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Entity Resolution & Identity Matrix
            </h1>
            <span className="myc-badge myc-badge-accent">
              Splink Probabilistic ER
            </span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Multi-signal linkage across dark web forums, encrypted messengers, seized devices, and blockchain wallets.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="myc-btn myc-btn-ghost">
            <RefreshCw size={14} /> Re-cluster Graph
          </button>
          <button className="myc-btn myc-btn-primary">
            <Plus size={14} /> Manual Identity Link
          </button>
        </div>
      </div>

      {/* Epistemic Gating Notice */}
      <div className="myc-warning-banner" style={{ marginBottom: 20 }}>
        <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <span style={{ fontWeight: 600 }}>INVESTIGATOR VERIFICATION MANDATE:</span> Algorithmic match scores quantify probabilistic signal overlap. MYCELIUM explicitly separates <em>Potential Associations</em> from <em>Verified Identities</em>. No judicial warrants or arrests may be based solely on unverified ER clustering.
        </div>
      </div>

      {/* Entity Selection & Detail Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 20 }}>
        {/* Left: Entity List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Identified Cluster Profiles ({entities.length})
          </div>

          {entities.map(ent => {
            const isSelected = ent.id === entity?.id;
            return (
              <div
                key={ent.id}
                className="myc-card"
                style={{
                  cursor: 'pointer',
                  padding: 14,
                  borderColor: isSelected ? 'var(--col-accent)' : undefined,
                  background: isSelected ? 'var(--col-bg-active)' : 'var(--col-bg-card)',
                  transition: 'all 0.15s ease',
                }}
                onClick={() => {
                  selectEntity(ent.id);
                  setSelectedAlias(null);
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <span className="myc-badge myc-badge-neutral">{ent.type}</span>
                  <span style={{ fontSize: 11, fontWeight: 600 }} className={confidenceLevelColor(ent.overallConfidenceLevel)}>
                    {formatConfidenceScore(ent.overallConfidence)} Conf.
                  </span>
                </div>

                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 6 }}>
                  {ent.displayName}
                </div>

                <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--col-text-muted)' }}>
                  <span>{ent.aliases.length} Linked Aliases</span>
                  <span>•</span>
                  <span>{ent.wallets.length} Wallets</span>
                  <span>•</span>
                  <span style={{ color: 'var(--col-medium)' }}>Under Review</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Selected Entity Comprehensive Breakdown */}
        {entity ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Main Entity Summary Card */}
            <div className="myc-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span className="myc-badge myc-badge-accent">{entity.type}</span>
                    <span className="myc-badge myc-badge-medium">{entity.verificationStatus}</span>
                    <span style={{ fontSize: 11, color: 'var(--col-text-muted)', fontFamily: 'var(--font-mono)' }}>
                      ID: {entity.id}
                    </span>
                  </div>
                  <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-text-primary)', margin: 0 }}>
                    {entity.displayName}
                  </h2>
                </div>

                {/* Verification Action Buttons */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="myc-btn myc-btn-primary" style={{ fontSize: 11 }}>
                    <CheckCircle2 size={13} /> Confirm Association
                  </button>
                  <button className="myc-btn myc-btn-danger" style={{ fontSize: 11 }}>
                    <XCircle size={13} /> Refute Match
                  </button>
                </div>
              </div>

              {/* Confidence Meter */}
              <div style={{ marginBottom: 18, padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 6 }}>
                  <span style={{ color: 'var(--col-text-secondary)' }}>Multi-Signal Attribution Confidence:</span>
                  <span style={{ fontWeight: 600 }} className={confidenceLevelColor(entity.overallConfidenceLevel)}>
                    {formatConfidenceScore(entity.overallConfidence)} ({entity.overallConfidenceLevel})
                  </span>
                </div>
                <div className="myc-confidence-track" style={{ height: 6 }}>
                  <div
                    className="myc-confidence-fill"
                    style={{
                      width: `${entity.overallConfidence * 100}%`,
                      background: 'linear-gradient(90deg, var(--col-accent-dim), var(--col-accent))',
                    }}
                  />
                </div>
              </div>

              {/* Risk Factors */}
              {entity.riskFactors && entity.riskFactors.length > 0 && (
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                    Identified Operational Risk Indicators
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {entity.riskFactors.map((factor, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--col-text-secondary)' }}>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--col-critical)' }} />
                        {factor}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Linked Identifiers / Aliases Matrix */}
            <div className="myc-card" style={{ padding: 18 }}>
              <div className="myc-section-header">
                <div className="myc-section-title">
                  <Fingerprint size={16} color="var(--col-accent)" />
                  Linked Digital Identifiers & Cross-Platform Aliases
                </div>
                <span style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>
                  {entity.aliases.length} Discovered Signals
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
                {entity.aliases.map((alias) => (
                  <div
                    key={alias.id}
                    className="myc-card"
                    style={{
                      background: 'var(--col-bg-elevated)',
                      padding: 12,
                      border: '1px solid var(--col-border-subtle)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span className="myc-badge myc-badge-neutral" style={{ fontSize: 9 }}>{alias.platform || alias.type}</span>
                      <span style={{ fontSize: 10, fontWeight: 600 }} className={confidenceLevelColor(alias.attributionConfidenceLevel)}>
                        {Math.round(alias.attributionConfidence * 100)}% match
                      </span>
                    </div>

                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 4 }}>
                      {alias.value}
                    </div>

                    <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>
                      First Seen: {formatTimestamp(alias.firstSeen)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cryptographic & Financial Attribution */}
            <div className="myc-card" style={{ padding: 18 }}>
              <div className="myc-section-header">
                <div className="myc-section-title">
                  <Shield size={16} color="var(--col-accent)" />
                  Forensic Attribution & Alternative Explanations
                </div>
              </div>

              {/* Supporting vs Alternative Explanations */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {/* Supporting Points */}
                <div style={{ padding: 12, background: 'rgba(0,212,170,0.04)', border: '1px solid rgba(0,212,170,0.2)', borderRadius: 6 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-accent)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Check size={13} /> Corroborating Evidence Base ({entity.evidenceWeighting.supportingEvidence.length})
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {entity.evidenceWeighting.supportingEvidence.map((s, idx) => (
                      <li key={idx}>
                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--col-text-primary)' }}>{s.evidenceId}</span>: {s.evidenceType} {s.excerpt ? `— "${s.excerpt}"` : ''}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contradictions & Caveats */}
                <div style={{ padding: 12, background: 'rgba(255,107,53,0.04)', border: '1px solid rgba(255,107,53,0.2)', borderRadius: 6 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-high)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <HelpCircle size={13} /> Alternative Explanations & Caveats
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {entity.evidenceWeighting.alternativeExplanations.map((alt, idx) => (
                      <li key={idx}>{alt}</li>
                    ))}
                    {entity.evidenceWeighting.caveats.map((cav, idx) => (
                      <li key={`cav-${idx}`} style={{ color: 'var(--col-medium)' }}>{cav}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
