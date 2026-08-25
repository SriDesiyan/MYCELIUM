'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import {
  Sparkles,
  Layers,
  Eye,
  AlertTriangle,
  RotateCcw,
  Network,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Info,
} from 'lucide-react';
import {
  KnowledgeGraphEngine,
  GraphNodeType,
  GraphEdgeType,
  type GranularGraphNode,
  type GranularGraphEdge,
} from '@/services/intelligence/knowledgeGraphEngine';

interface Props {
  onNodeSelect?: (node: GranularGraphNode) => void;
  selectedNodeId?: string | null;
  height?: number | string;
  force2D?: boolean;
}

const TYPE_HEX_COLORS: Record<GraphNodeType, number> = {
  [GraphNodeType.PERSON_UNKNOWN]: 0xa78bfa, // Purple
  [GraphNodeType.ALIAS]: 0x60a5fa,          // Blue
  [GraphNodeType.LISTING]: 0xff6b35,        // Orange
  [GraphNodeType.WALLET]: 0xf59e0b,         // Amber
  [GraphNodeType.TRANSACTION]: 0xfbbf24,    // Gold
  [GraphNodeType.CHANNEL]: 0x38bdf8,        // Sky
  [GraphNodeType.DOMAIN]: 0x4ade80,         // Green
  [GraphNodeType.INFRASTRUCTURE]: 0xf87171, // Red
  [GraphNodeType.EVIDENCE]: 0x00c08b,       // Intelligence Green
};

const TYPE_CSS_COLORS: Record<GraphNodeType, string> = {
  [GraphNodeType.PERSON_UNKNOWN]: '#a78bfa',
  [GraphNodeType.ALIAS]: '#60a5fa',
  [GraphNodeType.LISTING]: '#ff6b35',
  [GraphNodeType.WALLET]: '#f59e0b',
  [GraphNodeType.TRANSACTION]: '#fbbf24',
  [GraphNodeType.CHANNEL]: '#38bdf8',
  [GraphNodeType.DOMAIN]: '#4ade80',
  [GraphNodeType.INFRASTRUCTURE]: '#f87171',
  [GraphNodeType.EVIDENCE]: '#00c08b',
};

// Safe WebGL feature detection
function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl && gl instanceof WebGLRenderingContext);
  } catch {
    return false;
  }
}

/**
 * High-fidelity 2D Topological Fallback Component
 * Rendered when WebGL is unavailable, fails to initialize, or when 2D mode is toggled.
 */
