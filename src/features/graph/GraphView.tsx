'use client';

import React, { useState } from 'react';
import {
  Network, Filter, Search, Layers, RefreshCw,
  Maximize2, Eye, ShieldAlert, Cpu, Sparkles, Activity,
  Database, User, Key, ShoppingBag, Bitcoin, MessageSquare,
  Globe, Server, Smartphone, CheckCircle2, Clock, HelpCircle
} from 'lucide-react';
import { useMYCELIUM } from '@/store/intelligence';
import { KnowledgeGraphEngine, GraphNodeType, GraphEdgeType, type GranularGraphNode, type GranularGraphEdge } from '@/services/intelligence/knowledgeGraphEngine';
import { formatTimestamp } from '@/lib/utils';

const TYPE_COLORS: Record<GraphNodeType, string> = {
  [GraphNodeType.PERSON_UNKNOWN]: '#a78bfa',
  [GraphNodeType.ALIAS]: '#60a5fa',
  [GraphNodeType.LISTING]: '#ff6b35',
  [GraphNodeType.WALLET]: '#f5c518',
  [GraphNodeType.TRANSACTION]: '#fbbf24',
  [GraphNodeType.CHANNEL]: '#38bdf8',
  [GraphNodeType.DOMAIN]: '#4ade80',
  [GraphNodeType.INFRASTRUCTURE]: '#f87171',
  [GraphNodeType.EVIDENCE]: '#00d4aa',
};

const TYPE_ICONS: Record<GraphNodeType, React.ElementType> = {
  [GraphNodeType.PERSON_UNKNOWN]: User,
  [GraphNodeType.ALIAS]: Key,
  [GraphNodeType.LISTING]: ShoppingBag,
  [GraphNodeType.WALLET]: Bitcoin,
  [GraphNodeType.TRANSACTION]: Bitcoin,
  [GraphNodeType.CHANNEL]: MessageSquare,
  [GraphNodeType.DOMAIN]: Globe,
  [GraphNodeType.INFRASTRUCTURE]: Server,
  [GraphNodeType.EVIDENCE]: Smartphone,
};

