'use client';

import React, { useState } from 'react';
import {
  Brain, ShieldAlert, CheckCircle2, XCircle, AlertTriangle,
  RefreshCw, Sparkles, Plus, HelpCircle, Layers,
  ChevronRight, ArrowDownUp, Check, Scale, Shield,
  FileCheck2, UserCheck, CheckSquare, Clock
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { recalculateMatrix } from '@/lib/ach-engine';
import { HypothesisAdapter, StandardHypothesisCode } from '@/services/adapters/hypothesisAdapter';
import { formatTimestamp } from '@/lib/utils';
import type { HypothesisMatrix, ConsistencyRating } from '@/types/hypothesis';
import { ConsistencyRating as CR } from '@/types/hypothesis';

const RATING_COLORS: Record<ConsistencyRating, { bg: string; color: string; label: string }> = {
  [CR.VERY_CONSISTENT]: { bg: 'rgba(0, 212, 170, 0.15)', color: '#00d4aa', label: '++' },
  [CR.CONSISTENT]: { bg: 'rgba(52, 211, 153, 0.12)', color: '#34d399', label: '+' },
  [CR.NEUTRAL]: { bg: 'rgba(107, 124, 147, 0.1)', color: '#8ba4be', label: '0' },
  [CR.INCONSISTENT]: { bg: 'rgba(255, 107, 53, 0.15)', color: '#ff6b35', label: '-' },
  [CR.VERY_INCONSISTENT]: { bg: 'rgba(255, 59, 92, 0.2)', color: '#ff3b5c', label: '--' },
  [CR.NOT_APPLICABLE]: { bg: 'transparent', color: '#4d6b8a', label: 'N/A' },
};

export default function HypothesisView() {
  const { hypothesisMatrices } = useMYCELIUM();
  const [matrix, setMatrix] = useState<HypothesisMatrix>(hypothesisMatrices[0]);
  const [activeTab, setActiveTab] = useState<'4-hypotheses' | 'matrix' | 'red-team'>('4-hypotheses');

  // Standardized 4-Hypothesis evaluation from adapter
  const achDossier = HypothesisAdapter.evaluateHypotheses({
    question: matrix.question,
    targetEntities: ['QuantumVend_01', 'Samsung S23 (Seized Device)'],
    hasWalletMatch: true,
    hasHandleMatch: true,
    hasDeviceMatch: true,
    hasSharedInfrastructure: false,
  });

  const [hypothesesList, setHypothesesList] = useState(achDossier.hypotheses);

  const handleUpdateStatus = (code: StandardHypothesisCode, newStatus: 'CONFIRMED' | 'REFUTED' | 'UNDER_INVESTIGATION') => {
    setHypothesesList(prev => prev.map(h => h.code === code ? { ...h, investigatorReviewStatus: newStatus } : h));
  };

  const handleRatingCycle = (evidenceId: string, hypothesisId: string) => {
    const currentRating = matrix.evidenceItems.find(e => e.id === evidenceId)?.ratings[hypothesisId] || CR.NEUTRAL;
    const cycleOrder: ConsistencyRating[] = [
      CR.VERY_CONSISTENT,
      CR.CONSISTENT,
      CR.NEUTRAL,
      CR.INCONSISTENT,
      CR.VERY_INCONSISTENT,
    ];
    const nextIdx = (cycleOrder.indexOf(currentRating) + 1) % cycleOrder.length;
    const nextRating = cycleOrder[nextIdx];

    const updatedEvidence = matrix.evidenceItems.map(item => {
      if (item.id === evidenceId) {
        return {
          ...item,
          ratings: { ...item.ratings, [hypothesisId]: nextRating },
        };
      }
      return item;
    });

    const updatedMatrix: HypothesisMatrix = { ...matrix, evidenceItems: updatedEvidence };
    const { hypotheses, leadingHypothesisId } = recalculateMatrix(updatedMatrix);

    setMatrix({
      ...updatedMatrix,
      hypotheses,
      leadingHypothesisId,
    });
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Analysis of Competing Hypotheses (ACH) Engine
            </h1>
            <span className="myc-badge myc-badge-accent">Standardized 4-Hypothesis Framework</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Heuer diagnostic matrix & anti-confirmation bias falsification engine with explicit supporting, contradicting, and missing evidence tracking.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className={`myc-btn ${activeTab === '4-hypotheses' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
            onClick={() => setActiveTab('4-hypotheses')}
          >
            <Layers size={14} /> 4-Hypothesis Dossier
          </button>
          <button
            className={`myc-btn ${activeTab === 'matrix' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
            onClick={() => setActiveTab('matrix')}
          >
            <Scale size={14} /> Diagnostic Matrix
          </button>
          <button
            className={`myc-btn ${activeTab === 'red-team' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
            onClick={() => setActiveTab('red-team')}
          >
            <ShieldAlert size={14} /> Red Team Protocol
          </button>
        </div>
      </div>

      {/* Epistemic Focus Banner */}
      <div className="myc-card" style={{ padding: 14, marginBottom: 18, background: 'rgba(0, 212, 170, 0.04)', borderColor: 'rgba(0, 212, 170, 0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600, color: 'var(--col-accent)', marginBottom: 4 }}>
          <Brain size={16} /> Target Investigative Question:
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--col-text-primary)' }}>
          "{matrix.question}"
        </div>
      </div>

      {/* TAB 1: 4-HYPOTHESIS STANDARD DOSSIER */}
      {activeTab === '4-hypotheses' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {hypothesesList.map((h) => {
            const isLeading = h.isLeading;
            return (
              <div
                key={h.code}
                className="myc-card"
                style={{
                  padding: 20,
                  borderColor: isLeading ? 'var(--col-accent)' : 'var(--col-border)',
                  background: isLeading ? 'rgba(0, 212, 170, 0.03)' : 'var(--col-bg-card)',
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                      <span className={`myc-badge ${isLeading ? 'myc-badge-accent' : 'myc-badge-neutral'}`}>
                        {h.code}
                      </span>
                      {isLeading && (
                        <span className="myc-badge myc-badge-accent" style={{ fontWeight: 700 }}>
                          ★ LEADING HYPOTHESIS
                        </span>
                      )}
                      <span className="myc-badge myc-badge-medium">
                        Status: {h.investigatorReviewStatus}
                      </span>
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--col-text-primary)', margin: 0 }}>
                      {h.title}
                    </h3>
                  </div>

                  {/* Verification Status Controls */}
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      className="myc-btn myc-btn-primary"
                      style={{ fontSize: 11 }}
                      onClick={() => handleUpdateStatus(h.code, 'CONFIRMED')}
                    >
                      <CheckCircle2 size={13} /> Confirm
                    </button>
                    <button
                      className="myc-btn myc-btn-danger"
                      style={{ fontSize: 11 }}
                      onClick={() => handleUpdateStatus(h.code, 'REFUTED')}
                    >
                      <XCircle size={13} /> Refute
                    </button>
                  </div>
                </div>

                <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', marginBottom: 14 }}>
                  {h.description}
                </p>

                {/* Evidence Strength Meter */}
                <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 6, marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                    <span style={{ color: 'var(--col-text-muted)' }}>Evidence Strength Score:</span>
                    <span style={{ fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
                      {Math.round(h.evidenceStrengthScore * 100)}% (Inconsistency Penalty: {h.inconsistencyScore.toFixed(2)})
                    </span>
                  </div>
                  <div className="myc-confidence-track">
                    <div
                      className="myc-confidence-fill"
                      style={{
                        width: `${h.evidenceStrengthScore * 100}%`,
                        background: 'linear-gradient(90deg, var(--col-accent-dim), var(--col-accent))',
                      }}
                    />
                  </div>
                </div>

                {/* 4 Pillars Grid: Supporting, Contradictory, Missing, Alternative */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                  {/* 1. Supporting Evidence */}
                  <div style={{ padding: 12, background: 'rgba(0, 212, 170, 0.04)', border: '1px solid rgba(0, 212, 170, 0.2)', borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Check size={13} /> Supporting Evidence ({h.supportingEvidence.length})
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {h.supportingEvidence.map(s => (
                        <li key={s.id}>
                          <span className="myc-badge myc-badge-neutral" style={{ fontSize: 8 }}>{s.sourceType}</span> {s.description}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 2. Contradictory Evidence */}
                  <div style={{ padding: 12, background: 'rgba(255, 59, 92, 0.04)', border: '1px solid rgba(255, 59, 92, 0.2)', borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-critical)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <XCircle size={13} /> Contradictory Evidence ({h.contradictoryEvidence.length})
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {h.contradictoryEvidence.map(c => (
                        <li key={c.id}>
                          <span className="myc-badge myc-badge-neutral" style={{ fontSize: 8 }}>{c.sourceType}</span> {c.description}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 3. Missing Evidence Checklist */}
                  <div style={{ padding: 12, background: 'var(--col-bg-elevated)', border: '1px solid var(--col-border-subtle)', borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-medium)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <HelpCircle size={13} /> Critical Missing Evidence Gaps ({h.missingEvidence.length})
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {h.missingEvidence.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 4. Alternative Explanation */}
                  <div style={{ padding: 12, background: 'var(--col-bg-elevated)', border: '1px solid var(--col-border-subtle)', borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-high)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <AlertTriangle size={13} /> Explicit Alternative Explanation
                    </div>
                    <p style={{ margin: 0, fontSize: 11, color: 'var(--col-text-secondary)', lineHeight: 1.5 }}>
                      {h.alternativeExplanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: HEUER MATRIX */}
      {activeTab === 'matrix' && (
        <div className="myc-card" style={{ padding: 20, overflowX: 'auto' }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Scale size={16} color="var(--col-accent)" />
              Richards Heuer Diagnostic Evidence Consistency Matrix
            </div>
            <span style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>
              Click cell buttons to cycle (++, +, 0, -, --)
            </span>
          </div>

          <table className="myc-table">
            <thead>
              <tr>
                <th style={{ width: '40%' }}>Evidence Artifact Description</th>
                <th style={{ width: '12%', textAlign: 'center' }}>Diag. Weight</th>
                {matrix.hypotheses.map((hyp) => (
                  <th key={hyp.id} style={{ textAlign: 'center', minWidth: 160 }}>
                    <div style={{ color: hyp.id === matrix.leadingHypothesisId ? 'var(--col-accent)' : 'var(--col-text-primary)', fontWeight: 700 }}>
                      {hyp.title.split(':')[0]}
                    </div>
                    <div style={{ fontSize: 9, fontWeight: 400, color: 'var(--col-text-muted)', textTransform: 'none' }}>
                      {hyp.title.split(':')[1]?.trim() || hyp.title}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.evidenceItems.map((evi) => (
                <tr key={evi.id}>
                  <td>
                    <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--col-text-primary)', marginBottom: 2 }}>
                      {evi.description}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--col-text-muted)', fontFamily: 'var(--font-mono)' }}>
                      Sources: {evi.sourceReferences.map(s => s.evidenceId).join(', ')}
                    </div>
                  </td>

                  <td style={{ textAlign: 'center' }}>
                    <span className="myc-badge myc-badge-neutral" style={{ fontFamily: 'var(--font-mono)' }}>
                      {evi.diagnosticWeight.toFixed(2)}
                    </span>
                  </td>

                  {matrix.hypotheses.map((hyp) => {
                    const rating = evi.ratings[hyp.id] || CR.NEUTRAL;
                    const cfg = RATING_COLORS[rating];

                    return (
                      <td key={hyp.id} style={{ textAlign: 'center' }}>
                        <button
                          className="myc-btn"
                          style={{
                            background: cfg.bg,
                            color: cfg.color,
                            borderColor: cfg.color,
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '3px 10px',
                            minWidth: 46,
                            justifyContent: 'center',
                          }}
                          onClick={() => handleRatingCycle(evi.id, hyp.id)}
                        >
                          {cfg.label}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}

              <tr style={{ background: 'var(--col-bg-elevated)', fontWeight: 700 }}>
                <td style={{ color: 'var(--col-text-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: 11 }}>
                  Total Inconsistency Penalty (Lower = More Consistent)
                </td>
                <td style={{ textAlign: 'center', color: 'var(--col-text-muted)' }}>—</td>
                {matrix.hypotheses.map((hyp) => (
                  <td key={hyp.id} style={{ textAlign: 'center' }}>
                    <div style={{
                      fontSize: 14,
                      fontFamily: 'var(--font-mono)',
                      color: hyp.id === matrix.leadingHypothesisId ? 'var(--col-accent)' : 'var(--col-text-secondary)',
                    }}>
                      {hyp.totalInconsistencyScore.toFixed(2)}
                    </div>
                    <div style={{ fontSize: 9, color: hyp.id === matrix.leadingHypothesisId ? 'var(--col-accent)' : 'var(--col-text-muted)' }}>
                      {hyp.id === matrix.leadingHypothesisId ? '★ LEADING' : `Rank #${hyp.rank}`}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: RED TEAM PROTOCOL */}
      {activeTab === 'red-team' && (
        <div className="myc-card" style={{ padding: 20 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <ShieldAlert size={16} color="var(--col-high)" />
              Meridian Red Team Protocol & Falsification Challenges
            </div>
            <span className="myc-badge myc-badge-high">Anti-Confirmation Bias Safeguard</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 16 }}>
            {matrix.alternativeExplanations.map((alt) => (
              <div key={alt.id} className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span className="myc-badge myc-badge-neutral">{alt.generatedBy}</span>
                  <span style={{ fontSize: 11, color: 'var(--col-high)', fontWeight: 600 }}>
                    Plausibility: {Math.round(alt.plausibilityScore * 100)}%
                  </span>
                </div>

                <h4 style={{ fontSize: 13, fontWeight: 700, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
                  {alt.title}
                </h4>

                <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: '0 0 10px 0' }}>
                  {alt.description}
                </p>

                <div style={{ fontSize: 10, color: 'var(--col-text-muted)', marginBottom: 4, fontWeight: 600 }}>
                  REQUIRED FALSIFYING EVIDENCE:
                </div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {alt.requiredFalsifyingEvidence.map((ev, idx) => (
                    <li key={idx}>{ev}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
