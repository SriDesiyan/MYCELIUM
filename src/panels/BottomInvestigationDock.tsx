'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, ChevronRight, SkipForward, SkipBack, Zap } from 'lucide-react';
import { TIMELINE_EVENTS, LIVE_EVENTS, type LiveEvent, type TimelineEvent } from '@/data/orchid47Scene';

// ─── Event Type Colors ─────────────────────────────────────────────────────────

const EVENT_COLORS: Record<string, { color: string; label: string }> = {
  LISTING:     { color: '#f07030', label: 'LISTING' },
  WALLET:      { color: '#fbbf24', label: 'WALLET' },
  ALIAS:       { color: '#38bdf8', label: 'ALIAS' },
  ONION:       { color: '#818cf8', label: 'ONION' },
  CONTRADICT:  { color: '#f87171', label: 'CONTRADICT' },
  HYPOTHESIS:  { color: '#a78bfa', label: 'HYPOTHESIS' },
  TRANSACTION: { color: '#fde68a', label: 'TRANSACTION' },
  DEVICE:      { color: '#00cc90', label: 'DEVICE' },
};

const STRENGTH_COLOR: Record<string, string> = {
  HIGH:   'var(--sig-red-hi)',
  MEDIUM: 'var(--sig-amber)',
  LOW:    'var(--text-muted)',
};

const MONTH_NAMES = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// ─── Live Evidence Stream ──────────────────────────────────────────────────────