function Topological2DFallback({
  nodes,
  edges,
  selectedNodeId,
  hoveredNode,
  setHoveredNode,
  onNodeSelect,
  height,
}: {
  nodes: GranularGraphNode[];
  edges: GranularGraphEdge[];
  selectedNodeId?: string | null;
  hoveredNode: GranularGraphNode | null;
  setHoveredNode: (node: GranularGraphNode | null) => void;
  onNodeSelect?: (node: GranularGraphNode) => void;
  height: number | string;
}) {
  // Normalize node coordinates to standard viewBox 0 0 900 500
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: 'var(--col-bg-surface)', overflow: 'hidden' }}>
      <svg
        viewBox="0 0 900 500"
        style={{ width: '100%', height: '100%', display: 'block' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="topo-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00c08b" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#070c14" stopOpacity="0" />
          </radialGradient>
          <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ambient Center Glow */}
        <circle cx="450" cy="250" r="280" fill="url(#topo-glow)" />

        {/* Grid Lines */}
        <g stroke="rgba(29, 48, 71, 0.4)" strokeWidth="1" strokeDasharray="4 4">
          <line x1="100" y1="250" x2="800" y2="250" />
          <line x1="450" y1="50" x2="450" y2="450" />
          <circle cx="450" cy="250" r="140" fill="none" />
          <circle cx="450" cy="250" r="240" fill="none" />
        </g>

        {/* Relational Edges */}
        <g className="topo-edges">
          {edges.map((edge) => {
            const src = nodes.find((n) => n.id === edge.source);
            const tgt = nodes.find((n) => n.id === edge.target);
            if (!src || !tgt) return null;

            const isHighlighted =
              hoveredNode && (hoveredNode.id === edge.source || hoveredNode.id === edge.target);

            return (
              <g key={edge.id}>
                <line
                  x1={src.x}
                  y1={src.y}
                  x2={tgt.x}
                  y2={tgt.y}
                  stroke={isHighlighted ? '#00c08b' : '#38bdf8'}
                  strokeWidth={isHighlighted ? 2.5 : 1.2}
                  strokeOpacity={isHighlighted ? 0.9 : 0.35 + edge.strength * 0.3}
                  strokeDasharray={edge.relationshipType === GraphEdgeType.POSSIBLE_ASSOCIATION ? '5,5' : undefined}
                />
                {/* Edge relationship label on midpoint */}
                <text
                  x={(src.x + tgt.x) / 2}
                  y={(src.y + tgt.y) / 2 - 4}
                  fill={isHighlighted ? '#38bdf8' : '#64748b'}
                  fontSize="8"
                  fontFamily="var(--font-mono)"
                  textAnchor="middle"
                >
                  {(edge.label || edge.relationshipType).replace(/_/g, ' ')}
                </text>
              </g>
            );
          })}
        </g>

        {/* Nodes */}
        <g className="topo-nodes">
          {nodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const isHovered = hoveredNode?.id === node.id;
            const color = TYPE_CSS_COLORS[node.type] || '#00c08b';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => onNodeSelect && onNodeSelect(node)}
              >
                {/* Outer halo / ring */}
                {(isHovered || isSelected) && (
                  <circle
                    r="24"
                    fill="none"
                    stroke={color}
                    strokeWidth="1.5"
                    strokeOpacity="0.8"
                    strokeDasharray="4 2"
                    className="animate-spin-slow"
                  />
                )}

                {/* Node outer circle */}
                <circle
                  r={isSelected ? 16 : isHovered ? 14 : 11}
                  fill="var(--col-bg-elevated)"
                  stroke={color}
                  strokeWidth={isSelected ? 3 : 2}
                  filter={isHovered ? 'url(#glow-filter)' : undefined}
                />

                {/* Inner Core */}
                <circle r={isSelected ? 8 : 5} fill={color} />

                {/* Node Label */}
                <text
                  y="22"
                  fill="var(--col-text-primary)"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                  textAnchor="middle"
                >
                  {node.label}
                </text>
                <text
                  y="32"
                  fill="var(--col-text-muted)"
                  fontSize="8"
                  fontFamily="var(--font-mono)"
                  textAnchor="middle"
                >
                  {node.type} · {Math.round(node.confidence * 100)}%
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

export default function EvidenceConstellation3D({
  onNodeSelect,
  selectedNodeId,
  height = 360,
  force2D = false,
}: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<GranularGraphNode | null>(null);
  const [webGLSupported, setWebGLSupported] = useState<boolean>(true);
  const [use2DMode, setUse2DMode] = useState<boolean>(force2D);

  const { nodes, edges } = useMemo(() => KnowledgeGraphEngine.getFullDemoGraph(), []);

  // Check client-side WebGL support upon mounting
  useEffect(() => {
    const isSupported = checkWebGLSupport();
    setWebGLSupported(isSupported);
    if (!isSupported) {
      setUse2DMode(true);
    }
  }, []);

  // Three.js 3D WebGL Canvas lifecycle
  useEffect(() => {
    if (use2DMode || !webGLSupported || !mountRef.current) return;

    const container = mountRef.current;
    let renderer: THREE.WebGLRenderer | null = null;
    let animationId: number;

    try {
      const width = container.clientWidth || 600;
      const heightPx = typeof height === 'number' ? height : container.clientHeight || 360;

      // Scene & Camera
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x070c14, 0.0018);

      const camera = new THREE.PerspectiveCamera(45, width / heightPx, 1, 1000);
      camera.position.set(0, 0, 380);

      // Safe Renderer Initialization
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, heightPx);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x070c14, 0.0);

      // Handle WebGL context loss gracefully
      renderer.domElement.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        setWebGLSupported(false);
        setUse2DMode(true);
      });

      container.appendChild(renderer.domElement);

      // Build 3D Entities
      const nodeObjects: {
        mesh: THREE.Mesh;
        halo: THREE.Mesh;
        data: GranularGraphNode;
        pos: THREE.Vector3;
      }[] = [];
      const nodeGroup = new THREE.Group();
      scene.add(nodeGroup);

      nodes.forEach((node, idx) => {
        const x = (node.x - 450) * 0.55;
        const y = -(node.y - 250) * 0.55;
        const z = ((idx % 3) - 1) * 45;
        const pos = new THREE.Vector3(x, y, z);

        const colorHex = TYPE_HEX_COLORS[node.type] || 0x00c08b;

        // Core Node Sphere
        const geometry = new THREE.SphereGeometry(6.5, 16, 16);
        const material = new THREE.MeshBasicMaterial({ color: colorHex });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.copy(pos);
        (mesh as any).userData = { nodeData: node };

        // Glowing Outer Halo
        const haloGeo = new THREE.SphereGeometry(9, 12, 12);
        const haloMat = new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.25,
          wireframe: true,
        });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.copy(pos);

        nodeGroup.add(mesh);
        nodeGroup.add(halo);
        nodeObjects.push({ mesh, halo, data: node, pos });
      });

      // Relational Connection Lines
      const linesGroup = new THREE.Group();
      scene.add(linesGroup);

      edges.forEach((edge) => {
        const srcNode = nodeObjects.find((n) => n.data.id === edge.source);
        const tgtNode = nodeObjects.find((n) => n.data.id === edge.target);

        if (srcNode && tgtNode) {
          const points = [srcNode.pos, tgtNode.pos];
          const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
          const lineMat = new THREE.LineBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.35 + edge.strength * 0.35,
          });
          const line = new THREE.Line(lineGeo, lineMat);
          linesGroup.add(line);
        }
      });

      // Background Starfield
      const particleCount = 120;
      const particleGeo = new THREE.BufferGeometry();
      const particlePositions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        particlePositions[i] = (Math.random() - 0.5) * 600;
        particlePositions[i + 1] = (Math.random() - 0.5) * 600;
        particlePositions[i + 2] = (Math.random() - 0.5) * 400;
      }
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x1d3047,
        size: 2,
        transparent: true,
        opacity: 0.5,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Raycaster & Interactivity
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();
      let isMouseDown = false;
      let prevMouseX = 0;
      let prevMouseY = 0;

      const handleMouseMove = (event: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / heightPx) * 2 + 1;

        if (isMouseDown) {
          const deltaX = event.clientX - prevMouseX;
          const deltaY = event.clientY - prevMouseY;
          nodeGroup.rotation.y += deltaX * 0.005;
          linesGroup.rotation.y += deltaX * 0.005;
          nodeGroup.rotation.x += deltaY * 0.005;
          linesGroup.rotation.x += deltaY * 0.005;
          prevMouseX = event.clientX;
          prevMouseY = event.clientY;
        }

        raycaster.setFromCamera(mouse, camera);
        const meshes = nodeObjects.map((n) => n.mesh);
        const intersects = raycaster.intersectObjects(meshes);

        if (intersects.length > 0) {
          const targetNode = (intersects[0].object as any).userData?.nodeData;
          if (targetNode) {
            setHoveredNode(targetNode);
            container.style.cursor = 'pointer';
          }
        } else {
          setHoveredNode(null);
          container.style.cursor = isMouseDown ? 'grabbing' : 'grab';
        }
      };

      const handleMouseDown = (event: MouseEvent) => {
        isMouseDown = true;
        prevMouseX = event.clientX;
        prevMouseY = event.clientY;
        container.style.cursor = 'grabbing';
      };

      const handleMouseUp = () => {
        isMouseDown = false;
        container.style.cursor = 'grab';
      };

      const handleClick = () => {
        raycaster.setFromCamera(mouse, camera);
        const meshes = nodeObjects.map((n) => n.mesh);
        const intersects = raycaster.intersectObjects(meshes);

        if (intersects.length > 0) {
          const targetNode = (intersects[0].object as any).userData?.nodeData;
          if (targetNode && onNodeSelect) {
            onNodeSelect(targetNode);
          }
        }
      };

      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mouseup', handleMouseUp);
      container.addEventListener('click', handleClick);

      // Render Loop
      let clock = 0;
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        clock += 0.01;

        if (!isMouseDown) {
          nodeGroup.rotation.y = Math.sin(clock * 0.2) * 0.1;
          linesGroup.rotation.y = Math.sin(clock * 0.2) * 0.1;
        }

        nodeObjects.forEach((n, i) => {
          const scale = 1 + Math.sin(clock * 2 + i) * 0.15;
          n.halo.scale.set(scale, scale, scale);
        });

        if (renderer) renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animationId);
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mouseup', handleMouseUp);
        container.removeEventListener('click', handleClick);

        if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        if (renderer) {
          renderer.dispose();
        }
      };
    } catch (err) {
      console.warn('Three.js initialization failed, falling back to 2D topological view:', err);
      setWebGLSupported(false);
      setUse2DMode(true);
    }
  }, [use2DMode, webGLSupported, height, nodes, edges, onNodeSelect]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        background: 'var(--col-bg-surface)',
        borderRadius: 4,
        overflow: 'hidden',
        border: '1px solid var(--col-border)',
      }}
    >
      {/* View Mode: 3D WebGL vs 2D Fallback */}
      {!use2DMode && webGLSupported ? (
        <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />
      ) : (
        <Topological2DFallback
          nodes={nodes}
          edges={edges}
          selectedNodeId={selectedNodeId}
          hoveredNode={hoveredNode}
          setHoveredNode={setHoveredNode}
          onNodeSelect={onNodeSelect}
          height={height}
        />
      )}

      {/* Top Left Status & Mode Controls */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 12,
          display: 'flex',
          gap: 6,
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <span className="myc-badge myc-badge-accent" style={{ fontSize: 9 }}>
          <Sparkles size={11} /> {!use2DMode && webGLSupported ? '3D Living Constellation' : '2D Schematic Topology'}
        </span>
        {webGLSupported && (
          <button
            className="myc-btn myc-btn-ghost"
            style={{ fontSize: 9, padding: '1px 6px', height: 20 }}
            onClick={() => setUse2DMode((prev) => !prev)}
            title="Toggle between 3D WebGL Constellation and 2D Topological Canvas"
          >
            Switch to {!use2DMode ? '2D Schematic' : '3D WebGL'}
          </button>
        )}
      </div>

      {/* Top Right Help / Node Legend */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          right: 12,
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <span style={{ fontSize: 9, color: 'var(--col-text-muted)', fontFamily: 'var(--font-mono)' }}>
          {!use2DMode && webGLSupported ? 'Drag to Orbit · Click to Inspect' : 'Hover / Click Node to Inspect'}
        </span>
      </div>

      {/* Hovered Node Tooltip Overlay */}
      {hoveredNode && (
        <div
          style={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            background: 'rgba(11, 19, 32, 0.94)',
            backdropFilter: 'blur(8px)',
            border: `1px solid ${TYPE_CSS_COLORS[hoveredNode.type] || 'var(--col-accent)'}`,
            borderRadius: 4,
            padding: '8px 12px',
            pointerEvents: 'none',
            zIndex: 30,
            maxWidth: 290,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
            <span
              className="myc-badge"
              style={{
                fontSize: 8,
                background: 'rgba(29, 48, 71, 0.6)',
                color: TYPE_CSS_COLORS[hoveredNode.type] || 'var(--col-accent)',
                borderColor: TYPE_CSS_COLORS[hoveredNode.type] || 'var(--col-accent)',
              }}
            >
              {hoveredNode.type}
            </span>
            <span style={{ fontSize: 9, color: 'var(--col-accent)', fontFamily: 'var(--font-mono)' }}>
              {Math.round(hoveredNode.confidence * 100)}% Confidence
            </span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--col-text-primary)' }}>
            {hoveredNode.label}
          </div>
          <div style={{ fontSize: 10, color: 'var(--col-text-muted)' }}>
            {hoveredNode.sublabel}
          </div>
        </div>
      )}
    </div>
  );
}
