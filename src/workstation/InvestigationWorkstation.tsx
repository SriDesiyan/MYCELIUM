'use client';

/**
 * MYCELIUM — Investigation Workstation
 * ─────────────────────────────────────────────────────────────────────────────
 * Root spatial layout. Composes:
 *   - Full-screen 3D intelligence canvas (R3F)
 *   - Overlay UI panels (top bar, left rail, bottom dock, footer)
 *   - Sliding right inspector
 *   - Command palette
 *   - Module info overlays
 */

import React, { useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';

import TopTacticalBar from '@/panels/TopTacticalBar';
import LeftIntelligenceRail, { type WorkspaceMode } from '@/panels/LeftIntelligenceRail';
import RightInvestigatorInspector from '@/panels/RightInvestigatorInspector';
import BottomInvestigationDock from '@/panels/BottomInvestigationDock';
import FooterStatusStrip from '@/panels/FooterStatusStrip';
import CommandPalette from '@/panels/CommandPalette';
import ModuleInfoPanel from '@/panels/ModuleInfoPanel';

import { ORCHID47_NODES, type SceneNode3D } from '@/data/orchid47Scene';
import { useMYCELIUM } from '@/store/intelligence';
import { Network, RotateCcw, Maximize2, CornerUpLeft } from 'lucide-react';

// 3D scene — client only, no SSR
const IntelligenceGraphScene = dynamic(
  () => import('@/scenes/IntelligenceGraphScene'),
  {
    ssr: false,
    loading: () => (
      <div style={{
        width: '100%',
        height: '100%',
        background: '#05080d',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 12,
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        letterSpacing: '0.1em',
      }}>
        <div style={{
          width: 32,
          height: 32,
          border: '1px solid var(--sig-blue)',
          borderTop: '1px solid transparent',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }} />
        INITIALIZING INTELLIGENCE GRAPH...
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    ),
  }
);

// ─── Stage Map for footer ─────────────────────────────────────────────────────

const MODE_TO_STAGE: Record<WorkspaceMode, number> = {
  'graph':           5,
  'drug-ecosystem':  5,
  'temporal':        6,
  'evidence':        0,
  'entities':        4,
  'blockchain':      4,
  'darkweb':         0,
  'hypotheses':      7,
  'leads':           8,
  'cases':           11,
  'provenance':      10,
};

// ─── Selected Node HUD ────────────────────────────────────────────────────────

function NodeHUD({ node }: { node: SceneNode3D | null }) {
  if (!node) return null;
  return (
    <div className={`myc-node-hud ${node ? 'visible' : ''}`} style={{
      position: 'fixed',
      bottom: 'calc(var(--bar-bottom) + var(--bar-footer) + 10px)',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 20,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: 'rgba(7, 16, 26, 0.92)',
      border: '1px solid var(--border-mid)',
      borderRadius: 2,
      padding: '5px 14px',
      backdropFilter: 'blur(8px)',
      fontSize: 11,
      color: 'var(--text-secondary)',
      pointerEvents: 'none',
      fontFamily: 'var(--font-mono)',
      letterSpacing: '0.05em',
      boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
      animation: 'myc-fade-in 0.2s ease',
    }}>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--sig-blue-hi)', flexShrink: 0 }} />
      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{node.label}</span>
      <span style={{ color: 'var(--text-dim)' }}>—</span>
      <span style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{node.type.replace(/_/g, ' ')}</span>
    </div>
  );
}

// ─── Scene Controls ───────────────────────────────────────────────────────────

function SceneControls({
  activeMode,
  onReset,
  railCollapsed,
}: {
  activeMode: WorkspaceMode;
  onReset: () => void;
  railCollapsed: boolean;
}) {
  const leftOffset = railCollapsed
    ? 'calc(var(--rail-collapsed) + 14px)'
    : 'calc(var(--rail-width) + 14px)';

  return (
    <div
      className="myc-scene-controls"
      style={{ left: leftOffset }}
    >
      <button className="myc-scene-btn" onClick={onReset} title="Reset camera">
        <RotateCcw size={11} />
        <span>RESET VIEW</span>
      </button>
      <div style={{ width: 1, height: 18, background: 'var(--border-mid)', margin: '0 2px' }} />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: 4 }}>
        <Network size={10} />
        {ORCHID47_NODES.length} NODES · {activeMode === 'graph' ? 'DRAG TO ROTATE · SCROLL TO ZOOM' : activeMode.toUpperCase()}
      </span>
    </div>
  );
}

// ─── Main Workstation ─────────────────────────────────────────────────────────

