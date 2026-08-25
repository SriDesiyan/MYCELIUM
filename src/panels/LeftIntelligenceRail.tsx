'use client';

import React from 'react';
import {
  LayoutDashboard, FileSearch, Users, Network, Bitcoin, Globe,
  Brain, Target, FolderOpen, ShieldCheck, Clock, Sparkles,
  ChevronLeft, ChevronRight, Layers, Activity, Map
} from 'lucide-react';

export type WorkspaceMode =
  | 'graph'
  | 'drug-ecosystem'
  | 'temporal'
  | 'evidence'
  | 'entities'
  | 'blockchain'
  | 'darkweb'
  | 'hypotheses'
  | 'leads'
  | 'cases'
  | 'provenance';

interface NavItem {
  mode: WorkspaceMode;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeType?: 'count' | 'alert' | 'demo';
}

interface NavSection {
  label: string;
  items: NavItem[];
}

const NAV: NavSection[] = [
  {
    label: 'Investigation',
    items: [
      { mode: 'graph',           label: 'Intelligence Graph',   icon: Network,       badge: '3D',   badgeType: 'demo' },
      { mode: 'drug-ecosystem',  label: 'Drug Ecosystem',       icon: Layers,        badge: 'NEW',  badgeType: 'demo' },
      { mode: 'temporal',        label: 'Temporal Replay',      icon: Clock },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { mode: 'evidence',   label: 'Evidence Exhibits',   icon: FileSearch,  badge: 4,   badgeType: 'count' },
      { mode: 'entities',   label: 'Entity Resolution',   icon: Users,       badge: 1,   badgeType: 'alert' },
      { mode: 'blockchain', label: 'Blockchain Trace',    icon: Bitcoin },
      { mode: 'darkweb',    label: 'Dark Web Intel',      icon: Globe },
    ],
  },
  {
    label: 'Reasoning',
    items: [
      { mode: 'hypotheses', label: 'ACH Hypotheses',      icon: Brain,      badge: 4,  badgeType: 'alert' },
      { mode: 'leads',      label: 'Lead Prioritization', icon: Target,     badge: 1,  badgeType: 'alert' },
    ],
  },
  {
    label: 'Case Management',
    items: [
      { mode: 'cases',      label: 'Case File Dossier',   icon: FolderOpen },
      { mode: 'provenance', label: 'Merkle Audit Trail',  icon: ShieldCheck },
    ],
  },
];

interface Props {
  activeMode: WorkspaceMode;
  onModeChange: (mode: WorkspaceMode) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function LeftIntelligenceRail({ activeMode, onModeChange, collapsed, onToggleCollapse }: Props) {
  return (
    <nav className="myc-left-rail">
      {/* Navigation */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 8 }}>
        {NAV.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <div className="myc-rail-section-label">{section.label}</div>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeMode === item.mode;
              return (
                <button
                  key={item.mode}
                  className={`myc-rail-item ${isActive ? 'active' : ''}`}
                  onClick={() => onModeChange(item.mode)}
                  title={collapsed ? item.label : undefined}
                  style={{ width: '100%', textAlign: 'left' }}
                >
                  <Icon size={14} style={{ flexShrink: 0 }} />
                  {!collapsed && (
                    <>
                      <span className="myc-rail-text" style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.label}
                      </span>
                      {item.badge !== undefined && (
                        <span className={`myc-rail-badge ${item.badgeType || 'count'}`}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              );
            })}
            {!collapsed && <div className="myc-rail-separator" />}
          </div>
        ))}
      </div>

      {/* Collapse toggle */}
      <div className="myc-rail-mode-indicator">
        <button
          onClick={onToggleCollapse}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            color: 'var(--text-dim)',
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            width: '100%',
            padding: '2px 0',
          }}
        >
          {collapsed ? <ChevronRight size={12} /> : <><ChevronLeft size={12} /> <span>COLLAPSE</span></>}
        </button>
      </div>
    </nav>
  );
}
