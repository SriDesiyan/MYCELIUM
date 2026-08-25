'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileSearch,
  Users,
  Network,
  Bitcoin,
  Globe,
  Brain,
  Target,
  FolderOpen,
  ShieldCheck,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Activity,
  Dna,
  Clock,
  Sparkles,
  Shield,
  Layers,
  FileText,
  UserCheck,
  ChevronDown,
  Lock,
  Cpu,
  PanelRightOpen,
  PanelRightClose
} from 'lucide-react';
import { useMYCELIUM, type MYCELIUMModule, selectUnreadNotificationCount } from '@/store/intelligence';
import RightContextInspector from '@/components/investigation/RightContextInspector';

interface NavItem {
  id: MYCELIUMModule;
  label: string;
  icon: React.ElementType;
  badge?: number | string;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Command',
    items: [
      { id: 'command-center' as MYCELIUMModule, label: 'Command Center', icon: LayoutDashboard },
      { id: 'guided-investigation' as MYCELIUMModule, label: 'Guided Pipeline', icon: Sparkles, badge: 'DEMO' },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { id: 'graph' as MYCELIUMModule, label: 'Knowledge Graph', icon: Network },
      { id: 'entities' as MYCELIUMModule, label: 'Entity Resolution', icon: Users, badge: 1 },
      { id: 'evidence' as MYCELIUMModule, label: 'Evidence Exhibits', icon: FileSearch, badge: 4 },
      { id: 'temporal' as MYCELIUMModule, label: 'Temporal Analysis', icon: Clock },
    ],
  },
  {
    label: 'Forensics',
    items: [
      { id: 'blockchain' as MYCELIUMModule, label: 'Blockchain Trace', icon: Bitcoin },
      { id: 'darkweb' as MYCELIUMModule, label: 'Dark Web Intel', icon: Globe },
    ],
  },
  {
    label: 'Reasoning',
    items: [
      { id: 'hypotheses' as MYCELIUMModule, label: 'ACH Hypotheses', icon: Brain, badge: 4 },
      { id: 'leads' as MYCELIUMModule, label: 'Lead Prioritization', icon: Target, badge: 1 },
    ],
  },
  {
    label: 'Case Management',
    items: [
      { id: 'cases' as MYCELIUMModule, label: 'Case File Dossier', icon: FolderOpen },
      { id: 'provenance' as MYCELIUMModule, label: 'Merkle Audit Trail', icon: ShieldCheck },
    ],
  },
];

