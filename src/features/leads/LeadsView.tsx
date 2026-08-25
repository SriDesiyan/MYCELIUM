'use client';

import React, { useState } from 'react';
import {
  Target, ShieldCheck, AlertTriangle, CheckSquare,
  ArrowRight, FileText, CheckCircle2, XCircle, Clock, UserCheck,
  Zap, Scale, Award, ListFilter, HelpCircle, Send, Plus,
  Shield, Database, FileCheck2
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { ExplainableLeadEngine, LeadTriagePriority, type ExplainableLead } from '@/services/intelligence/explainableLeadEngine';
import { formatTimestamp, now } from '@/lib/utils';

export default function LeadsView() {
  const { addNotification } = useMYCELIUM();
  const [lead, setLead] = useState<ExplainableLead>(ExplainableLeadEngine.getQuantumVendLead());
  const [newAnnotation, setNewAnnotation] = useState('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'HIGH' | 'MODERATE' | 'LOW'>('ALL');

  const handleAction = (action: 'CONFIRM' | 'REJECT' | 'DEFER') => {
    const statusMap = {
      CONFIRM: 'CONFIRMED' as const,
      REJECT: 'REJECTED' as const,
      DEFER: 'DEFERRED' as const,
    };
    const newStatus = statusMap[action];
    setLead(prev => ({ ...prev, investigatorStatus: newStatus }));

    addNotification({
      type: action === 'CONFIRM' ? 'success' : action === 'REJECT' ? 'critical' : 'warning',
      title: `Lead ${action}ed`,
      message: `Lead ${lead.id} updated to ${newStatus}.`,
      isRead: false,
    });
  };

  const handleAddAnnotation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnotation.trim()) return;

    setLead(prev => ({
      ...prev,
      investigatorAnnotations: [
        ...prev.investigatorAnnotations,
        {
          id: `note-${Date.now()}`,
          author: 'DC Investigator 1',
          timestamp: now(),
          note: newAnnotation.trim(),
        },
      ],
    }));
    setNewAnnotation('');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Explainable Lead Prioritization & Triage
            </h1>
            <span className="myc-badge myc-badge-accent">6-Question Transparency Standard</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Evidence-grounded investigative leads ranked across 7 transparent mathematical factors.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="myc-btn myc-btn-ghost">
            <ListFilter size={14} /> Filter Severity
          </button>
          <button className="myc-btn myc-btn-primary">
            <FileCheck2 size={14} /> Export Warrant Package
          </button>
        </div>
      </div>

      {/* Legal Disclaimer */}
      <div className="myc-warning-banner" style={{ marginBottom: 16 }}>
        <AlertTriangle size={14} style={{ flexShrink: 0 }} />
        <div>
          <strong>INVESTIGATIVE TRIAGE DISCLAIMER:</strong> Lead priority level (HIGH, MODERATE, LOW) reflects investigative urgency and actionable subpoena opportunities, <strong>NOT a legal finding of guilt</strong>.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 20 }}>
        {/* Left: Lead Summary & Prioritization Factors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="myc-card" style={{ padding: 16, borderColor: 'var(--col-accent)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className={`myc-badge ${lead.priority === LeadTriagePriority.HIGH ? 'myc-badge-critical' : lead.priority === LeadTriagePriority.MODERATE ? 'myc-badge-high' : 'myc-badge-low'}`}>
                {lead.priority} PRIORITY
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
                Score: {Math.round(lead.priorityScore * 100)}/100
              </span>
            </div>

            <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--col-text-primary)', margin: '0 0 8px 0' }}>
              {lead.title}
            </h2>

            <div style={{ fontSize: 11, color: 'var(--col-text-secondary)', marginBottom: 12 }}>
              Status: <strong style={{ color: 'var(--col-accent)' }}>{lead.investigatorStatus}</strong>
            </div>

            {/* 7 Factor Breakdown */}
            <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
                7-Factor Prioritization Formula
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11 }}>
                {lead.priorityFactors.map((factor) => (
                  <div key={factor.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--col-border-subtle)', paddingBottom: 4 }}>
                    <div>
                      <span style={{ color: 'var(--col-text-primary)', fontWeight: 500 }}>{factor.name}</span>
                      <span style={{ fontSize: 9, color: 'var(--col-text-muted)', display: 'block' }}>{factor.factorRationale}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--col-accent)', fontWeight: 600 }}>
                      {Math.round(factor.score * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="myc-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>
              Investigator Actions
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button className="myc-btn myc-btn-primary" style={{ justifyContent: 'center' }} onClick={() => handleAction('CONFIRM')}>
                <CheckCircle2 size={14} /> CONFIRM ASSOCIATION
              </button>
              <button className="myc-btn myc-btn-danger" style={{ justifyContent: 'center' }} onClick={() => handleAction('REJECT')}>
                <XCircle size={14} /> REJECT MATCH
              </button>
              <button className="myc-btn myc-btn-ghost" style={{ justifyContent: 'center' }} onClick={() => handleAction('DEFER')}>
                <Clock size={14} /> DEFER FOR MORE EVIDENCE
              </button>
            </div>
          </div>
        </div>

        {/* Right: 6-Question Explainability Dossier */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Question 1: What was discovered? */}
          <div className="myc-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Target size={14} /> 1. WHAT WAS DISCOVERED?
            </div>
            <div style={{ fontSize: 13, color: 'var(--col-text-primary)', lineHeight: 1.5 }}>
              {lead.questions.whatWasDiscovered}
            </div>
          </div>

          {/* Question 2: How was it discovered? */}
          <div className="myc-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Zap size={14} /> 2. HOW WAS IT DISCOVERED?
            </div>
            <div style={{ fontSize: 13, color: 'var(--col-text-secondary)', lineHeight: 1.5 }}>
              {lead.questions.howWasItDiscovered}
            </div>
          </div>

          {/* Question 3: What evidence supports it? */}
          <div className="myc-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Database size={14} /> 3. WHAT EVIDENCE SUPPORTS IT?
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lead.questions.whatEvidenceSupportsIt.map((e, idx) => (
                <div key={idx} style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4, fontSize: 11 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                    <span style={{ fontWeight: 600, color: 'var(--col-text-primary)' }}>{e.evidenceId} ({e.sourceType})</span>
                    <span style={{ color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>Reliability: {Math.round(e.reliabilityScore * 100)}%</span>
                  </div>
                  <div style={{ color: 'var(--col-text-secondary)' }}>{e.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Question 4: How reliable is it? */}
          <div className="myc-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Scale size={14} /> 4. HOW RELIABLE IS IT?
            </div>
            <div style={{ fontSize: 12, color: 'var(--col-text-secondary)', lineHeight: 1.5 }}>
              <strong>{lead.questions.howReliableIsIt.reliabilityLevel} ({lead.questions.howReliableIsIt.compositeReliabilityPercent}%):</strong> {lead.questions.howReliableIsIt.reliabilityRationale}
            </div>
          </div>

          {/* Question 5: What else could explain it? */}
          <div className="myc-card" style={{ padding: 16, borderColor: 'rgba(255,107,53,0.3)' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-high)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <HelpCircle size={14} /> 5. WHAT ELSE COULD EXPLAIN IT? (ALTERNATIVE THEORIES)
            </div>
            <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: 'var(--col-text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {lead.questions.whatElseCouldExplainIt.map((alt, idx) => (
                <li key={idx}>{alt}</li>
              ))}
            </ul>
          </div>

          {/* Question 6: What should the investigator investigate next? */}
          <div className="myc-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckSquare size={14} /> 6. WHAT SHOULD THE INVESTIGATOR INVESTIGATE NEXT?
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lead.questions.whatShouldInvestigatorInvestigateNext.map((step) => (
                <div key={step.stepNumber} style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4, fontSize: 11 }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 2 }}>
                    <span className="myc-badge myc-badge-accent" style={{ fontSize: 9 }}>{step.legalProcessRequired}</span>
                    <span style={{ fontWeight: 600, color: 'var(--col-text-primary)' }}>Step {step.stepNumber}: {step.action}</span>
                  </div>
                  <div style={{ color: 'var(--col-text-muted)', fontSize: 10 }}>Impact: {step.expectedEvidentiaryImpact}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Annotations & Sworn Notes */}
          <div className="myc-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
              Sworn Case Annotations ({lead.investigatorAnnotations.length})
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
              {lead.investigatorAnnotations.map((note) => (
                <div key={note.id} style={{ padding: 8, background: 'var(--col-bg-elevated)', borderRadius: 4, fontSize: 11 }}>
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
                placeholder="Add sworn investigator note or judicial direction..."
                value={newAnnotation}
                onChange={e => setNewAnnotation(e.target.value)}
                style={{
                  flex: 1,
                  background: 'var(--col-bg-elevated)',
                  border: '1px solid var(--col-border)',
                  borderRadius: 4,
                  padding: '6px 10px',
                  color: 'var(--col-text-primary)',
                  fontSize: 12,
                  outline: 'none',
                }}
              />
              <button type="submit" className="myc-btn myc-btn-primary" style={{ fontSize: 11 }}>
                <Send size={12} /> Post Note
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
