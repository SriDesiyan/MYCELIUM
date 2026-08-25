'use client';

import React, { useEffect } from 'react';
import {
  Dna, Search, Shield, Bell, UserCheck,
  ChevronDown, AlertTriangle, Activity, Lock, Wifi
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';

interface Props {
  onCommandPalette: () => void;
}

export default function TopTacticalBar({ onCommandPalette }: Props) {
  const {
    activeCase,
    notifications,
    globalSearchQuery,
    setGlobalSearch,
  } = useMYCELIUM();

  const unread = notifications.filter(n => !n.isRead).length;
  const criticals = notifications.filter(n => n.type === 'critical' && !n.isRead).length;

  // Ctrl+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        onCommandPalette();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onCommandPalette]);

  return (
    <header className="myc-top-bar">
      {/* Brand */}
      <div className="myc-brand">
        <div className="myc-brand-hex">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <polygon points="10,1 18,5.5 18,14.5 10,19 2,14.5 2,5.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <polygon points="10,5 15,7.5 15,12.5 10,15 5,12.5 5,7.5" stroke="currentColor" strokeWidth="1" fill="rgba(0,204,144,0.15)" />
          </svg>
        </div>
        <div>
          <div className="myc-brand-name">MYCELIUM</div>
          <div className="myc-brand-sub">DRUG INTELLIGENCE</div>
        </div>
      </div>

      {/* Case */}
      <div className="myc-case-pill" style={{ padding: '0 14px 0 12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="myc-case-number">{activeCase.caseNumber}</span>
            <span className="myc-status-pill active" style={{ fontSize: 7 }}>
              <span className="myc-pulse-dot" />
              ACTIVE
            </span>
          </div>
          <span className="myc-case-name">Operation Synthetic Cobweb — ORCHID_47</span>
        </div>
        <ChevronDown size={11} color="var(--text-muted)" style={{ marginLeft: 6 }} />
      </div>

      <div className="myc-top-divider" />

      {/* Status Pills */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <span className="myc-status-pill active">
          <span className="myc-pulse-dot" />
          127 ARTIFACTS
        </span>
        <span className="myc-status-pill active">
          <Activity size={9} />
          4 SOURCES LIVE
        </span>
        <span className="myc-status-pill info">
          <Lock size={9} />
          RESTRICTED
        </span>
        {criticals > 0 && (
          <span className="myc-status-pill critical">
            <AlertTriangle size={9} />
            {criticals} CRITICAL
          </span>
        )}
      </div>

      {/* Search */}
      <div className="myc-search" onClick={onCommandPalette} style={{ cursor: 'pointer' }}>
        <Search size={12} color="var(--text-muted)" />
        <input
          type="text"
          placeholder="Search intelligence — entities, wallets, handles..."
          value={globalSearchQuery}
          onChange={e => setGlobalSearch(e.target.value)}
          onClick={e => e.stopPropagation()}
          readOnly={!globalSearchQuery}
        />
        <span className="myc-search-shortcut">⌘K</span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Status row */}
      <div className="myc-status-row">
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 8,
            color: 'var(--sig-green)',
            letterSpacing: '0.08em',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Wifi size={9} />
          100% MERKLE VERIFIED
        </span>

        <div className="myc-top-divider" />

        {/* Notifications */}
        <button
          style={{
            position: 'relative',
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--border-mid)',
            borderRadius: '2px',
            background: 'transparent',
            color: unread > 0 ? 'var(--sig-amber-hi)' : 'var(--text-muted)',
          }}
          title={`${unread} unread alerts`}
        >
          <Bell size={13} />
          {unread > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -3,
                right: -3,
                width: 13,
                height: 13,
                background: 'var(--sig-red)',
                borderRadius: '50%',
                fontSize: 7,
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {unread}
            </span>
          )}
        </button>

        {/* Officer badge */}
        <div className="myc-officer-badge">
          <div className="myc-officer-avatar">
            <UserCheck size={12} color="var(--sig-green)" />
          </div>
          <div>
            <div className="myc-officer-name">DC Inv. 1</div>
            <div className="myc-officer-rank">BADGE #842 · {activeCase.classification}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
