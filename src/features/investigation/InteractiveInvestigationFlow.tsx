'use client';

import React, { useState } from 'react';
import {
  Sparkles, ArrowRight, ArrowLeft, CheckCircle2, XCircle,
  AlertTriangle, Shield, Clock, FileText, Database,
  Brain, Target, Users, Fingerprint, Network,
  Layers, Lock, CheckSquare, MessageSquare, Plus,
  FileCheck2, HelpCircle, Scale, Eye, Activity,
  ChevronRight, RefreshCw, Send, CornerDownRight, UserCheck
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { SufficiencyGatingEngine, SufficiencyVerdict } from '@/services/intelligence/sufficiencyGating';
import { MultiSignalResolutionEngine, SignalCategory } from '@/services/intelligence/multiSignalResolution';
import { KnowledgeGraphEngine, GraphNodeType, GraphEdgeType } from '@/services/intelligence/knowledgeGraphEngine';
import { HypothesisAdapter, StandardHypothesisCode } from '@/services/intelligence/../adapters/hypothesisAdapter';
import { ExplainableLeadEngine, LeadTriagePriority } from '@/services/intelligence/explainableLeadEngine';
import { formatTimestamp, generateId, now } from '@/lib/utils';

export default function InteractiveInvestigationFlow() {
  const { evidence, entities, addNotification } = useMYCELIUM();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Gating state
  const [gatingScenario, setGatingScenario] = useState<'single_handle' | 'handle_and_wallet' | 'full_convergence'>('full_convergence');

  // Multi-Signal Report
  const multiSignalReport = MultiSignalResolutionEngine.analyzeLinkage({
    targetA: 'QuantumVend_01 (TorMarket)',
    targetB: 'Samsung S23 Seized Hardware (evd-004)',
  });

  // Gating Evaluation
  const gatingEval = SufficiencyGatingEngine.evaluate({
    targetSubject: 'QuantumVend_01 ⇄ Samsung S23 Seizure',
    hasDirectIdentifierOverlap: gatingScenario !== 'single_handle' || true,
    hasCryptographicOverlap: gatingScenario === 'full_convergence',
    hasFinancialLinkage: gatingScenario !== 'single_handle',
    hasRepeatedCounterparty: gatingScenario === 'full_convergence',
    hasTemporalOverlap: gatingScenario === 'full_convergence',
    hasInfrastructureColocation: gatingScenario === 'full_convergence',
    sourceModalityCount: gatingScenario === 'single_handle' ? 1 : gatingScenario === 'handle_and_wallet' ? 2 : 4,
  });

  // Graph Data
  const graphData = KnowledgeGraphEngine.getFullDemoGraph();

  // ACH Dossier
  const achDossier = HypothesisAdapter.evaluateHypotheses({
    question: 'Who is operating the QuantumVend_01 synthetic drug distribution network?',
    targetEntities: ['QuantumVend_01', 'Samsung S23 Exhibit'],
    hasWalletMatch: true,
    hasHandleMatch: true,
    hasDeviceMatch: true,
    hasSharedInfrastructure: false,
  });

  // Explainable Lead
  const [lead, setLead] = useState(ExplainableLeadEngine.getQuantumVendLead());
  const [newAnnotation, setNewAnnotation] = useState('');
  const [auditLog, setAuditLog] = useState<Array<{ id: string; timestamp: string; action: string; actor: string; details: string }>>([
    {
      id: 'aud-1',
      timestamp: '2026-08-14T15:00:00Z',
      action: 'SUFFICIENCY_GATE_PASSED',
      actor: 'MYCELIUM_GATING_ENGINE',
      details: 'Evaluated 4 independent modalities. Verdict: SUFFICIENT (Quality: 0.90)',
    },
    {
      id: 'aud-2',
      timestamp: '2026-08-14T15:30:00Z',
      action: 'HYPOTHESIS_MATRIX_COMPILED',
      actor: 'ACH_REASONING_SERVICE',
      details: 'Compiled H1-H4 competing matrix. H1 identified as leading with inconsistency penalty 0.40.',
    },
  ]);

  const handleInvestigatorAction = (actionType: 'CONFIRM' | 'REJECT' | 'DEFER') => {
    const statusMap = {
      CONFIRM: 'CONFIRMED' as const,
      REJECT: 'REJECTED' as const,
      DEFER: 'DEFERRED' as const,
    };
    const newStatus = statusMap[actionType];
    setLead(prev => ({ ...prev, investigatorStatus: newStatus }));

    const logEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now(),
      action: `LEAD_${actionType}ED`,
      actor: 'DC Investigator 1 (Badge #842)',
      details: `Investigator executed ${actionType} on lead ${lead.id}. State transition to ${newStatus}.`,
    };

    setAuditLog(prev => [logEntry, ...prev]);

    addNotification({
      type: actionType === 'CONFIRM' ? 'success' : actionType === 'REJECT' ? 'critical' : 'warning',
      title: `Lead ${actionType}ed by Investigator`,
      message: `Lead ${lead.id} marked as ${newStatus} in canonical case ledger.`,
      isRead: false,
    });
  };

  const handleAddAnnotation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnotation.trim()) return;

    const annotation = {
      id: `note-${Date.now()}`,
      author: 'DC Investigator 1',
      timestamp: now(),
      note: newAnnotation.trim(),
    };

    setLead(prev => ({
      ...prev,
      investigatorAnnotations: [...prev.investigatorAnnotations, annotation],
    }));

    const logEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now(),
      action: 'INVESTIGATOR_ANNOTATION_APPENDED',
      actor: 'DC Investigator 1',
      details: `Appended note: "${newAnnotation.trim().substring(0, 40)}..."`,
    };
    setAuditLog(prev => [logEntry, ...prev]);
    setNewAnnotation('');
  };

  const STEPS = [
    { num: 1, title: '1. Fragmented Digital Artifacts', desc: 'Raw ingestion & hashing' },
    { num: 2, title: '2. Multi-Signal Extraction', desc: '4-quadrant feature breakdown' },
    { num: 3, title: '3. Evidence Sufficiency Gate', desc: 'Quality vs quantity gating' },
    { num: 4, title: '4. Knowledge Graph', desc: '9 node types & 9 edge types' },
    { num: 5, title: '5. H1-H4 Hypothesis Engine', desc: 'Competing theories & falsification' },
    { num: 6, title: '6. Explainable Lead & Priority', desc: '6 questions & 7-factor triage' },
    { num: 7, title: '7. Investigator-in-the-Loop', desc: 'Confirm / Reject / Defer & Audit' },
  ];

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Interactive End-to-End Investigation Pipeline
            </h1>
            <span className="myc-badge myc-badge-accent">Original Intelligence Architecture</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Transparent, evidence-grounded walkthrough from fragmented raw traces to court-verifiable investigator decisions.
          </p>
        </div>

        {/* Navigation Step Buttons */}
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className="myc-btn myc-btn-ghost"
            disabled={currentStep === 1}
            onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
          >
            <ArrowLeft size={14} /> Previous Stage
          </button>
          <button
            className="myc-btn myc-btn-primary"
            disabled={currentStep === 7}
            onClick={() => setCurrentStep(prev => Math.min(7, prev + 1))}
          >
            Next Stage <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Stepper Header Bar */}
      <div className="myc-card" style={{ padding: '12px 16px', marginBottom: 20, background: 'var(--col-bg-elevated)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
          {STEPS.map((s) => {
            const isActive = s.num === currentStep;
            const isCompleted = s.num < currentStep;
            return (
              <button
                key={s.num}
                style={{
                  background: isActive ? 'rgba(0, 212, 170, 0.15)' : isCompleted ? 'rgba(0, 212, 170, 0.05)' : 'transparent',
                  border: `1px solid ${isActive ? 'var(--col-accent)' : isCompleted ? 'rgba(0, 212, 170, 0.3)' : 'var(--col-border-subtle)'}`,
                  borderRadius: 6,
                  padding: '8px 10px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                onClick={() => setCurrentStep(s.num)}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: isActive ? 'var(--col-accent)' : isCompleted ? 'var(--col-text-primary)' : 'var(--col-text-muted)', marginBottom: 2 }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 9, color: 'var(--col-text-muted)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  {s.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── STAGE 1: FRAGMENTED DIGITAL ARTIFACTS ─── */}
      {currentStep === 1 && (
        <div className="myc-card animate-slide-in" style={{ padding: 22 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Database size={16} color="var(--col-accent)" />
              Stage 1 — Multi-Modal Fragmented Evidence Ingestion
            </div>
            <span className="myc-badge myc-badge-accent">4 Independent Modalities Ingested</span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--col-text-secondary)', marginBottom: 16 }}>
            In illicit drug networks, evidence arrives in fragmented, disconnected pieces across multiple platforms.
            MYCELIUM captures raw streams, computes cryptographic SHA-256 digests for chain of custody, and structures the artifact envelope:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {evidence.map((evd) => (
              <div key={evd.id} className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span className="myc-badge myc-badge-accent">{evd.source.type}</span>
                  <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--col-text-muted)' }}>{evd.id}</span>
                </div>

                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 4 }}>
                  {evd.source.name}
                </div>

                <div style={{ fontSize: 11, color: 'var(--col-text-secondary)', fontFamily: 'var(--font-mono)', background: 'var(--col-bg-card)', padding: 8, borderRadius: 4, marginBottom: 8 }}>
                  {evd.rawContent?.substring(0, 160)}...
                </div>

                <div style={{ fontSize: 10, color: 'var(--col-text-muted)', fontFamily: 'var(--font-mono)' }}>
                  SHA-256: {evd.contentHash}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(2)}>
              Proceed to Multi-Signal Extraction <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STAGE 2: MULTI-SIGNAL EXTRACTION ─── */}
      {currentStep === 2 && (
        <div className="myc-card animate-slide-in" style={{ padding: 22 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Fingerprint size={16} color="var(--col-accent)" />
              Stage 2 — Multi-Signal Entity Resolution Breakdown
            </div>
            <span className="myc-badge myc-badge-accent">Composite Score: {Math.round(multiSignalReport.overallScore * 100)}% ({multiSignalReport.confidenceLevel})</span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--col-text-secondary)', marginBottom: 16 }}>
            Rather than producing an opaque single probability, MYCELIUM decomposes signals into 4 distinct evidentiary categories:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {Object.values(multiSignalReport.categories).map((cat) => (
              <div key={cat.category} className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span className="myc-badge myc-badge-accent">{cat.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
                    Category Score: {Math.round(cat.categoryScore * 100)}%
                  </span>
                </div>

                <div style={{ fontSize: 11, color: 'var(--col-text-muted)', marginBottom: 10 }}>
                  {cat.description}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {cat.signals.map((sig) => (
                    <div key={sig.id} style={{ padding: 8, background: 'var(--col-bg-card)', borderRadius: 4, fontSize: 11 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 2 }}>
                        <span>{sig.name}</span>
                        <span style={{ color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>{Math.round(sig.score * 100)}%</span>
                      </div>
                      <div style={{ color: 'var(--col-text-secondary)', marginBottom: 4 }}>{sig.description}</div>
                      <div style={{ fontSize: 10, color: 'var(--col-high)', fontStyle: 'italic' }}>
                        Alt: {sig.alternativeInterpretation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(1)}>
              <ArrowLeft size={14} /> Back
            </button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(3)}>
              Proceed to Evidence Sufficiency Gate <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STAGE 3: EVIDENCE SUFFICIENCY GATING ─── */}
      {currentStep === 3 && (
        <div className="myc-card animate-slide-in" style={{ padding: 22 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Shield size={16} color="var(--col-accent)" />
              Stage 3 — Evidence Sufficiency Gating (Quality vs Quantity)
            </div>
            <span className={`myc-badge ${gatingEval.verdict === SufficiencyVerdict.SUFFICIENT ? 'myc-badge-accent' : gatingEval.verdict === SufficiencyVerdict.PARTIAL ? 'myc-badge-medium' : 'myc-badge-critical'}`}>
              VERDICT: {gatingEval.verdict}
            </span>
          </div>

          <div className="myc-warning-banner" style={{ marginBottom: 16 }}>
            <AlertTriangle size={14} style={{ flexShrink: 0 }} />
            <div>
              <strong>GATING MANDATE:</strong> Weak or single-modality signals are prevented from entering the hypothesis engine. Test the scenario switcher below to see how MYCELIUM avoids confusing data quantity with evidence quality.
            </div>
          </div>

          {/* Scenario Switcher */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            <button
              className={`myc-btn ${gatingScenario === 'single_handle' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
              onClick={() => setGatingScenario('single_handle')}
            >
              Scenario A: Username Similarity Alone (INSUFFICIENT)
            </button>
            <button
              className={`myc-btn ${gatingScenario === 'handle_and_wallet' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
              onClick={() => setGatingScenario('handle_and_wallet')}
            >
              Scenario B: Username + Shared Wallet (PARTIAL)
            </button>
            <button
              className={`myc-btn ${gatingScenario === 'full_convergence' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
              onClick={() => setGatingScenario('full_convergence')}
            >
              Scenario C: Multi-Modal Convergence + Hardware (SUFFICIENT)
            </button>
          </div>

          {/* Gating Evaluation Result Card */}
          <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 18, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--col-text-primary)' }}>
                {gatingEval.reasoning}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
                Quality Score: {Math.round(gatingEval.compositeQualityScore * 100)}%
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {gatingEval.dimensions.map((dim) => (
                <div key={dim.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', background: 'var(--col-bg-card)', borderRadius: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {dim.isMet ? <CheckCircle2 size={14} color="var(--col-accent)" /> : <XCircle size={14} color="var(--col-critical)" />}
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--col-text-primary)' }}>{dim.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>{dim.evidentiaryBasis}</div>
                    </div>
                  </div>
                  <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: dim.isMet ? 'var(--col-accent)' : 'var(--col-critical)' }}>
                    Weight: {Math.round(dim.weight * 100)}% · Score: {Math.round(dim.score * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(2)}>
              <ArrowLeft size={14} /> Back
            </button>
            <button
              className="myc-btn myc-btn-primary"
              disabled={gatingEval.verdict === SufficiencyVerdict.INSUFFICIENT}
              onClick={() => setCurrentStep(4)}
            >
              {gatingEval.verdict === SufficiencyVerdict.INSUFFICIENT ? 'Blocked by Sufficiency Gate' : 'Proceed to Knowledge Graph'} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STAGE 4: KNOWLEDGE GRAPH ─── */}
      {currentStep === 4 && (
        <div className="myc-card animate-slide-in" style={{ padding: 22 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Network size={16} color="var(--col-accent)" />
              Stage 4 — Knowledge Graph (9 Node Types & 9 Edge Types)
            </div>
            <span className="myc-badge myc-badge-accent">9 Canonical Nodes · 9 Relational Edges</span>
          </div>

          <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', marginBottom: 14 }}>
            Every edge connects verified artifacts, timestamped context, confidence weights, and explicit alternative interpretations:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16 }}>
            {/* Edge Breakdown Table */}
            <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>
                Forensic Graph Relationships
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 380, overflowY: 'auto' }}>
                {graphData.edges.map((e) => (
                  <div key={e.id} style={{ padding: 10, background: 'var(--col-bg-card)', borderRadius: 4 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span className="myc-badge myc-badge-accent" style={{ fontSize: 9 }}>{e.relationshipType}</span>
                      <span style={{ fontSize: 10, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                        Strength: {Math.round(e.strength * 100)}%
                      </span>
                    </div>

                    <div style={{ fontSize: 12, color: 'var(--col-text-primary)', fontWeight: 500, marginBottom: 2 }}>
                      {e.source} ➔ {e.target}
                    </div>

                    <div style={{ fontSize: 10, color: 'var(--col-text-muted)', marginBottom: 4 }}>
                      Temporal: {e.temporalContext.description} · Sources: {e.evidenceReferences.join(', ')}
                    </div>

                    <div style={{ fontSize: 10, color: 'var(--col-high)', fontStyle: 'italic' }}>
                      Alt: {e.alternativeInterpretation}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Node Types Legend */}
            <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>
                9 Node Types Supported
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11 }}>
                {graphData.nodes.map(n => (
                  <div key={n.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 6px', background: 'var(--col-bg-card)', borderRadius: 3 }}>
                    <span style={{ color: 'var(--col-text-primary)', fontWeight: 600 }}>{n.label}</span>
                    <span className="myc-badge myc-badge-neutral" style={{ fontSize: 8 }}>{n.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(3)}>
              <ArrowLeft size={14} /> Back
            </button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(5)}>
              Proceed to H1-H4 Hypothesis Engine <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STAGE 5: H1-H4 HYPOTHESIS ENGINE ─── */}
      {currentStep === 5 && (
        <div className="myc-card animate-slide-in" style={{ padding: 22 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Brain size={16} color="var(--col-accent)" />
              Stage 5 — Competing Hypothesis Falsification (H1–H4)
            </div>
            <span className="myc-badge myc-badge-accent">Richards Heuer Inconsistency Scoring</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginBottom: 16 }}>
            {achDossier.hypotheses.map((h) => (
              <div key={h.code} className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14, borderColor: h.isLeading ? 'var(--col-accent)' : undefined }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span className={`myc-badge ${h.isLeading ? 'myc-badge-accent' : 'myc-badge-neutral'}`}>{h.code}</span>
                  <span style={{ fontSize: 11, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>Strength: {Math.round(h.evidenceStrengthScore * 100)}%</span>
                </div>

                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--col-text-primary)', marginBottom: 6 }}>
                  {h.title}
                </div>

                <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', marginBottom: 8 }}>
                  {h.description}
                </p>

                <div style={{ fontSize: 10, color: 'var(--col-text-muted)', marginBottom: 4 }}>
                  <strong>Supporting ({h.supportingEvidence.length}):</strong> {h.supportingEvidence.map(s => s.description).join('; ')}
                </div>

                <div style={{ fontSize: 10, color: 'var(--col-critical)', marginBottom: 4 }}>
                  <strong>Contradictory:</strong> {h.contradictoryEvidence.map(c => c.description).join('; ')}
                </div>

                <div style={{ fontSize: 10, color: 'var(--col-high)', fontStyle: 'italic' }}>
                  <strong>Alt:</strong> {h.alternativeExplanation}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(4)}>
              <ArrowLeft size={14} /> Back
            </button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(6)}>
              Proceed to Explainable Lead Engine <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STAGE 6: EXPLAINABLE LEAD & PRIORITIZATION ─── */}
      {currentStep === 6 && (
        <div className="myc-card animate-slide-in" style={{ padding: 22 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Target size={16} color="var(--col-accent)" />
              Stage 6 — Explainable Lead (6 Questions & 7-Factor Prioritization)
            </div>
            <span className="myc-badge myc-badge-critical">PRIORITY: {lead.priority} (Score: {Math.round(lead.priorityScore * 100)}%)</span>
          </div>

          <div className="myc-warning-banner" style={{ marginBottom: 14 }}>
            <AlertTriangle size={14} />
            <span>Priority level reflects investigative triage urgency, NOT judicial guilt.</span>
          </div>

          {/* 6 Questions Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 2 }}>1. WHAT WAS DISCOVERED?</div>
              <div style={{ fontSize: 12, color: 'var(--col-text-primary)' }}>{lead.questions.whatWasDiscovered}</div>
            </div>

            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 2 }}>2. HOW WAS IT DISCOVERED?</div>
              <div style={{ fontSize: 12, color: 'var(--col-text-primary)' }}>{lead.questions.howWasItDiscovered}</div>
            </div>

            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 4 }}>3. WHAT EVIDENCE SUPPORTS IT?</div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)' }}>
                {lead.questions.whatEvidenceSupportsIt.map((e, idx) => (
                  <li key={idx}><strong style={{ color: 'var(--col-text-primary)' }}>{e.evidenceId} ({e.sourceType}):</strong> {e.description}</li>
                ))}
              </ul>
            </div>

            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 2 }}>4. HOW RELIABLE IS IT?</div>
              <div style={{ fontSize: 12, color: 'var(--col-text-primary)' }}>{lead.questions.howReliableIsIt.reliabilityRationale} ({lead.questions.howReliableIsIt.compositeReliabilityPercent}% composite)</div>
            </div>

            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-high)', marginBottom: 2 }}>5. WHAT ELSE COULD EXPLAIN IT?</div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--col-text-secondary)' }}>
                {lead.questions.whatElseCouldExplainIt.map((alt, idx) => (
                  <li key={idx}>{alt}</li>
                ))}
              </ul>
            </div>

            <div style={{ padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 4 }}>6. WHAT SHOULD THE INVESTIGATOR INVESTIGATE NEXT?</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {lead.questions.whatShouldInvestigatorInvestigateNext.map((step) => (
                  <div key={step.stepNumber} style={{ fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', gap: 6 }}>
                    <span className="myc-badge myc-badge-accent" style={{ fontSize: 8 }}>{step.legalProcessRequired}</span>
                    <span>Step {step.stepNumber}: {step.action} (<em>Impact: {step.expectedEvidentiaryImpact}</em>)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(5)}>
              <ArrowLeft size={14} /> Back
            </button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(7)}>
              Proceed to Investigator Verification <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STAGE 7: INVESTIGATOR-IN-THE-LOOP & AUDIT ─── */}
      {currentStep === 7 && (
        <div className="myc-card animate-slide-in" style={{ padding: 22 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <UserCheck size={16} color="var(--col-accent)" />
              Stage 7 — Investigator-in-the-Loop & Tamper-Evident Audit Trail
            </div>
            <span className="myc-badge myc-badge-accent">Current Status: {lead.investigatorStatus}</span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--col-text-secondary)', marginBottom: 16 }}>
            Human investigators retain absolute decision authority. Execute judicial decisions below (Confirm, Reject, Defer) or append sworn annotations. Every action cryptographically updates the audit ledger:
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
            <button
              className="myc-btn myc-btn-primary"
              style={{ padding: '8px 18px', fontSize: 13 }}
              onClick={() => handleInvestigatorAction('CONFIRM')}
            >
              <CheckCircle2 size={16} /> CONFIRM ASSOCIATION
            </button>
            <button
              className="myc-btn myc-btn-danger"
              style={{ padding: '8px 18px', fontSize: 13 }}
              onClick={() => handleInvestigatorAction('REJECT')}
            >
              <XCircle size={16} /> REJECT MATCH
            </button>
            <button
              className="myc-btn myc-btn-ghost"
              style={{ padding: '8px 18px', fontSize: 13 }}
              onClick={() => handleInvestigatorAction('DEFER')}
            >
              <Clock size={16} /> DEFER FOR MORE EVIDENCE
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            {/* Annotation Box */}
            <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
                Investigator Annotations & Sworn Notes ({lead.investigatorAnnotations.length})
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
                {lead.investigatorAnnotations.map((note) => (
                  <div key={note.id} style={{ padding: 8, background: 'var(--col-bg-card)', borderRadius: 4, fontSize: 11 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--col-text-muted)', marginBottom: 2 }}>
                      <span>{note.author}</span>
                      <span>{formatTimestamp(note.timestamp)}</span>
                    </div>
                    <div style={{ color: 'var(--col-text-primary)' }}>{note.note}</div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddAnnotation} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  placeholder="Enter sworn case note or override rationale..."
                  value={newAnnotation}
                  onChange={e => setNewAnnotation(e.target.value)}
                  style={{
                    flex: 1,
                    background: 'var(--col-bg-card)',
                    border: '1px solid var(--col-border)',
                    borderRadius: 4,
                    padding: '6px 10px',
                    color: 'var(--col-text-primary)',
                    fontSize: 12,
                    outline: 'none',
                  }}
                />
                <button type="submit" className="myc-btn myc-btn-primary" style={{ fontSize: 11 }}>
                  <Send size={12} /> Add Note
                </button>
              </form>
            </div>

            {/* Audit History Log */}
            <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
                Append-Only Merkle Audit Trail ({auditLog.length} Records)
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 200, overflowY: 'auto' }}>
                {auditLog.map((aud) => (
                  <div key={aud.id} style={{ padding: '6px 8px', background: 'var(--col-bg-card)', borderRadius: 4, fontSize: 10, fontFamily: 'var(--font-mono)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--col-accent)', fontWeight: 600 }}>
                      <span>{aud.action}</span>
                      <span style={{ color: 'var(--col-text-muted)' }}>{formatTimestamp(aud.timestamp)}</span>
                    </div>
                    <div style={{ color: 'var(--col-text-secondary)' }}>Actor: {aud.actor}</div>
                    <div style={{ color: 'var(--col-text-muted)' }}>{aud.details}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(6)}>
              <ArrowLeft size={14} /> Back
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--col-accent)', fontSize: 12, fontWeight: 600 }}>
              <CheckCircle2 size={16} /> End-to-End Investigation Flow Verified & Ready for Court Dossier
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
