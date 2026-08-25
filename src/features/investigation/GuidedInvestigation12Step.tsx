'use client';

import React, { useState } from 'react';
import {
  Sparkles, ArrowRight, ArrowLeft, CheckCircle2, XCircle,
  AlertTriangle, Shield, Clock, FileText, Database,
  Brain, Target, Users, Fingerprint, Network,
  Layers, Lock, CheckSquare, MessageSquare, Plus,
  FileCheck2, HelpCircle, Scale, Eye, Activity,
  ChevronRight, RefreshCw, Send, CornerDownRight,
  FolderOpen, Hash, Globe, Bitcoin, Smartphone,
  Download, Award, UserCheck, ShieldAlert, Cpu
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import dynamic from 'next/dynamic';
import { SufficiencyGatingEngine, SufficiencyVerdict } from '@/services/intelligence/sufficiencyGating';
import { MultiSignalResolutionEngine, SignalCategory } from '@/services/intelligence/multiSignalResolution';
import { KnowledgeGraphEngine, GraphNodeType, GraphEdgeType } from '@/services/intelligence/knowledgeGraphEngine';
import { HypothesisAdapter, StandardHypothesisCode } from '@/services/adapters/hypothesisAdapter';
import { ExplainableLeadEngine, LeadTriagePriority } from '@/services/intelligence/explainableLeadEngine';
import { DossierGenerator, type FinalIntelligencePackage } from '@/services/intelligence/dossierGenerator';
import { formatTimestamp, now } from '@/lib/utils';

const EvidenceConstellation3D = dynamic(
  () => import('@/components/3d/EvidenceConstellation3D'),
  {
    ssr: false,
    loading: () => (
      <div style={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--col-bg-surface)', color: 'var(--col-text-muted)', fontSize: 11 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="animate-spin-slow" style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--col-accent)', borderTopColor: 'transparent' }} />
          Initializing Evidence Constellation...
        </div>
      </div>
    ),
  }
);

