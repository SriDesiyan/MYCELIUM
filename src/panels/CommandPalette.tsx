'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Search, Network, FileSearch, Users, Bitcoin, Globe, Brain,
  Target, FolderOpen, ShieldCheck, Clock, Layers, X, Command
} from 'lucide-react';
import type { WorkspaceMode } from './LeftIntelligenceRail';
import { ORCHID47_NODES } from '@/data/orchid47Scene';

interface CommandItem {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  shortcut?: string;
  action: () => void;
  group: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onModeChange: (mode: WorkspaceMode) => void;
  onSelectNode: (nodeId: string) => void;
}

export default function CommandPalette({ isOpen, onClose, onModeChange, onSelectNode }: Props) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const navigationItems: CommandItem[] = [
    { id: 'cmd-graph',     label: 'Intelligence Graph (3D)',  description: 'Main spatial investigation canvas', icon: Network,     shortcut: 'Alt+G', action: () => { onModeChange('graph'); onClose(); },         group: 'Navigation' },
    { id: 'cmd-ecosystem', label: 'Drug Ecosystem Map',       description: 'ORCHID_47 distribution network',   icon: Layers,                          action: () => { onModeChange('drug-ecosystem'); onClose(); },   group: 'Navigation' },
    { id: 'cmd-temporal',  label: 'Temporal Replay',          description: 'Scrub through investigation timeline', icon: Clock,    shortcut: 'Alt+T', action: () => { onModeChange('temporal'); onClose(); },        group: 'Navigation' },
    { id: 'cmd-evidence',  label: 'Evidence Exhibits',        description: '4 exhibits awaiting review',       icon: FileSearch,  shortcut: 'Alt+E', action: () => { onModeChange('evidence'); onClose(); },        group: 'Navigation' },
    { id: 'cmd-entities',  label: 'Entity Resolution',        description: 'Multi-signal entity clustering',   icon: Users,                           action: () => { onModeChange('entities'); onClose(); },        group: 'Navigation' },
    { id: 'cmd-blockchain',label: 'Blockchain Trace',         description: 'BTC wallet + transaction graph',   icon: Bitcoin,                         action: () => { onModeChange('blockchain'); onClose(); },      group: 'Navigation' },
    { id: 'cmd-darkweb',   label: 'Dark Web Intelligence',    description: 'TorMarket, onion metadata',        icon: Globe,                           action: () => { onModeChange('darkweb'); onClose(); },         group: 'Navigation' },
    { id: 'cmd-hypo',      label: 'ACH Hypothesis Engine',    description: '4 competing hypotheses',          icon: Brain,       shortcut: 'Alt+H', action: () => { onModeChange('hypotheses'); onClose(); },      group: 'Navigation' },
    { id: 'cmd-leads',     label: 'Lead Prioritization',      description: '1 critical lead awaiting action', icon: Target,                          action: () => { onModeChange('leads'); onClose(); },           group: 'Navigation' },
    { id: 'cmd-cases',     label: 'Case File Dossier',        description: 'CH-DRG-2026-00841',               icon: FolderOpen,                      action: () => { onModeChange('cases'); onClose(); },           group: 'Navigation' },
    { id: 'cmd-prov',      label: 'Merkle Audit Trail',       description: '127 artifacts — 100% verified',  icon: ShieldCheck,                     action: () => { onModeChange('provenance'); onClose(); },       group: 'Navigation' },
  ];

  const nodeItems: CommandItem[] = ORCHID47_NODES.map(n => ({
    id: `node-${n.id}`,
    label: n.label,
    description: n.sublabel,
    icon: Network,
    action: () => { onSelectNode(n.id); onClose(); },
    group: 'Entities',
  }));

  const allItems = [...navigationItems, ...nodeItems];

  const filtered = query.trim().length === 0
    ? allItems
    : allItems.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.group.toLowerCase().includes(query.toLowerCase())
      );

  const groups = Array.from(new Set(filtered.map(i => i.group)));

  useEffect(() => { setSelectedIdx(0); }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIdx(i => Math.min(filtered.length - 1, i + 1)); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setSelectedIdx(i => Math.max(0, i - 1)); }
      if (e.key === 'Enter' && filtered[selectedIdx]) { filtered[selectedIdx].action(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, filtered, selectedIdx, onClose]);

  if (!isOpen) return null;

  let flatIdx = 0;

  return (
    <div className="myc-command-overlay" onClick={onClose}>
      <div className="myc-command-palette" onClick={e => e.stopPropagation()}>
        {/* Input */}
        <div className="myc-command-input">
          <Command size={15} color="var(--text-muted)" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search intelligence — modes, entities, wallets, handles..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}><X size={14} /></button>
        </div>

        {/* Results */}
        <div className="myc-command-results">
          {filtered.length === 0 && (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-muted)', fontSize: 11 }}>
              No results for &ldquo;{query}&rdquo;
            </div>
          )}
          {groups.map(group => {
            const items = filtered.filter(i => i.group === group);
            return (
              <div key={group}>
                <div className="myc-command-group-label">{group}</div>
                {items.map(item => {
                  const Icon = item.icon;
                  const thisIdx = flatIdx++;
                  return (
                    <div
                      key={item.id}
                      className={`myc-command-item ${thisIdx === selectedIdx ? 'selected' : ''}`}
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIdx(thisIdx)}
                    >
                      <Icon size={13} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="myc-command-item-label">{item.label}</div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {item.description}
                        </div>
                      </div>
                      {item.shortcut && (
                        <span className="myc-command-item-shortcut">{item.shortcut}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ padding: '8px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'center' }}>
          {[['↑↓', 'navigate'], ['↵', 'select'], ['Esc', 'close']].map(([key, label]) => (
            <span key={key} style={{ display: 'flex', gap: 4, alignItems: 'center', fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
              <span style={{ background: 'var(--surface-2)', border: '1px solid var(--border-mid)', padding: '1px 5px', borderRadius: 2 }}>{key}</span>
              {label}
            </span>
          ))}
          <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-dim)' }}>
            {filtered.length} results
          </span>
        </div>
      </div>
    </div>
  );
}