export default function GraphView() {
  const fullGraph = KnowledgeGraphEngine.getFullDemoGraph();
  const [nodes] = useState<GranularGraphNode[]>(fullGraph.nodes);
  const [edges] = useState<GranularGraphEdge[]>(fullGraph.edges);

  const [selectedNode, setSelectedNode] = useState<GranularGraphNode | null>(fullGraph.nodes[0]);
  const [selectedEdge, setSelectedEdge] = useState<GranularGraphEdge | null>(null);
  const [filterType, setFilterType] = useState<string>('ALL');

  const filteredNodes = filterType === 'ALL' ? nodes : nodes.filter(n => n.type === filterType);

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1400, margin: '0 auto', height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--col-text-primary)', margin: 0 }}>
              Multi-Relational Knowledge Graph
            </h1>
            <span className="myc-badge myc-badge-accent">9 Node Types · 9 Forensic Edge Types</span>
          </div>
          <p style={{ fontSize: 11, color: 'var(--col-text-muted)', margin: 0 }}>
            Topological intelligence with cryptographic evidence grounding and explicit alternative interpretations on every edge.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ display: 'flex', gap: 4 }}>
            <button
              className={`myc-btn ${filterType === 'ALL' ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
              style={{ fontSize: 10, padding: '3px 8px' }}
              onClick={() => setFilterType('ALL')}
            >
              All Types
            </button>
            <button
              className={`myc-btn ${filterType === GraphNodeType.PERSON_UNKNOWN ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
              style={{ fontSize: 10, padding: '3px 8px' }}
              onClick={() => setFilterType(GraphNodeType.PERSON_UNKNOWN)}
            >
              Entities
            </button>
            <button
              className={`myc-btn ${filterType === GraphNodeType.WALLET ? 'myc-btn-primary' : 'myc-btn-ghost'}`}
              style={{ fontSize: 10, padding: '3px 8px' }}
              onClick={() => setFilterType(GraphNodeType.WALLET)}
            >
              Wallets
            </button>
          </div>
          <button className="myc-btn myc-btn-primary" style={{ fontSize: 11 }}>
            <Sparkles size={13} /> Compute Centrality
          </button>
        </div>
      </div>

      {/* Main Canvas & Inspector */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 380px', gap: 16, minHeight: 0 }}>
        {/* SVG Graph Canvas */}
        <div className="myc-card" style={{ position: 'relative', overflow: 'hidden', padding: 0, background: 'var(--col-bg-surface)', border: '1px solid var(--col-border)' }}>
          {/* Controls Overlay */}
          <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6, zIndex: 10 }}>
            <span className="myc-badge myc-badge-neutral" style={{ fontSize: 10 }}>Mode: Forensic Inspection</span>
            <span className="myc-badge myc-badge-accent" style={{ fontSize: 10 }}>{filteredNodes.length} Nodes Rendered</span>
          </div>

          <svg style={{ width: '100%', height: '100%', cursor: 'grab' }}>
            <defs>
              <pattern id="grid-pattern" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(30, 49, 72, 0.4)" strokeWidth="0.5" />
              </pattern>
            </defs>

            <rect width="100%" height="100%" fill="url(#grid-pattern)" />

            {/* Edges */}
            {edges.map((edge) => {
              const src = nodes.find(n => n.id === edge.source);
              const tgt = nodes.find(n => n.id === edge.target);
              if (!src || !tgt) return null;

              const isSelected = selectedEdge?.id === edge.id;

              return (
                <g
                  key={edge.id}
                  onClick={() => { setSelectedEdge(edge); setSelectedNode(null); }}
                  style={{ cursor: 'pointer' }}
                >
                  <line
                    x1={src.x}
                    y1={src.y}
                    x2={tgt.x}
                    y2={tgt.y}
                    stroke={isSelected ? 'var(--col-accent)' : 'rgba(107, 124, 147, 0.45)'}
                    strokeWidth={isSelected ? 3.5 : Math.max(1.5, edge.strength * 2.5)}
                    strokeDasharray={edge.relationshipType === GraphEdgeType.POSSIBLE_ASSOCIATION ? '4 4' : undefined}
                  />
                  {/* Edge Label */}
                  <text
                    x={(src.x + tgt.x) / 2}
                    y={(src.y + tgt.y) / 2 - 4}
                    fill={isSelected ? 'var(--col-accent)' : 'var(--col-text-muted)'}
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    textAnchor="middle"
                  >
                    {edge.relationshipType} ({Math.round(edge.strength * 100)}%)
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {filteredNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const color = TYPE_COLORS[node.type] || '#fff';

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => { setSelectedNode(node); setSelectedEdge(null); }}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && (
                    <circle r="26" fill="none" stroke={color} strokeWidth="2" opacity="0.5" className="animate-pulse-accent" />
                  )}
                  <circle
                    r="18"
                    fill="var(--col-bg-card)"
                    stroke={color}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <circle r="6" fill={color} />

                  <text
                    y="30"
                    textAnchor="middle"
                    fill="var(--col-text-primary)"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--font-sans)"
                  >
                    {node.label}
                  </text>
                  <text
                    y="42"
                    textAnchor="middle"
                    fill="var(--col-text-muted)"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    {node.type} · {Math.round(node.confidence * 100)}%
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Inspector Panel */}
        <div className="myc-card" style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto' }}>
          <div className="myc-section-header">
            <div className="myc-section-title">
              <Activity size={15} color="var(--col-accent)" />
              Forensic Inspector & Alternative Interpretations
            </div>
          </div>

          {selectedNode ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="myc-badge myc-badge-accent">{selectedNode.type}</span>
                <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--col-text-muted)' }}>
                  {selectedNode.id}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--col-text-primary)', margin: '0 0 2px 0' }}>
                  {selectedNode.label}
                </h3>
                <div style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>{selectedNode.sublabel}</div>
              </div>

              <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
                <div style={{ fontSize: 11, color: 'var(--col-text-secondary)', marginBottom: 4 }}>
                  Confidence Score: <strong style={{ color: 'var(--col-accent)' }}>{Math.round(selectedNode.confidence * 100)}%</strong>
                </div>
                <div style={{ fontSize: 11, color: 'var(--col-text-secondary)' }}>
                  Verification Status: <strong style={{ color: selectedNode.isVerified ? 'var(--col-accent)' : 'var(--col-medium)' }}>{selectedNode.isVerified ? '✓ Verified Exhibit' : '🔍 Probabilistic Link'}</strong>
                </div>
              </div>

              {/* Connected Relationships */}
              <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>
                  Connected Relationships
                </div>
                {edges
                  .filter(e => e.source === selectedNode.id || e.target === selectedNode.id)
                  .map(e => (
                    <div key={e.id} style={{ fontSize: 11, padding: '4px 0', borderBottom: '1px solid var(--col-border-subtle)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, color: 'var(--col-text-primary)' }}>
                        <span>{e.relationshipType}</span>
                        <span style={{ color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>{Math.round(e.strength * 100)}%</span>
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--col-high)', fontStyle: 'italic', marginTop: 2 }}>
                        Alt: {e.alternativeInterpretation}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ) : selectedEdge ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="myc-badge myc-badge-accent">{selectedEdge.relationshipType}</span>
                <span style={{ fontSize: 11, color: 'var(--col-accent)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                  Strength: {Math.round(selectedEdge.strength * 100)}%
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--col-text-primary)', margin: '0 0 4px 0' }}>
                  {selectedEdge.source} ➔ {selectedEdge.target}
                </h3>
                <div style={{ fontSize: 11, color: 'var(--col-text-muted)' }}>
                  Temporal Context: {selectedEdge.temporalContext.description}
                </div>
              </div>

              {/* Evidence References */}
              <div style={{ padding: 10, background: 'var(--col-bg-elevated)', borderRadius: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-accent)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Database size={12} /> Grounding Evidence Exhibits:
                </div>
                <div style={{ fontSize: 11, color: 'var(--col-text-primary)', fontFamily: 'var(--font-mono)' }}>
                  {selectedEdge.evidenceReferences.join(', ')}
                </div>
              </div>

              {/* Explicit Alternative Interpretation */}
              <div style={{ padding: 12, background: 'rgba(255,107,53,0.06)', border: '1px solid rgba(255,107,53,0.25)', borderRadius: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--col-high)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <HelpCircle size={13} /> Mandatory Alternative Interpretation:
                </div>
                <p style={{ margin: 0, fontSize: 11, color: 'var(--col-text-secondary)', lineHeight: 1.5 }}>
                  "{selectedEdge.alternativeInterpretation}"
                </p>
              </div>
            </div>
          ) : (
            <div style={{ fontSize: 12, color: 'var(--col-text-muted)', textAlign: 'center', marginTop: 40 }}>
              Click any node or relationship link to inspect evidence references and alternative interpretations.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
