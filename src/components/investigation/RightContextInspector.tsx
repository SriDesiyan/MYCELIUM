'use client';

import React, { useState } from 'react';
import {
  X, Shield, CheckCircle2, XCircle, Clock,
  AlertTriangle, Database, Hash, Send, UserCheck,
  FileCheck2, HelpCircle, Target, Scale, Plus
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { formatTimestamp, now } from '@/lib/utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  target?: {
    id: string;
    title: string;
    type: string;
    confidence: number;
    description: string;
    sourceReferences?: string[];
    alternativeExplanation?: string;
  } | null;
}

export default function RightContextInspector({ isOpen, onClose, target }: Props) {
  const { addNotification } = useMYCELIUM();
  const [annotation, setAnnotation] = useState('');
  const [notes, setNotes] = useState<Array<{ id: string; author: string; timestamp: string; text: string }>>([
    {
      id: 'n1',
      author: 'DC Investigator 1',
      timestamp: '2026-08-14T16:00:00Z',
      text: 'Verified cryptographic SHA-256 digest against seized hardware storage exhibit.',
    },
  ]);

  if (!isOpen || !target) return null;

  const handleAction = (action: 'CONFIRMED' | 'REJECTED' | 'DEFERRED') => {
    addNotification({
      type: action === 'CONFIRMED' ? 'success' : action === 'REJECTED' ? 'critical' : 'warning',
      title: `Investigator Action: ${action}`,
      message: `Entity/Lead ${target.id} marked as ${action}.`,
      isRead: false,
    });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annotation.trim()) return;

    setNotes(prev => [
      ...prev,
      {
        id: `note-${Date.now()}`,
        author: 'DC Investigator 1',
        timestamp: now(),
        text: annotation.trim(),
      },
    ]);
    setAnnotation('');
  };

  return (
    <aside className="myc-inspector-panel animate-slide-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--col-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Shield size={14} color="var(--col-accent)" />
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--col-text-primary)' }}>
            Investigative Context Inspector
          </span>
        </div>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'var(--col-text-muted)', cursor: 'pointer' }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Target Subject Details */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <span className="myc-badge myc-badge-accent">{target.type}</span>
          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--col-text-muted)' }}>
            ID: {target.id}
          </span>
        </div>

        <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--col-text-primary)', margin: '0 0 6px 0' }}>
          {target.title}
        </h3>

        <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', lineHeight: 1.4, margin: 0 }}>
          {target.description}
        </p>
      </div>

      {/* Confidence Meter */}
      <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 4, marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 4 }}>
          <span style={{ color: 'var(--col-text-muted)' }}>Evidence-Weighted Confidence:</span>
          <span style={{ fontWeight: 700, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
            {Math.round(target.confidence * 100)}%
          </span>
        </div>
        <div className="myc-progress-track">
          <div className="myc-progress-fill" style={{ width: `${target.confidence * 100}%` }} />
        </div>
      </div>

      {/* Source References */}
      {target.sourceReferences && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Database size={11} color="var(--col-accent)" />
            Underlying Evidence Exhibits
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {target.sourceReferences.map((ref, i) => (
              <span key={i} className="myc-badge myc-badge-neutral" style={{ fontSize: 9 }}>
                {ref}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Alternative Counter-Explanation */}
      {target.alternativeExplanation && (
        <div style={{ padding: 10, background: 'rgba(245, 158, 11, 0.06)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: 4, marginBottom: 14 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-warning)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
            <HelpCircle size={12} /> Mandatory Alternative Theory
          </div>
          <p style={{ fontSize: 10, color: 'var(--col-text-secondary)', margin: 0, lineHeight: 1.4 }}>
            {target.alternativeExplanation}
          </p>
        </div>
      )}

      {/* Quick Investigator Decisions */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>
          Investigator Actions
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          <button className="myc-btn myc-btn-primary" style={{ justifyContent: 'center', fontSize: 10 }} onClick={() => handleAction('CONFIRMED')}>
            <CheckCircle2 size={12} /> Confirm
          </button>
          <button className="myc-btn myc-btn-danger" style={{ justifyContent: 'center', fontSize: 10 }} onClick={() => handleAction('REJECTED')}>
            <XCircle size={12} /> Reject
          </button>
          <button className="myc-btn myc-btn-ghost" style={{ justifyContent: 'center', fontSize: 10 }} onClick={() => handleAction('DEFERRED')}>
            <Clock size={12} /> Defer
          </button>
        </div>
      </div>

      {/* Sworn Case Notes */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>
          Sworn Case Notes ({notes.length})
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10, maxHeight: 150, overflowY: 'auto' }}>
          {notes.map((n) => (
            <div key={n.id} style={{ padding: 6, background: 'var(--col-bg-elevated)', borderRadius: 3, fontSize: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--col-text-muted)', marginBottom: 2 }}>
                <span>{n.author}</span>
                <span>{formatTimestamp(n.timestamp)}</span>
              </div>
              <div style={{ color: 'var(--col-text-primary)' }}>{n.text}</div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddNote} style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
          <input
            type="text"
            placeholder="Add sworn note..."
            value={annotation}
            onChange={e => setAnnotation(e.target.value)}
            style={{
              flex: 1,
              background: 'var(--col-bg-elevated)',
              border: '1px solid var(--col-border)',
              borderRadius: 3,
              padding: '4px 8px',
              color: 'var(--col-text-primary)',
              fontSize: 11,
              outline: 'none',
            }}
          />
          <button type="submit" className="myc-btn myc-btn-primary" style={{ padding: '4px 8px' }}>
            <Send size={11} />
          </button>
        </form>
      </div>
    </aside>
  );
}