export default function InvestigationWorkstation() {
  const [activeMode, setActiveMode] = useState<WorkspaceMode>('graph');
  const [selectedNode, setSelectedNode] = useState<SceneNode3D | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const { sidebarCollapsed, toggleSidebar } = useMYCELIUM();

  const handleNodeSelect = useCallback((node: SceneNode3D | null) => {
    setSelectedNode(node);
    setInspectorOpen(node !== null);
    if (node) setActiveMode('graph'); // Return to graph view on node selection
  }, []);

  const handleSelectById = useCallback((nodeId: string) => {
    const node = ORCHID47_NODES.find(n => n.id === nodeId);
    if (node) {
      setSelectedNode(node);
      setInspectorOpen(true);
      setActiveMode('graph');
    }
  }, []);

  const handleModeChange = useCallback((mode: WorkspaceMode) => {
    setActiveMode(mode);
    if (mode === 'graph' || mode === 'drug-ecosystem' || mode === 'temporal') {
      // Visual canvas modes — keep inspector if open
    } else {
      // Info overlay modes — close inspector
      setInspectorOpen(false);
      setSelectedNode(null);
    }
  }, []);

  const handleReset = useCallback(() => {
    setSelectedNode(null);
    setInspectorOpen(false);
    setResetKey(k => k + 1);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey) {
        if (e.key === 'g') { e.preventDefault(); setActiveMode('graph'); handleReset(); }
        if (e.key === 't') { e.preventDefault(); setActiveMode('temporal'); }
        if (e.key === 'e') { e.preventDefault(); setActiveMode('evidence'); }
        if (e.key === 'h') { e.preventDefault(); setActiveMode('hypotheses'); }
      }
      if (e.key === 'Escape') {
        setInspectorOpen(false);
        setSelectedNode(null);
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleReset]);

  const isGraphMode = activeMode === 'graph' || activeMode === 'drug-ecosystem' || activeMode === 'temporal';
  const showModuleOverlay = !isGraphMode;

  const gridCols = railCollapsed
    ? { gridTemplateColumns: 'var(--rail-collapsed) 1fr' }
    : { gridTemplateColumns: 'var(--rail-width) 1fr' };

  return (
    <div className="myc-workstation">
      {/* ── 3D Canvas — Full Screen Backdrop ── */}
      <div className="myc-canvas-backdrop">
        <IntelligenceGraphScene
          key={resetKey}
          selectedNodeId={selectedNode?.id ?? null}
          onNodeSelect={handleNodeSelect}
        />
      </div>

      {/* ── UI Overlay Layer ── */}
      <div
        className={`myc-ui-layer ${railCollapsed ? 'rail-collapsed' : ''}`}
        style={{
          ...gridCols,
          gridTemplateRows: 'var(--bar-top) 1fr var(--bar-bottom) var(--bar-footer)',
        }}
      >
        {/* Top Bar */}
        <TopTacticalBar onCommandPalette={() => setCommandOpen(true)} />

        {/* Left Rail */}
        <LeftIntelligenceRail
          activeMode={activeMode}
          onModeChange={handleModeChange}
          collapsed={railCollapsed}
          onToggleCollapse={() => setRailCollapsed(c => !c)}
        />

        {/* Main content area (rows 2–3, col 2) — transparent to 3D canvas */}
        <div
          style={{
            gridColumn: 2,
            gridRow: '2 / 4',
            position: 'relative',
            overflow: 'hidden',
            pointerEvents: showModuleOverlay ? 'auto' : 'none',
          }}
        >
          {/* Module info overlay */}
          {showModuleOverlay && (
            <ModuleInfoPanel mode={activeMode} />
          )}
        </div>

        {/* Bottom Dock */}
        <div style={{ gridColumn: '1 / -1', gridRow: 3, pointerEvents: 'auto' }}>
          <BottomInvestigationDock onSelectNode={handleSelectById} />
        </div>

        {/* Footer */}
        <FooterStatusStrip activeStage={MODE_TO_STAGE[activeMode]} />
      </div>

      {/* ── Right Inspector (fixed, outside grid) ── */}
      <RightInvestigatorInspector
        node={selectedNode}
        isOpen={inspectorOpen}
        onClose={() => { setInspectorOpen(false); setSelectedNode(null); }}
      />

      {/* ── Scene Controls (fixed position) ── */}
      <SceneControls
        activeMode={activeMode}
        onReset={handleReset}
        railCollapsed={railCollapsed}
      />

      {/* ── Node HUD ── */}
      <NodeHUD node={selectedNode} />

      {/* ── Command Palette ── */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onModeChange={handleModeChange}
        onSelectNode={handleSelectById}
      />
    </div>
  );
}
