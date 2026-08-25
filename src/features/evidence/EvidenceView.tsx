'use client';

import React, { useState } from 'react';
import {
  FileSearch, Hash, Clock, Tag, AlertTriangle, Download,
  ChevronRight, ExternalLink, Shield, CheckCircle, Globe,
  MessageSquare, Bitcoin, Smartphone, Camera,
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import {
  formatTimestamp, timeAgo, shortHash,
} from '@/lib/utils';
import type { EvidenceArtifact } from '@/types/evidence';
import { EvidenceSourceType } from '@/types/evidence';
import { ClassificationLevel } from '@/types/common';

const SOURCE_ICONS: Record<string, React.ElementType> = {
  DARKNET_MARKETPLACE: Globe,
  TELEGRAM_CHANNEL: MessageSquare,
  BLOCKCHAIN_TRANSACTION: Bitcoin,
  SEIZED_DEVICE: Smartphone,
  SOCIAL_MEDIA_POST: Camera,
};

const SOURCE_COLORS: Record<string, string> = {
  DARKNET_MARKETPLACE: 'var(--col-critical)',
  TELEGRAM_CHANNEL: '#5b9cf6',
  BLOCKCHAIN_TRANSACTION: '#f5c518',
  SEIZED_DEVICE: 'var(--col-accent)',
  SOCIAL_MEDIA_POST: '#a78bfa',
};

function EvidenceDetail({ evidence }: { evidence: EvidenceArtifact }) {
  const color = SOURCE_COLORS[evidence.source.type] ?? 'var(--col-text-muted)';

  return (
    <div className="myc-card animate-slide-in" style={{ padding: 16 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
        <div style={{
          width: 4,
          alignSelf: 'stretch',
          borderRadius: 2,
          background: color,
          flexShrink: 0,
        }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              color,
            }}>
              {evidence.id}
            </span>
            <span className="myc-badge myc-badge-medium">{evidence.classification}</span>
            <span className={`myc-badge ${evidence.status === 'COMPLETE' ? 'myc-badge-accent' : 'myc-badge-neutral'}`}>
              {evidence.status}
            </span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 4 }}>
            {evidence.source.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>
            Acquired: {formatTimestamp(evidence.acquisitionTimestamp)}
            {evidence.eventTimestamp && ` · Event: ${formatTimestamp(evidence.eventTimestamp)}`}
          </div>
        </div>
      </div>

      {/* Hash */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 10px',
        background: 'var(--col-bg-elevated)',
        borderRadius: 6,
        marginBottom: 14,
        fontFamily: 'var(--font-mono)',
      }}>
        <Hash size={12} color="var(--col-accent)" />
        <span style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>SHA-256:</span>
        <span style={{ fontSize: 10, color: 'var(--col-text-secondary)', letterSpacing: '0.03em' }}>
          {evidence.contentHash}
        </span>
        <CheckCircle size={11} color="var(--col-accent)" />
      </div>

      {/* Extracted References */}
      {evidence.extractedReferences.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            Extracted Identifiers
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {evidence.extractedReferences.map((ref, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 8px',
                background: 'var(--col-bg-elevated)',
                borderRadius: 4,
              }}>
                <span className="myc-badge myc-badge-neutral">{ref.type}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--col-text-primary)', flex: 1 }}>
                  {ref.extractedValue}
                </span>
                <span style={{ fontSize: 10, color: 'var(--col-accent)' }}>
                  {Math.round(ref.confidence * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Processing History */}
      {evidence.processingHistory.length > 0 && (
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            Processing History
          </div>
          <div style={{ borderLeft: '2px solid var(--col-border)', paddingLeft: 12 }}>
            {evidence.processingHistory.map((event, i) => (
              <div key={i} style={{ marginBottom: 10, position: 'relative' }}>
                <div style={{
                  position: 'absolute',
                  left: -16,
                  top: 4,
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--col-accent)',
                }} />
                <div style={{ fontSize: 10, color: 'var(--col-text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 2 }}>
                  {formatTimestamp(event.timestamp)} · {event.stage}
                </div>
                <div style={{ fontSize: 11, color: 'var(--col-text-secondary)' }}>
                  {event.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Investigator Notes */}
      {evidence.investigatorNotes.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            Investigator Notes
          </div>
          {evidence.investigatorNotes.map(note => (
            <div key={note.id} style={{
              padding: '8px 10px',
              background: 'rgba(0,212,170,0.05)',
              border: '1px solid rgba(0,212,170,0.15)',
              borderRadius: 6,
            }}>
              <div style={{ fontSize: 10, color: 'var(--col-text-muted)', marginBottom: 4 }}>
                {note.authorName} · {formatTimestamp(note.timestamp)}
              </div>
              <div style={{ fontSize: 12, color: 'var(--col-text-primary)' }}>
                {note.content}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function EvidenceView() {
  const { evidence, selectedEvidenceId, selectEvidence } = useMYCELIUM();
  const [filter, setFilter] = useState<string>('ALL');

  const selected = evidence.find(e => e.id === selectedEvidenceId);

  const types = ['ALL', ...Array.from(new Set(evidence.map(e => e.source.type)))];

  const filtered = filter === 'ALL'
    ? evidence
    : evidence.filter(e => e.source.type === filter);

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)', marginBottom: 4 }}>
          Evidence Repository
        </h1>
        <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
          All ingested evidence artifacts with chain of custody and processing status
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 16 }}>
        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {types.map(t => (
              <button
                key={t}
                className={`myc-btn ${filter === t ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
                style={{ padding: '3px 8px', fontSize: 10 }}
                onClick={() => setFilter(t)}
              >
                {t === 'ALL' ? 'All' : t.replace(/_/g, ' ')}
              </button>
            ))}
          </div>

          {filtered.map(evd => {
            const Icon = SOURCE_ICONS[evd.source.type] ?? FileSearch;
            const color = SOURCE_COLORS[evd.source.type] ?? 'var(--col-text-muted)';
            const isSelected = evd.id === selectedEvidenceId;

            return (
              <div
                key={evd.id}
                className="myc-evidence-row"
                style={{
                  border: isSelected ? '1px solid var(--col-accent)' : undefined,
                  background: isSelected ? 'var(--col-bg-active)' : undefined,
                }}
                onClick={() => selectEvidence(evd.id)}
              >
                <Icon size={16} color={color} style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--col-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {evd.source.name}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--col-text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {evd.id} · {timeAgo(evd.acquisitionTimestamp)}
                  </div>
                </div>
                <span className={`myc-badge ${evd.status === 'COMPLETE' ? 'myc-badge-accent' : 'myc-badge-neutral'}`}>
                  {evd.extractedReferences.length} refs
                </span>
              </div>
            );
          })}
        </div>

        {/* Detail */}
        <div>
          {selected ? (
            <EvidenceDetail evidence={selected} />
          ) : (
            <div className="myc-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 200, color: 'var(--col-text-muted)', fontSize: 12 }}>
              Select an evidence artifact to inspect
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