export function MYCELIUMShell({ children }: { children: React.ReactNode }) {
  const {
    activeModule,
    setActiveModule,
    sidebarCollapsed,
    toggleSidebar,
    globalSearchQuery,
    setGlobalSearch,
    activeCase,
    notifications,
  } = useMYCELIUM();

  const [isInspectorOpen, setIsInspectorOpen] = useState<boolean>(true);
  const [selectedInspectorTarget, setSelectedInspectorTarget] = useState({
    id: 'ent-001',
    title: 'QuantumVend_01 (TorMarket Vendor)',
    type: 'Suspect Entity Cluster',
    confidence: 0.78,
    description: 'High-volume synthetic opioid vendor correlated across TorMarket, Telegram, Bitcoin UTXO co-spend cluster, and seized hardware.',
    sourceReferences: ['evd-001', 'evd-002', 'evd-003', 'evd-004'],
    alternativeExplanation: 'Device may be shared among household occupants; suspect could be customer purchasing from listing rather than primary vendor.',
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="mycelium-app-root">
      {/* ─── LEFT SIDEBAR NAVIGATION ─── */}
      <aside className={`myc-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        {/* Brand Header */}
        <div className="myc-topbar-brand" style={{ padding: '10px 14px', borderBottom: '1px solid var(--col-border)' }}>
          <div className="myc-brand-icon">
            <Dna size={16} color="white" />
          </div>
          {!sidebarCollapsed && (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="myc-brand-title">MYCELIUM</span>
              <span className="myc-brand-tagline">Drug Intelligence</span>
            </div>
          )}
        </div>

        {/* Navigation Groups */}
        <nav style={{ flex: 1, padding: '6px 0', overflowY: 'auto' }}>
          {NAV_GROUPS.map((group) => (
            <div key={group.label} style={{ marginBottom: 4 }}>
              {!sidebarCollapsed && (
                <div className="myc-nav-group-title">{group.label}</div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    className={`myc-nav-button ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveModule(item.id)}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <Icon size={15} style={{ flexShrink: 0, color: isActive ? 'var(--col-accent)' : 'var(--col-text-muted)' }} />
                    {!sidebarCollapsed && (
                      <>
                        <span style={{ flex: 1, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className="myc-badge myc-badge-accent" style={{ fontSize: 8, padding: '1px 4px' }}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer / Collapse Toggle */}
        <div style={{ padding: '8px 12px', borderTop: '1px solid var(--col-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={toggleSidebar}
            style={{ background: 'none', border: 'none', color: 'var(--col-text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}
          >
            {sidebarCollapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /> Collapse</>}
          </button>
        </div>
      </aside>

      {/* ─── MAIN APP CONTAINER ─── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top Command Bar */}
        <header className="myc-topbar">
          {/* Active Case Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingRight: 14, borderRight: '1px solid var(--col-border)' }}>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--col-text-dim)' }}>
              CASE:
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--col-accent)' }}>
                {activeCase.caseNumber}
              </span>
              <span style={{ fontSize: 11, color: 'var(--col-text-secondary)', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                Operation Synthetic Cobweb
              </span>
              <ChevronDown size={12} color="var(--col-text-muted)" />
            </div>
          </div>

          {/* Search Bar */}
          <div className="myc-search-bar">
            <Search size={13} color="var(--col-text-muted)" />
            <input
              type="text"
              placeholder="Search suspect aliases, BTC wallets, onion URLs, PGP..."
              value={globalSearchQuery}
              onChange={e => setGlobalSearch(e.target.value)}
            />
            <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--col-text-dim)', border: '1px solid var(--col-border)', padding: '1px 4px', borderRadius: 2 }}>
              ⌘K
            </span>
          </div>

          <div style={{ flex: 1 }} />

          {/* Evidence Telemetry & System Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--col-text-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span className="animate-pulse-accent" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--col-accent)' }} />
              <span style={{ color: 'var(--col-accent)', fontWeight: 600, fontSize: 10 }}>100% MERKLE HASHED</span>
            </div>
            <span>|</span>
            <span className="myc-badge myc-badge-warning" style={{ fontSize: 8 }}>
              ⛨ RESTRICTED // LAW ENFORCEMENT ONLY
            </span>
          </div>

          {/* Context Inspector Toggle Button */}
          <button
            className={`myc-btn ${isInspectorOpen ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
            style={{ fontSize: 11, padding: '4px 8px' }}
            onClick={() => setIsInspectorOpen(prev => !prev)}
            title="Toggle Right Context Inspector"
          >
            {isInspectorOpen ? <PanelRightClose size={13} /> : <PanelRightOpen size={13} />}
            Inspector
          </button>

          {/* Officer Profile Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingLeft: 8, borderLeft: '1px solid var(--col-border)' }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--col-bg-elevated)', border: '1px solid var(--col-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserCheck size={12} color="var(--col-accent)" />
            </div>
            <div style={{ fontSize: 10, lineHeight: 1.1 }}>
              <div style={{ fontWeight: 700, color: 'var(--col-text-primary)' }}>DC Inv. 1</div>
              <div style={{ color: 'var(--col-text-dim)', fontSize: 8 }}>Badge #842</div>
            </div>
          </div>
        </header>

        {/* Main Tri-Pane Content */}
        <div className="myc-main-container">
          <main className="myc-workspace">
            {children}
          </main>

          {/* Collapsible Right Context Inspector Drawer */}
          <RightContextInspector
            isOpen={isInspectorOpen}
            onClose={() => setIsInspectorOpen(false)}
            target={selectedInspectorTarget}
          />
        </div>
      </div>
    </div>
  );
}