export default function GuidedInvestigation12Step() {
  const { evidence, activeCase, addNotification } = useMYCELIUM();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Gating scenario switcher
  const [gatingScenario, setGatingScenario] = useState<'single_handle' | 'handle_and_wallet' | 'full_convergence'>('full_convergence');

  // Multi-Signal Resolution
  const multiSignalReport = MultiSignalResolutionEngine.analyzeLinkage({
    targetA: 'QuantumVend_01 (TorMarket Vendor)',
    targetB: 'Samsung S23 Seized Hardware (evd-004)',
  });

  // Gating Evaluation
  const gatingEval = SufficiencyGatingEngine.evaluate({
    targetSubject: 'QuantumVend_01 ⇄ Samsung S23 Seizure',
    hasDirectIdentifierOverlap: gatingScenario !== 'single_handle',
    hasCryptographicOverlap: gatingScenario === 'full_convergence',
    hasFinancialLinkage: gatingScenario !== 'single_handle',
    hasRepeatedCounterparty: gatingScenario === 'full_convergence',
    hasTemporalOverlap: gatingScenario === 'full_convergence',
    hasInfrastructureColocation: gatingScenario === 'full_convergence',
    sourceModalityCount: gatingScenario === 'single_handle' ? 1 : gatingScenario === 'handle_and_wallet' ? 2 : 4,
  });

  // Graph Data
  const graphData = KnowledgeGraphEngine.getFullDemoGraph();

  // ACH Hypotheses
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
  const [investigatorStatus, setInvestigatorStatus] = useState<'CONFIRMED' | 'REJECTED' | 'DEFERRED' | 'UNDER_INVESTIGATION'>('UNDER_INVESTIGATION');
  const [newAnnotation, setNewAnnotation] = useState('');
  const [investigatorNotes, setInvestigatorNotes] = useState<Array<{ id: string; author: string; timestamp: string; text: string }>>([
    {
      id: 'note-1',
      author: 'DC Investigator 1 (Badge #842)',
      timestamp: '2026-08-14T16:00:00Z',
      text: 'Verified cryptographic SHA-256 digest against seized hardware storage exhibit.',
    },
  ]);

  const [auditLog, setAuditLog] = useState<Array<{ id: string; timestamp: string; action: string; actor: string; details: string }>>([
    {
      id: 'aud-1',
      timestamp: '2026-08-10T08:00:00Z',
      action: 'CASE_INITIALIZED',
      actor: 'DC Investigator 1',
      details: 'Opened Operation Synthetic Cobweb (CH-DRG-2026-00841).',
    },
    {
      id: 'aud-2',
      timestamp: '2026-08-14T15:00:00Z',
      action: 'SUFFICIENCY_GATE_PASSED',
      actor: 'MYCELIUM_GATING_ENGINE',
      details: 'Evaluated 4 independent modalities. Verdict: SUFFICIENT (Quality: 0.90)',
    },
    {
      id: 'aud-3',
      timestamp: '2026-08-14T15:30:00Z',
      action: 'HYPOTHESIS_MATRIX_COMPILED',
      actor: 'ACH_REASONING_SERVICE',
      details: 'Compiled H1-H4 competing matrix. H1 identified as leading with inconsistency penalty 0.40.',
    },
  ]);

  // Handle investigator action
  const handleInvestigatorDecision = (decision: 'CONFIRMED' | 'REJECTED' | 'DEFERRED') => {
    setInvestigatorStatus(decision);
    setLead(prev => ({ ...prev, investigatorStatus: decision }));

    const logEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now(),
      action: `INVESTIGATOR_DECISION_${decision}`,
      actor: 'DC Investigator 1 (Badge #842)',
      details: `Sworn investigator decision executed: ${decision} on QuantumVend_01 cluster.`,
    };

    setAuditLog(prev => [logEntry, ...prev]);

    addNotification({
      type: decision === 'CONFIRMED' ? 'success' : decision === 'REJECTED' ? 'critical' : 'warning',
      title: `Investigator Decision: ${decision}`,
      message: `Lead ${lead.id} officially marked as ${decision} in case ledger.`,
      isRead: false,
    });
  };

  const handleAddSwornNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnotation.trim()) return;

    const noteObj = {
      id: `note-${Date.now()}`,
      author: 'DC Investigator 1 (Badge #842)',
      timestamp: now(),
      text: newAnnotation.trim(),
    };

    setInvestigatorNotes(prev => [...prev, noteObj]);

    const logEntry = {
      id: `aud-${Date.now()}`,
      timestamp: now(),
      action: 'SWORN_ANNOTATION_APPENDED',
      actor: 'DC Investigator 1',
      details: `Appended note: "${newAnnotation.trim().substring(0, 45)}..."`,
    };
    setAuditLog(prev => [logEntry, ...prev]);
    setNewAnnotation('');
  };

  // Compile Final Package
  const finalPackage: FinalIntelligencePackage = DossierGenerator.generatePackage({
    investigatorStatus,
    investigatorNotes,
    auditTrail: auditLog,
  });

  const STEPS = [
    { num: 1, label: 'Case Opened', phase: 'DISCOVER' },
    { num: 2, label: 'Raw Evidence', phase: 'DISCOVER' },
    { num: 3, label: 'Normalization', phase: 'CORRELATE' },
    { num: 4, label: 'Sufficiency Gate', phase: 'CORRELATE' },
    { num: 5, label: 'Entity Resolution', phase: 'CORRELATE' },
    { num: 6, label: 'Knowledge Graph', phase: 'CORRELATE' },
    { num: 7, label: 'Temporal Intelligence', phase: 'REASON' },
    { num: 8, label: 'Hypothesis Engine', phase: 'REASON' },
    { num: 9, label: 'Lead Prioritization', phase: 'EXPLAIN' },
    { num: 10, label: 'Explainability', phase: 'EXPLAIN' },
    { num: 11, label: 'Investigator Review', phase: 'VERIFY' },
    { num: 12, label: 'Intelligence Package', phase: 'PRESERVE' },
  ];

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* ─── HEADER & WORKFLOW SIGNATURE BREADCRUMB ─── */}
      <div className="myc-panel" style={{ padding: '12px 16px', background: 'var(--col-bg-surface)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="myc-badge myc-badge-accent">GUIDED INVESTIGATION MODE</span>
              <h1 style={{ fontSize: 15, fontWeight: 800, color: 'var(--col-text-primary)', margin: 0 }}>
                12-Step End-to-End Investigation Lifecycle
              </h1>
            </div>
            <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: '2px 0 0 0' }}>
              Primary Demo Case: <strong>Operation Synthetic Cobweb (CH-DRG-2026-00841)</strong> · Synthetic Drug Intelligence Flow
            </p>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className="myc-btn myc-btn-ghost"
              disabled={currentStep === 1}
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
            >
              <ArrowLeft size={13} /> Prev Step
            </button>
            <button
              className="myc-btn myc-btn-primary"
              disabled={currentStep === 12}
              onClick={() => setCurrentStep(prev => Math.min(12, prev + 1))}
            >
              Next Step ({currentStep}/12) <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* 6-Phase Signature Lifecycle Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, fontFamily: 'var(--font-mono)', padding: '6px 10px', background: 'var(--col-bg-elevated)', borderRadius: 3 }}>
          <span style={{ color: currentStep <= 2 ? 'var(--col-accent)' : 'var(--col-text-muted)', fontWeight: currentStep <= 2 ? 700 : 400 }}>
            1. DISCOVER
          </span>
          <span style={{ color: 'var(--col-text-dim)' }}>➔</span>
          <span style={{ color: currentStep >= 3 && currentStep <= 6 ? 'var(--col-accent)' : 'var(--col-text-muted)', fontWeight: currentStep >= 3 && currentStep <= 6 ? 700 : 400 }}>
            2. CORRELATE
          </span>
          <span style={{ color: 'var(--col-text-dim)' }}>➔</span>
          <span style={{ color: currentStep >= 7 && currentStep <= 8 ? 'var(--col-accent)' : 'var(--col-text-muted)', fontWeight: currentStep >= 7 && currentStep <= 8 ? 700 : 400 }}>
            3. REASON UNDER UNCERTAINTY
          </span>
          <span style={{ color: 'var(--col-text-dim)' }}>➔</span>
          <span style={{ color: currentStep >= 9 && currentStep <= 10 ? 'var(--col-accent)' : 'var(--col-text-muted)', fontWeight: currentStep >= 9 && currentStep <= 10 ? 700 : 400 }}>
            4. EXPLAIN
          </span>
          <span style={{ color: 'var(--col-text-dim)' }}>➔</span>
          <span style={{ color: currentStep === 11 ? 'var(--col-accent)' : 'var(--col-text-muted)', fontWeight: currentStep === 11 ? 700 : 400 }}>
            5. VERIFY
          </span>
          <span style={{ color: 'var(--col-text-dim)' }}>➔</span>
          <span style={{ color: currentStep === 12 ? 'var(--col-accent)' : 'var(--col-text-muted)', fontWeight: currentStep === 12 ? 700 : 400 }}>
            6. PRESERVE
          </span>
        </div>

        {/* Stepper Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 4, marginTop: 8 }}>
          {STEPS.map((s) => {
            const isActive = s.num === currentStep;
            const isDone = s.num < currentStep;
            return (
              <button
                key={s.num}
                style={{
                  background: isActive ? 'var(--col-accent)' : isDone ? 'rgba(0, 192, 139, 0.12)' : 'var(--col-bg-elevated)',
                  color: isActive ? '#070c14' : isDone ? 'var(--col-accent)' : 'var(--col-text-muted)',
                  border: `1px solid ${isActive ? 'var(--col-accent)' : isDone ? 'rgba(0, 192, 139, 0.3)' : 'var(--col-border-subtle)'}`,
                  borderRadius: 2,
                  padding: '4px 2px',
                  fontSize: 9,
                  fontWeight: 700,
                  cursor: 'pointer',
                  textAlign: 'center',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                }}
                onClick={() => setCurrentStep(s.num)}
                title={`Step ${s.num}: ${s.label}`}
              >
                {s.num}. {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── STEP 1: INVESTIGATOR OPENS A CASE ─── */}
      {currentStep === 1 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <FolderOpen size={15} color="var(--col-accent)" />
              Step 1 — Official Case Inception & Sworn Assignment
            </div>
            <span className="myc-badge myc-badge-accent">CASE INITIALIZED</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
                {activeCase.title}
              </h2>
              <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', lineHeight: 1.6, margin: '0 0 16px 0' }}>
                {activeCase.summary}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, padding: 12, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
                <div>
                  <div style={{ fontSize: 9, color: 'var(--col-text-dim)', textTransform: 'uppercase' }}>Case File Number</div>
                  <div style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--col-accent)' }}>{activeCase.caseNumber}</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: 'var(--col-text-dim)', textTransform: 'uppercase' }}>Classification Tier</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--col-warning)' }}>{activeCase.classification}</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: 'var(--col-text-dim)', textTransform: 'uppercase' }}>Inception Date</div>
                  <div style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--col-text-primary)' }}>{formatTimestamp(activeCase.openedAt)}</div>
                </div>
              </div>
            </div>

            <div style={{ padding: 14, background: 'var(--col-bg-elevated)', borderRadius: 4, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase' }}>
                Sworn Taskforce Officers
              </div>
              <div style={{ padding: 8, background: 'var(--col-bg-card)', borderRadius: 3 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-primary)' }}>DC Investigator 1 (Lead Officer)</div>
                <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>Special Operations / Cyber-Narcotics (Badge #842)</div>
              </div>
              <div style={{ padding: 8, background: 'var(--col-bg-card)', borderRadius: 3 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-primary)' }}>Financial Analyst 2</div>
                <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>FIU Liaison & Blockchain Forensics (Badge #319)</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(2)}>
              Proceed to Step 2: Fragmented Evidence Ingestion <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STEP 2: FRAGMENTED EVIDENCE APPEARS ─── */}
      {currentStep === 2 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Database size={15} color="var(--col-accent)" />
              Step 2 — Multi-Source Fragmented Digital Artifact Ingestion
            </div>
            <span className="myc-badge myc-badge-accent">4 Independent Modalities Ingested</span>
          </div>

          <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', marginBottom: 14 }}>
            Digital drug evidence arrives in disparate, fragmented forms across marketplaces, channels, blockchains, and seized hardware:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {evidence.map((evd) => (
              <div key={evd.id} className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span className="myc-badge myc-badge-accent">{evd.source.type}</span>
                  <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--col-text-muted)' }}>{evd.id}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--col-text-primary)', marginBottom: 4 }}>
                  {evd.source.name}
                </div>
                <div style={{ fontSize: 11, color: 'var(--col-text-secondary)', fontFamily: 'var(--font-mono)', background: 'var(--col-bg-card)', padding: 8, borderRadius: 3, marginBottom: 6 }}>
                  {evd.rawContent?.substring(0, 140)}...
                </div>
                <div style={{ fontSize: 9, color: 'var(--col-text-muted)', fontFamily: 'var(--font-mono)' }}>
                  SHA-256: {evd.contentHash}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(1)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(3)}>Proceed to Step 3: Evidence Normalization <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 3: EVIDENCE IS NORMALIZED ─── */}
      {currentStep === 3 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Cpu size={15} color="var(--col-accent)" />
              Step 3 — Canonical Schema Normalization & Token Extraction
            </div>
            <span className="myc-badge myc-badge-accent">STIX 2.1 / Canonical Envelope</span>
          </div>

          <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', marginBottom: 14 }}>
            Unstructured streams are parsed into canonical records with regex entity extraction, UTC time windowing, and cryptographic digests:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 6 }}>
                Digital Identifiers Extracted
              </div>
              <ul style={{ margin: 0, paddingLeft: 14, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                <li>Username: <strong style={{ color: 'var(--col-text-primary)' }}>QuantumVend_01</strong></li>
                <li>Wickr Handle: <strong style={{ color: 'var(--col-text-primary)' }}>qv01secure</strong></li>
                <li>Telegram: <strong style={{ color: 'var(--col-text-primary)' }}>@qvend_order_01</strong></li>
              </ul>
            </div>

            <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 6 }}>
                Financial & Physical Indicators
              </div>
              <ul style={{ margin: 0, paddingLeft: 14, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                <li>BTC Wallet: <strong style={{ color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>1BvBMSEY...VN2</strong></li>
                <li>Transaction: <strong style={{ color: 'var(--col-text-primary)', fontFamily: 'var(--font-mono)' }}>tx-812445 (0.0082 BTC)</strong></li>
                <li>Hardware: <strong style={{ color: 'var(--col-text-primary)' }}>Samsung S23 IMEI</strong></li>
              </ul>
            </div>

            <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 6 }}>
                Substance Classification
              </div>
              <ul style={{ margin: 0, paddingLeft: 14, fontSize: 11, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                <li>Category: <strong style={{ color: 'var(--col-critical)' }}>Synthetic Opioid (Fentanyl)</strong></li>
                <li>Unit & Weight: <strong style={{ color: 'var(--col-text-primary)' }}>5 Grams Batch</strong></li>
                <li>Price Fiat: <strong style={{ color: 'var(--col-accent)' }}>~$512.40 USD</strong></li>
              </ul>
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(2)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(4)}>Proceed to Step 4: Evidence Sufficiency Gating <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 4: EVIDENCE SUFFICIENCY GATING ─── */}
      {currentStep === 4 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Shield size={15} color="var(--col-accent)" />
              Step 4 — Evidence Sufficiency Gating (Quality vs Quantity)
            </div>
            <span className={`myc-badge ${gatingEval.verdict === SufficiencyVerdict.SUFFICIENT ? 'myc-badge-accent' : gatingEval.verdict === SufficiencyVerdict.PARTIAL ? 'myc-badge-warning' : 'myc-badge-critical'}`}>
              VERDICT: {gatingEval.verdict}
            </span>
          </div>

          <div className="myc-warning-banner" style={{ marginBottom: 14 }}>
            <AlertTriangle size={14} style={{ flexShrink: 0 }} />
            <div>
              <strong>SUFFICIENCY RULE:</strong> Before weak signals enter the hypothesis engine, evaluate whether enough cross-modal corroboration exists. Single-modality repetition is strictly blocked.
            </div>
          </div>

          {/* Scenarios */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button className={`myc-btn ${gatingScenario === 'single_handle' ? 'myc-btn-primary' : 'myc-btn-ghost'}`} onClick={() => setGatingScenario('single_handle')}>
              Scenario A: Username Alone (INSUFFICIENT)
            </button>
            <button className={`myc-btn ${gatingScenario === 'handle_and_wallet' ? 'myc-btn-primary' : 'myc-btn-ghost'}`} onClick={() => setGatingScenario('handle_and_wallet')}>
              Scenario B: Username + Wallet (PARTIAL)
            </button>
            <button className={`myc-btn ${gatingScenario === 'full_convergence' ? 'myc-btn-primary' : 'myc-btn-ghost'}`} onClick={() => setGatingScenario('full_convergence')}>
              Scenario C: Multi-Modal Convergence (SUFFICIENT)
            </button>
          </div>

          <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--col-text-primary)', marginBottom: 8 }}>
              {gatingEval.reasoning}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {gatingEval.dimensions.map((dim) => (
                <div key={dim.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: 'var(--col-bg-card)', borderRadius: 3 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {dim.isMet ? <CheckCircle2 size={13} color="var(--col-accent)" /> : <XCircle size={13} color="var(--col-critical)" />}
                    <span style={{ fontSize: 11, color: 'var(--col-text-primary)' }}>{dim.name} ({dim.evidentiaryBasis})</span>
                  </div>
                  <span style={{ fontSize: 10, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>Score: {Math.round(dim.score * 100)}%</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(3)}><ArrowLeft size={13} /> Back</button>
            <button
              className="myc-btn myc-btn-primary"
              disabled={gatingEval.verdict === SufficiencyVerdict.INSUFFICIENT}
              onClick={() => setCurrentStep(5)}
            >
              {gatingEval.verdict === SufficiencyVerdict.INSUFFICIENT ? 'Blocked by Sufficiency Gate' : 'Proceed to Step 5: Entity Resolution'} <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}

      {/* ─── STEP 5: MULTI-SIGNAL ENTITY RESOLUTION ─── */}
      {currentStep === 5 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Fingerprint size={15} color="var(--col-accent)" />
              Step 5 — Multi-Signal Entity Resolution Breakdown
            </div>
            <span className="myc-badge myc-badge-accent">Composite Confidence: {Math.round(multiSignalReport.overallScore * 100)}%</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {Object.values(multiSignalReport.categories).map((cat) => (
              <div key={cat.category} className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span className="myc-badge myc-badge-accent">{cat.label}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>Score: {Math.round(cat.categoryScore * 100)}%</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {cat.signals.map(s => (
                    <div key={s.id} style={{ padding: 6, background: 'var(--col-bg-card)', borderRadius: 3, fontSize: 10 }}>
                      <div style={{ fontWeight: 600, color: 'var(--col-text-primary)' }}>{s.name} ({Math.round(s.score * 100)}%)</div>
                      <div style={{ color: 'var(--col-text-secondary)' }}>{s.description}</div>
                      <div style={{ color: 'var(--col-warning)', fontStyle: 'italic', marginTop: 2 }}>Alt: {s.alternativeInterpretation}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(4)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(6)}>Proceed to Step 6: Knowledge Graph <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 6: KNOWLEDGE GRAPH ─── */}
      {currentStep === 6 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Network size={15} color="var(--col-accent)" />
              Step 6 — Multi-Relational Knowledge Graph (9 Nodes · 9 Edges)
            </div>
            <span className="myc-badge myc-badge-accent">Forensic Topology</span>
          </div>

          <div style={{ height: 320, marginBottom: 14 }}>
            <EvidenceConstellation3D height={320} />
          </div>

          <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4, fontSize: 11 }}>
            <div style={{ fontWeight: 700, color: 'var(--col-text-primary)', marginBottom: 4 }}>
              Every Edge Carries: Supporting Evidence · Strength · Temporal Context · Mandatory Alternative Interpretation
            </div>
            <div style={{ color: 'var(--col-text-secondary)' }}>
              Example Edge: <code>node-person-1 ➔ node-listing-1 (POSSIBLE_ASSOCIATION)</code> · Alt: <em>"Suspect may be purchasing customer rather than commercial vendor operator."</em>
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(5)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(7)}>Proceed to Step 7: Temporal Intelligence <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 7: TEMPORAL INTELLIGENCE ─── */}
      {currentStep === 7 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Clock size={15} color="var(--col-accent)" />
              Step 7 — Temporal Intelligence & Pattern-of-Life Analysis
            </div>
            <span className="myc-badge myc-badge-accent">Night Shift Cadence Detected</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
            <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 10 }}>
              <div style={{ fontSize: 9, color: 'var(--col-text-dim)' }}>Observation Window</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--col-accent)' }}>4 Days</div>
            </div>
            <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 10 }}>
              <div style={{ fontSize: 9, color: 'var(--col-text-dim)' }}>Peak Operational Hours</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--col-warning)' }}>20:00 - 03:00 UTC</div>
            </div>
            <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 10 }}>
              <div style={{ fontSize: 9, color: 'var(--col-text-dim)' }}>Estimated Timezone</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--col-text-primary)' }}>UTC+1 (CET)</div>
            </div>
            <div className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 10 }}>
              <div style={{ fontSize: 9, color: 'var(--col-text-dim)' }}>Synchronized Burst</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--col-critical)' }}>72-Hour Cluster</div>
            </div>
          </div>

          <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: 0 }}>
            Temporal alignment across darknet listings, Telegram announcements, and Bitcoin escrow settlements indicates unified human operational control.
          </p>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(6)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(8)}>Proceed to Step 8: Hypothesis Engine <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 8: HYPOTHESIS ENGINE (H1-H4) ─── */}
      {currentStep === 8 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Brain size={15} color="var(--col-accent)" />
              Step 8 — Analysis of Competing Hypotheses (H1–H4 Falsification)
            </div>
            <span className="myc-badge myc-badge-accent">Richards Heuer Inconsistency Scoring</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 14 }}>
            {achDossier.hypotheses.map(h => (
              <div key={h.code} className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 12, borderColor: h.isLeading ? 'var(--col-accent)' : undefined }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                  <span className={`myc-badge ${h.isLeading ? 'myc-badge-accent' : 'myc-badge-neutral'}`}>{h.code}</span>
                  <span style={{ fontSize: 10, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>Inconsistency: {h.inconsistencyScore.toFixed(2)}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--col-text-primary)', marginBottom: 4 }}>{h.title}</div>
                <div style={{ fontSize: 10, color: 'var(--col-text-secondary)', marginBottom: 4 }}>{h.description}</div>
                <div style={{ fontSize: 9, color: 'var(--col-warning)', fontStyle: 'italic' }}>Alt: {h.alternativeExplanation}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(7)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(9)}>Proceed to Step 9: Lead Prioritization <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 9: LEAD ENGINE PRIORITIZATION ─── */}
      {currentStep === 9 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <Target size={15} color="var(--col-accent)" />
              Step 9 — 7-Factor Lead Prioritization (Urgency, Not Guilt)
            </div>
            <span className="myc-badge myc-badge-critical">HIGH PRIORITY (88/100)</span>
          </div>

          <div className="myc-warning-banner" style={{ marginBottom: 12 }}>
            <AlertTriangle size={14} />
            <span>Priority reflects actionable statutory subpoena pathways, NOT a legal finding of guilt.</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 14 }}>
            {lead.priorityFactors.slice(0, 4).map(f => (
              <div key={f.id} className="myc-panel" style={{ background: 'var(--col-bg-elevated)', padding: 8 }}>
                <div style={{ fontSize: 9, color: 'var(--col-text-dim)' }}>{f.name}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--col-accent)' }}>{Math.round(f.score * 100)}%</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(8)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(10)}>Proceed to Step 10: Explainability Panel <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 10: EXPLAINABILITY PANEL (6 QUESTIONS) ─── */}
      {currentStep === 10 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <FileText size={15} color="var(--col-accent)" />
              Step 10 — Explainability Panel (6-Question Transparency Standard)
            </div>
            <span className="myc-badge myc-badge-accent">Court-Admissible Transparency</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
            <div style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-accent)' }}>1. WHAT:</strong> {lead.questions.whatWasDiscovered}
            </div>
            <div style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-accent)' }}>2. HOW:</strong> {lead.questions.howWasItDiscovered}
            </div>
            <div style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-accent)' }}>3. SUPPORT:</strong> 4 multi-modal exhibits (TorMarket listing, Telegram channel, Bitcoin trace, Seized Samsung S23).
            </div>
            <div style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-accent)' }}>4. RELIABILITY:</strong> 88% composite reliability grounded in physical hardware possession.
            </div>
            <div style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-warning)' }}>5. ALTERNATIVE:</strong> Shared household occupancy or remote credential compromise.
            </div>
            <div style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 11 }}>
              <strong style={{ color: 'var(--col-accent)' }}>6. NEXT STEP:</strong> Issue statutory Production Order to Kraken Exchange for wallet cluster-001 KYC records.
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(9)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(11)}>Proceed to Step 11: Investigator-in-the-Loop <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 11: INVESTIGATOR-IN-THE-LOOP ─── */}
      {currentStep === 11 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 20 }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title">
              <UserCheck size={15} color="var(--col-accent)" />
              Step 11 — Investigator-in-the-Loop Decisions & Sworn Audit Trail
            </div>
            <span className="myc-badge myc-badge-accent">Current Status: {investigatorStatus}</span>
          </div>

          <p style={{ fontSize: 12, color: 'var(--col-text-secondary)', marginBottom: 12 }}>
            Human investigators possess sole authority. Execute a sworn decision below:
          </p>

          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <button className="myc-btn myc-btn-primary" onClick={() => handleInvestigatorDecision('CONFIRMED')}>
              <CheckCircle2 size={13} /> CONFIRM ASSOCIATION
            </button>
            <button className="myc-btn myc-btn-danger" onClick={() => handleInvestigatorDecision('REJECTED')}>
              <XCircle size={13} /> REJECT MATCH
            </button>
            <button className="myc-btn myc-btn-ghost" onClick={() => handleInvestigatorDecision('DEFERRED')}>
              <Clock size={13} /> DEFER FOR EVIDENCE
            </button>
          </div>

          <form onSubmit={handleAddSwornNote} style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
            <input
              type="text"
              placeholder="Add sworn investigator case note..."
              value={newAnnotation}
              onChange={e => setNewAnnotation(e.target.value)}
              style={{
                flex: 1,
                background: 'var(--col-bg-elevated)',
                border: '1px solid var(--col-border)',
                borderRadius: 3,
                padding: '6px 10px',
                color: 'var(--col-text-primary)',
                fontSize: 11,
                outline: 'none',
              }}
            />
            <button type="submit" className="myc-btn myc-btn-primary">
              <Send size={11} /> Post Note
            </button>
          </form>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(10)}><ArrowLeft size={13} /> Back</button>
            <button className="myc-btn myc-btn-primary" onClick={() => setCurrentStep(12)}>Generate Step 12: Court-Ready Intelligence Package <ArrowRight size={13} /></button>
          </div>
        </div>
      )}

      {/* ─── STEP 12: INVESTIGATOR-READY INTELLIGENCE PACKAGE ─── */}
      {currentStep === 12 && (
        <div className="myc-panel animate-fade-in" style={{ padding: 22, border: '1px solid var(--col-accent)' }}>
          <div className="myc-panel-header">
            <div className="myc-panel-title" style={{ color: 'var(--col-accent)' }}>
              <FileCheck2 size={16} color="var(--col-accent)" />
              Step 12 — Court-Ready Intelligence Package Dossier
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="myc-btn myc-btn-primary"
                onClick={() => {
                  const blob = new Blob([JSON.stringify(finalPackage, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${finalPackage.packageId}.json`;
                  a.click();
                }}
              >
                <Download size={13} /> Export JSON Dossier
              </button>
            </div>
          </div>

          <div style={{ padding: 12, background: 'var(--col-bg-surface)', border: '1px solid var(--col-border)', borderRadius: 4, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div>
                <span className="myc-badge myc-badge-accent">{finalPackage.packageId}</span>
                <span className="myc-badge myc-badge-warning" style={{ marginLeft: 6 }}>{finalPackage.classification}</span>
              </div>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--col-accent)' }}>
                Merkle Root: {finalPackage.merkleRootHash.substring(0, 24)}...
              </div>
            </div>

            <div style={{ fontSize: 12, color: 'var(--col-text-primary)', fontWeight: 700 }}>
              {finalPackage.operationName} — {finalPackage.caseNumber}
            </div>
            <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>
              Authored by: {finalPackage.leadInvestigator} ({finalPackage.badgeNumber}) · Agency: {finalPackage.agency}
            </div>
          </div>

          {/* Dossier Sections 1 to 7 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Section 1: Entity Profile */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                1. ENTITY PROFILE & MULTI-SIGNAL ATTRIBUTION
              </div>
              <div style={{ fontSize: 12, color: 'var(--col-text-primary)' }}>
                Target: <strong>{finalPackage.entityProfile.displayName}</strong> ({finalPackage.entityProfile.overallConfidencePercent}% Confidence · Status: <strong>{finalPackage.entityProfile.verificationStatus}</strong>)
              </div>
            </div>

            {/* Section 2: Evidence Graph */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                2. EVIDENCE GRAPH TOPOLOGY
              </div>
              <div style={{ fontSize: 11, color: 'var(--col-text-secondary)' }}>
                9 Node Types · 9 Relational Edges · Key Hub: <strong>{finalPackage.evidenceGraphSummary.keyInfluencerNode}</strong> · Leading Edge: <strong>{finalPackage.evidenceGraphSummary.leadingRelationship}</strong>
              </div>
            </div>

            {/* Section 3: Activity Timeline */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                3. ACTIVITY TIMELINE & PATTERN-OF-LIFE
              </div>
              <div style={{ fontSize: 11, color: 'var(--col-text-secondary)' }}>
                {finalPackage.activityTimelineSummary.observationSpanDays}-day window · Peak Operational Cadence: <strong>{finalPackage.activityTimelineSummary.peakCadenceUTC}</strong> · Timezone: <strong>{finalPackage.activityTimelineSummary.estimatedTimezone}</strong>
              </div>
            </div>

            {/* Section 4: Hypothesis Panel */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                4. HYPOTHESIS PANEL (H1–H4 COMPETING MATRIX)
              </div>
              <div style={{ fontSize: 11, color: 'var(--col-text-secondary)' }}>
                Leading: <strong>{finalPackage.hypothesisSummary.leadingHypothesisTitle}</strong> (Penalty: {finalPackage.hypothesisSummary.inconsistencyPenalty}) · Red Team Falsification: <em>"{finalPackage.hypothesisSummary.redTeamFalsificationTest}"</em>
              </div>
            </div>

            {/* Section 5: Prioritized Leads */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                5. PRIORITIZED LEADS (6-QUESTION EXPLAINABILITY)
              </div>
              <div style={{ fontSize: 11, color: 'var(--col-text-secondary)' }}>
                Priority: <strong>{finalPackage.prioritizedLeadsSummary.priorityLevel} ({finalPackage.prioritizedLeadsSummary.compositeScorePercent}%)</strong> · Action: <strong>{finalPackage.prioritizedLeadsSummary.immediateStatutoryNextStep}</strong>
              </div>
            </div>

            {/* Section 6: Evidence Trail */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                6. EVIDENCE TRAIL & CRYPTOGRAPHIC PROVENANCE
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 10, fontFamily: 'var(--font-mono)' }}>
                {finalPackage.evidenceTrail.map(e => (
                  <div key={e.id} style={{ color: 'var(--col-text-secondary)' }}>
                    ✓ {e.id} ({e.sourceType}): {e.sha256Digest.substring(0, 32)}...
                  </div>
                ))}
              </div>
            </div>

            {/* Section 7: Investigator Decision History */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', textTransform: 'uppercase', marginBottom: 4 }}>
                7. INVESTIGATOR DECISION HISTORY & AUDIT SEALS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 10 }}>
                {finalPackage.decisionHistory.map(d => (
                  <div key={d.id} style={{ color: 'var(--col-text-secondary)' }}>
                    [{formatTimestamp(d.timestamp)}] <strong>{d.actor}</strong>: {d.action} — <em>{d.rationale}</em>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="myc-btn myc-btn-ghost" onClick={() => setCurrentStep(11)}><ArrowLeft size={13} /> Back to Step 11</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--col-accent)', fontWeight: 700, fontSize: 12 }}>
              <CheckCircle2 size={16} /> Complete 12-Step Lifecycle Verified & Exportable
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