function LiveFeed({ onSelectNode }: { onSelectNode: (id: string) => void }) {
  const [displayed, setDisplayed] = useState<LiveEvent[]>(LIVE_EVENTS.slice(0, 6));
  const [mounted, setMounted] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      const newEvent: LiveEvent = {
        ...LIVE_EVENTS[Math.floor(Math.random() * LIVE_EVENTS.length)],
        id: `ev-live-${Date.now()}`,
        timestamp: new Date().toISOString(),
      };
      setDisplayed(prev => [newEvent, ...prev].slice(0, 10));
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  function formatTime(ts: string) {
    if (!mounted) {
      const d = new Date(ts);
      return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
    }
    const delta = Math.max(0, (Date.now() - new Date(ts).getTime()) / 1000);
    if (delta < 60) return `${Math.round(delta)}s ago`;
    if (delta < 3600) return `${Math.round(delta / 60)}m ago`;
    return `${Math.round(delta / 3600)}h ago`;
  }

  return (
    <div className="myc-live-feed" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="myc-live-feed-header">
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--sig-green)', animation: 'myc-pulse 1.5s ease infinite' }} />
        <span className="myc-panel-title">LIVE INTELLIGENCE FEED</span>
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-dim)' }}>
          REALTIME
        </span>
      </div>
      <div ref={listRef} className="myc-live-events" style={{ flex: 1, overflowY: 'auto' }}>
        {displayed.map((ev, i) => {
          const cfg = EVENT_COLORS[ev.type] || { color: 'var(--text-muted)', label: ev.type };
          return (
            <div
              key={ev.id}
              className="myc-live-event"
              onClick={() => ev.nodeId && onSelectNode(ev.nodeId)}
              style={{
                borderLeft: `2px solid ${cfg.color}`,
                paddingLeft: 10,
                opacity: i === 0 ? 1 : 1 - i * 0.06,
                animation: i === 0 ? 'myc-fade-in 0.3s ease' : undefined,
              }}
            >
              <div className="myc-event-type" style={{ color: cfg.color }}>
                {cfg.label}
              </div>
              <div className="myc-event-desc">{ev.description}</div>
              <div className="myc-event-meta" suppressHydrationWarning>
                <span style={{ color: STRENGTH_COLOR[ev.strength], fontWeight: 700 }}>
                  {ev.strength}
                </span>
                {' · '}
                <span>{formatTime(ev.timestamp)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Timeline Visualization ───────────────────────────────────────────────────

function TimelinePanel({ onSelectNode }: { onSelectNode: (id: string) => void }) {
  const [position, setPosition] = useState(1.0); // 0 = start, 1 = end (present)
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const minDate = new Date(TIMELINE_EVENTS[0].date).getTime();
  const maxDate = new Date(TIMELINE_EVENTS[TIMELINE_EVENTS.length - 1].date).getTime();
  const range = Math.max(1, maxDate - minDate);

  // Playback
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setPosition(p => {
          if (p >= 1.0) {
            setIsPlaying(false);
            return 1.0;
          }
          return Math.min(1.0, p + 0.008);
        });
      }, 80);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying]);

  const currentDate = new Date(minDate + range * position);
  const currentMonthLabel = `${MONTH_NAMES[currentDate.getUTCMonth()]} ${currentDate.getUTCFullYear()}`;
  const visibleEvents = TIMELINE_EVENTS.filter(e => (new Date(e.date).getTime() - minDate) / range <= position);

  const handleTrackClick = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setPosition(x);
  };

  return (
    <div className="myc-timeline-panel">
      {/* Header */}
      <div className="myc-timeline-header">
        <span className="myc-panel-title">INVESTIGATION TIMELINE</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--sig-amber-hi)' }} suppressHydrationWarning>
            {currentMonthLabel}
          </span>
          <button onClick={() => setPosition(0)} style={{ color: 'var(--text-dim)', padding: 2 }}><SkipBack size={11} /></button>
          <button onClick={() => setIsPlaying(p => !p)} style={{ color: isPlaying ? 'var(--sig-green-hi)' : 'var(--text-secondary)', padding: 2 }}>
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button onClick={() => setPosition(1)} style={{ color: 'var(--text-dim)', padding: 2 }}><SkipForward size={11} /></button>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="myc-timeline-track"
        onClick={handleTrackClick}
      >
        {/* Active fill */}
        <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: `${position * 100}%`, background: 'rgba(29, 126, 191, 0.1)', borderRight: '1px solid var(--sig-blue)', transition: 'width 0.08s' }} />

        {/* Events on track */}
        {TIMELINE_EVENTS.map((ev) => {
          const evPos = (new Date(ev.date).getTime() - minDate) / range;
          const cfg = EVENT_COLORS[ev.type] || { color: 'var(--text-muted)' };
          const isFuture = evPos > position;
          return (
            <div
              key={ev.id}
              style={{
                position: 'absolute',
                left: `${evPos * 100}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: Math.max(3, ev.significance * 8),
                height: Math.max(3, ev.significance * 8),
                borderRadius: '50%',
                background: isFuture ? 'var(--border-mid)' : cfg.color,
                opacity: isFuture ? 0.3 : 0.85,
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: ev === selectedEvent ? `1px solid #fff` : 'none',
              }}
              title={ev.label}
              onClick={(e) => { e.stopPropagation(); setSelectedEvent(ev); ev.nodeId && onSelectNode(ev.nodeId); }}
            />
          );
        })}

        {/* Playhead */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${position * 100}%`, width: 1, background: 'var(--sig-blue-hi)', boxShadow: '0 0 6px var(--sig-blue)' }} />
      </div>

      {/* Selected event detail */}
      {selectedEvent && (
        <div style={{ padding: '6px 8px', background: 'var(--surface-1)', border: '1px solid var(--border)', borderRadius: 1, display: 'flex', gap: 8, alignItems: 'center' }}>
          <Zap size={10} color={EVENT_COLORS[selectedEvent.type]?.color || 'var(--text-muted)'} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{selectedEvent.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-muted)', marginTop: 1 }} suppressHydrationWarning>
              {selectedEvent.date}
            </div>
          </div>
          <button onClick={() => setSelectedEvent(null)} style={{ color: 'var(--text-muted)' }}><ChevronRight size={11} /></button>
        </div>
      )}

      {/* Event log */}
      <div className="myc-timeline-events">
        {[...visibleEvents].reverse().slice(0, 4).map((ev) => {
          const cfg = EVENT_COLORS[ev.type] || { color: 'var(--text-muted)', label: ev.type };
          return (
            <div
              key={ev.id}
              style={{ display: 'flex', gap: 6, alignItems: 'flex-start', padding: '3px 0', borderBottom: '1px solid rgba(15,34,54,0.5)', cursor: 'pointer' }}
              onClick={() => { setSelectedEvent(ev); ev.nodeId && onSelectNode(ev.nodeId); }}
            >
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color, marginTop: 3, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 9, color: 'var(--text-secondary)' }}>{ev.label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-dim)', marginTop: 1 }} suppressHydrationWarning>
                  {ev.date}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

interface Props {
  onSelectNode: (id: string) => void;
}

export default function BottomInvestigationDock({ onSelectNode }: Props) {
  return (
    <div className="myc-bottom-dock">
      <TimelinePanel onSelectNode={onSelectNode} />
      <LiveFeed onSelectNode={onSelectNode} />
    </div>
  );
}
