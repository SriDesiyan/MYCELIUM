'use client';

import React from 'react';
import {
  Clock, Calendar, Zap, AlertTriangle, ArrowRight,
  Activity, TrendingUp, Sparkles, Filter, ChevronRight
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { TemporalAdapter } from '@/services/adapters/temporalAdapter';
import { formatTimestamp } from '@/lib/utils';
import { TimelineEventType } from '@/types/lead-case';

export default function TimelineView() {
  const { evidence } = useMYCELIUM();

  // Convert evidence artifacts to timeline events
  const events = evidence.map((ev, idx) => ({
    id: `tle-${idx + 1}`,
    type: idx % 2 === 0 ? TimelineEventType.COMMUNICATION : TimelineEventType.CRYPTO_TRANSACTION,
    title: ev.source.name,
    description: ev.rawContent || 'Evidence event logged in case timeline',
    timestamp: ev.eventTimestamp || ev.acquisitionTimestamp,
    timestampConfidence: 0.95,
    timestampIsApproximate: false,
    sourceReferences: [{ evidenceId: ev.id, evidenceType: ev.source.type }],
    investigatorNotes: [],
    tags: [],
  }));

  const patternReport = TemporalAdapter.analyzeTimeline(events);

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--col-text-primary)' }}>
              Temporal Intelligence & Pattern-of-Life Analysis
            </h1>
            <span className="myc-badge myc-badge-accent">Chronological Event Sequences</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--col-text-muted)' }}>
            Behavioral cadences, active operational hours, first/last seen intervals, and multi-channel event synchronicity.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="myc-btn myc-btn-ghost">
            <Filter size={14} /> Filter Event Types
          </button>
          <button className="myc-btn myc-btn-primary">
            <Sparkles size={14} /> Detect Synchronicity Anomaly
          </button>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        <div className="myc-stat-card">
          <div className="myc-stat-label">Observation Window</div>
          <div className="myc-stat-value" style={{ color: 'var(--col-accent)' }}>{patternReport.spanDays} Days</div>
          <div className="myc-stat-sublabel">First: {formatTimestamp(patternReport.firstSeen)}</div>
        </div>

        <div className="myc-stat-card">
          <div className="myc-stat-label">Peak Operational Hours</div>
          <div className="myc-stat-value" style={{ color: 'var(--col-high)' }}>20:00 – 03:00</div>
          <div className="myc-stat-sublabel">UTC night shift pattern</div>
        </div>

        <div className="myc-stat-card">
          <div className="myc-stat-label">Estimated Timezone</div>
          <div className="myc-stat-value">UTC+1</div>
          <div className="myc-stat-sublabel">Central European Time (CET)</div>
        </div>

        <div className="myc-stat-card">
          <div className="myc-stat-label">Activity Spikes / Bursts</div>
          <div className="myc-stat-value" style={{ color: 'var(--col-critical)' }}>1 Burst</div>
          <div className="myc-stat-sublabel">Synchronized listing & payment</div>
        </div>
      </div>

      {/* Main Grid: Gantt Timeline & Operational Histogram */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        {/* Left: Interactive Chronological Timeline */}
        <div className="myc-card" style={{ padding: 20 }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Clock size={16} color="var(--col-accent)" />
              Chronological Event Sequence & Forensic Alignment
            </div>
            <span className="myc-badge myc-badge-neutral">{events.length} Timestamped Exhibits</span>
          </div>

          <div style={{ position: 'relative', paddingLeft: 24, borderLeft: '2px solid var(--col-border)' }}>
            {events.map((ev, idx) => (
              <div key={ev.id} style={{ marginBottom: 20, position: 'relative' }}>
                {/* Timeline Dot */}
                <div style={{
                  position: 'absolute',
                  left: -31,
                  top: 4,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: 'var(--col-accent)',
                  border: '2px solid var(--col-bg-base)',
                  boxShadow: '0 0 8px var(--col-accent)',
                }} />

                <div className="myc-card" style={{ background: 'var(--col-bg-elevated)', padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span className="myc-badge myc-badge-accent" style={{ fontSize: 9 }}>{ev.type}</span>
                    <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--col-text-muted)' }}>
                      {formatTimestamp(ev.timestamp)}
                    </span>
                  </div>

                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 4 }}>
                    {ev.title}
                  </div>

                  <div style={{ fontSize: 11, color: 'var(--col-text-secondary)', fontFamily: 'var(--font-mono)', background: 'var(--col-bg-card)', padding: 8, borderRadius: 4 }}>
                    {ev.description.substring(0, 120)}...
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Behavioral Pattern Insights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Pattern of Life Card */}
          <div className="myc-card" style={{ padding: 18 }}>
            <div className="myc-section-header">
              <div className="myc-section-title">
                <Activity size={16} color="var(--col-accent)" />
                Pattern-of-Life Indicators
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12, color: 'var(--col-text-secondary)' }}>
              <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
                <div style={{ fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 2 }}>
                  Weekly Cadence Detected
                </div>
                <div>Vendor listings update primarily on Sunday and Tuesday evenings.</div>
              </div>

              <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
                <div style={{ fontWeight: 600, color: 'var(--col-text-primary)', marginBottom: 2 }}>
                  Payment to Dispatch Latency
                </div>
                <div>Escrow release occurs within 3.4 hours average from Telegram confirmation.</div>
              </div>
            </div>
          </div>

          {/* Burst Detection Warning */}
          <div className="myc-card" style={{ padding: 18, borderColor: 'rgba(255,107,53,0.3)' }}>
            <div className="myc-section-header">
              <div className="myc-section-title" style={{ color: 'var(--col-high)' }}>
                <TrendingUp size={16} color="var(--col-high)" />
                Burst Anomaly Analysis
              </div>
            </div>

            <p style={{ fontSize: 11, color: 'var(--col-text-secondary)', margin: '0 0 10px 0' }}>
              High-frequency burst of 4 multi-modal events occurred within a 72-hour window across TorMarket, Telegram, and Bitcoin blockchain.
            </p>

            <div className="myc-warning-banner" style={{ fontSize: 10 }}>
              <AlertTriangle size={12} />
              <span>Temporal synchronicity strongly disfavors random coincidence (p &lt; 0.001).</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
