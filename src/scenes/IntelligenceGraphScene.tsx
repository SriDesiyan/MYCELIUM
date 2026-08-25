'use client';

/**
 * MYCELIUM — Pure Native Three.js Spatial Intelligence Canvas
 * ─────────────────────────────────────────────────────────────────────────────
 * High-performance 3D evidence network visualization built directly with Three.js.
 * Zero external React-Three-Fiber reconciler conflicts on React 19 / Next.js 16.
 * 100% Vercel production ready with automatic 2D topological fallback.
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  ORCHID47_NODES,
  ORCHID47_EDGES,
  type SceneNode3D,
  type SceneNodeType,
} from '@/data/orchid47Scene';

// ─── Visual Configuration ────────────────────────────────────────────────────

const NODE_CONFIG: Record<
  SceneNodeType,
  { color: number; emissive: number; scale: number; label: string }
> = {
  PERSON_UNKNOWN: { color: 0xa78bfa, emissive: 0x5b21b6, scale: 1.6, label: 'Person / Unknown' },
  ALIAS:          { color: 0x38bdf8, emissive: 0x0284c7, scale: 1.0, label: 'Alias' },
  VENDOR_ACCOUNT: { color: 0xf07030, emissive: 0xc2410c, scale: 1.3, label: 'Vendor' },
  DRUG_LISTING:   { color: 0xf59e0b, emissive: 0xb45309, scale: 0.9, label: 'Listing' },
  WALLET:         { color: 0xfbbf24, emissive: 0xd97706, scale: 1.1, label: 'Wallet' },
  TRANSACTION:    { color: 0xfde68a, emissive: 0xca8a04, scale: 0.75, label: 'Transaction' },
  CHANNEL:        { color: 0x67e8f9, emissive: 0x0891b2, scale: 1.0, label: 'Channel' },
  DOMAIN:         { color: 0x4ade80, emissive: 0x15803d, scale: 0.9, label: 'Domain' },
  ONION_SERVICE:  { color: 0x818cf8, emissive: 0x4338ca, scale: 1.1, label: 'Onion Service' },
  INFRASTRUCTURE: { color: 0xf87171, emissive: 0xb91c1c, scale: 0.85, label: 'Infrastructure' },
  EVIDENCE:       { color: 0x00cc90, emissive: 0x008f66, scale: 1.2, label: 'Evidence' },
};

const SIGNAL_COLORS: Record<string, number> = {
  DIRECT:        0x00cc90,
  RELATIONAL:    0x38bdf8,
  BEHAVIORAL:    0xa78bfa,
  CONTEXTUAL:    0xf59e0b,
  CONTRADICTORY: 0xf87171,
};

function createNodeGeometry(type: SceneNodeType, scale: number): THREE.BufferGeometry {
  switch (type) {
    case 'PERSON_UNKNOWN': return new THREE.IcosahedronGeometry(2.4 * scale, 0);
    case 'ALIAS':          return new THREE.OctahedronGeometry(1.8 * scale, 0);
    case 'VENDOR_ACCOUNT': return new THREE.DodecahedronGeometry(2.0 * scale, 0);
    case 'DRUG_LISTING':   return new THREE.BoxGeometry(2.8 * scale, 0.6 * scale, 2.2 * scale);
    case 'WALLET':         return new THREE.CylinderGeometry(1.6 * scale, 1.6 * scale, 0.9 * scale, 8);
    case 'TRANSACTION':    return new THREE.ConeGeometry(1.2 * scale, 2.2 * scale, 6);
    case 'CHANNEL':        return new THREE.TorusGeometry(1.5 * scale, 0.45 * scale, 8, 20);
    case 'DOMAIN':         return new THREE.SphereGeometry(1.7 * scale, 8, 6);
    case 'ONION_SERVICE':  return new THREE.SphereGeometry(1.8 * scale, 6, 5);
    case 'INFRASTRUCTURE': return new THREE.TetrahedronGeometry(2.0 * scale, 0);
    case 'EVIDENCE':       return new THREE.BoxGeometry(3.0 * scale, 0.2 * scale, 3.6 * scale);
    default:               return new THREE.SphereGeometry(1.8 * scale, 10, 8);
  }
}

interface IntelligenceGraphSceneProps {
  selectedNodeId: string | null;
  onNodeSelect: (node: SceneNode3D | null) => void;
}

export default function IntelligenceGraphScene({
  selectedNodeId,
  onNodeSelect,
}: IntelligenceGraphSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGLError, setHasWebGLError] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<SceneNode3D | null>(null);

  // References for live updates
  const selectedNodeIdRef = useRef(selectedNodeId);
  selectedNodeIdRef.current = selectedNodeId;

  const onNodeSelectRef = useRef(onNodeSelect);
  onNodeSelectRef.current = onNodeSelect;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;

    // 1. Initialize Scene, Camera & Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05080d, 0.0035);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.5,
      1000
    );
    camera.position.set(0, 30, 160);

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x05080d, 1);
      container.appendChild(renderer.domElement);
    } catch (err) {
      console.warn('WebGL initialization failed, falling back to 2D topological view:', err);
      setHasWebGLError(true);
      return;
    }

    // 2. Tactical Atmosphere & Lighting
    const ambientLight = new THREE.AmbientLight(0x0f243c, 1.2);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    mainLight.position.set(50, 80, 50);
    scene.add(mainLight);

    const cyanLight = new THREE.PointLight(0x00cc90, 2, 200, 1.5);
    cyanLight.position.set(-60, 40, -40);
    scene.add(cyanLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 1.8, 180, 1.5);
    amberLight.position.set(60, -30, 40);
    scene.add(amberLight);

    // Ground tactical grid
    const grid = new THREE.GridHelper(300, 30, 0x0e2a48, 0x09192c);
    grid.position.y = -35;
    scene.add(grid);

    // Starfield particles
    const starCount = 350;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3 + 0] = (Math.random() - 0.5) * 500;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 500;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 400;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x1e3a5f,
      size: 1.0,
      transparent: true,
      opacity: 0.5,
    });
    const starfield = new THREE.Points(starGeo, starMat);
    scene.add(starfield);

    // 3. Construct 3D Node Meshes
    const nodeMeshes: { mesh: THREE.Mesh; node: SceneNode3D; rotSpeed: number }[] = [];
    const nodeMeshMap = new Map<string, THREE.Mesh>();

    ORCHID47_NODES.forEach((node) => {
      const cfg = NODE_CONFIG[node.type];
      const geo = createNodeGeometry(node.type, 1.0);
      const isWire = node.type === 'DOMAIN';
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.emissive,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.85,
        roughness: 0.35,
        metalness: 0.25,
        wireframe: isWire,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(node.x, node.y, node.z);
      mesh.userData = { nodeId: node.id, node };
      scene.add(mesh);

      nodeMeshes.push({
        mesh,
        node,
        rotSpeed: 0.12 + Math.random() * 0.08,
      });
      nodeMeshMap.set(node.id, mesh);
    });

    // 4. Construct Edges & Particle Flows
    const edgeLines: { edge: (typeof ORCHID47_EDGES)[0]; line: THREE.Line; mat: THREE.LineBasicMaterial }[] = [];
    const particles: { mesh: THREE.Mesh; src: THREE.Vector3; tgt: THREE.Vector3; speed: number; offset: number }[] = [];

    const pGeo = new THREE.SphereGeometry(0.35, 5, 5);

    ORCHID47_EDGES.forEach((edge, eIdx) => {
      const src = ORCHID47_NODES.find((n) => n.id === edge.source);
      const tgt = ORCHID47_NODES.find((n) => n.id === edge.target);
      if (!src || !tgt) return;

      const p1 = new THREE.Vector3(src.x, src.y, src.z);
      const p2 = new THREE.Vector3(tgt.x, tgt.y, tgt.z);
      const lGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const col = SIGNAL_COLORS[edge.signal] || 0x38bdf8;
      const lMat = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: edge.strength * 0.35,
      });

      const line = new THREE.Line(lGeo, lMat);
      scene.add(line);
      edgeLines.push({ edge, line, mat: lMat });

      // Add edge particles
      const pCount = Math.max(1, Math.round(edge.strength * 3));
      for (let i = 0; i < pCount; i++) {
        const pMat = new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: 0.9,
        });
        const pMesh = new THREE.Mesh(pGeo, pMat);
        scene.add(pMesh);
        particles.push({
          mesh: pMesh,
          src: p1,
          tgt: p2,
          speed: edge.particleSpeed * 0.35,
          offset: (i / pCount) + (eIdx * 0.1),
        });
      }
    });

    // 5. Controls & Interaction State
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let spherical = { radius: 170, theta: 0, phi: Math.PI / 2.3 };
    let targetLookAt = new THREE.Vector3(0, 0, 0);
    let currentLookAt = new THREE.Vector3(0, 0, 0);

    const updateCameraFromSpherical = () => {
      camera.position.x = currentLookAt.x + spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
      camera.position.y = currentLookAt.y + spherical.radius * Math.cos(spherical.phi);
      camera.position.z = currentLookAt.z + spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
      camera.lookAt(currentLookAt);
    };
    updateCameraFromSpherical();

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;

        spherical.theta -= deltaX * 0.006;
        spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, spherical.phi - deltaY * 0.006));
      } else {
        // Raycast for hover
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(nodeMeshes.map((n) => n.mesh));
        if (intersects.length > 0) {
          const hitNode = intersects[0].object.userData.node as SceneNode3D;
          setHoveredNode(hitNode);
          container.style.cursor = 'pointer';
        } else {
          setHoveredNode(null);
          container.style.cursor = 'default';
        }
      }
    };

    const onPointerUp = (e: MouseEvent) => {
      if (Math.abs(e.clientX - prevMouseX) < 4 && Math.abs(e.clientY - prevMouseY) < 4) {
        // Click action
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(nodeMeshes.map((n) => n.mesh));
        if (intersects.length > 0) {
          const hitNode = intersects[0].object.userData.node as SceneNode3D;
          onNodeSelectRef.current(selectedNodeIdRef.current === hitNode.id ? null : hitNode);
        } else {
          onNodeSelectRef.current(null);
        }
      }
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      spherical.radius = Math.max(40, Math.min(320, spherical.radius + e.deltaY * 0.15));
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    // Resize handler
    const onResize = () => {
      if (!container || !renderer) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    // 6. Main Animation Loop
    let lastTime = performance.now();
    const startTime = performance.now();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const delta = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Camera lerp towards target
      const selId = selectedNodeIdRef.current;
      if (selId) {
        const selMesh = nodeMeshMap.get(selId);
        if (selMesh) {
          targetLookAt.copy(selMesh.position);
          spherical.radius = THREE.MathUtils.lerp(spherical.radius, 75, delta * 2.0);
        }
      } else {
        targetLookAt.set(0, 0, 0);
      }
      currentLookAt.lerp(targetLookAt, delta * 3.0);
      updateCameraFromSpherical();

      // Starfield slow drift
      starfield.rotation.y += delta * 0.01;

      // Animate node meshes
      nodeMeshes.forEach(({ mesh, node, rotSpeed }) => {
        mesh.rotation.y += delta * rotSpeed;
        mesh.rotation.x += delta * 0.03;

        const isSelected = node.id === selId;
        const isConnected =
          selId === null ||
          isSelected ||
          ORCHID47_EDGES.some(
            (e) =>
              (e.source === selId && e.target === node.id) ||
              (e.target === selId && e.source === node.id)
          );

        const targetScale = isSelected ? 1.45 : isConnected ? 1.0 : 0.75;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5.0);

        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.opacity = isSelected ? 1.0 : isConnected ? 0.8 : 0.15;
        mat.emissiveIntensity = isSelected ? 2.2 : isConnected ? 0.6 : 0.1;
      });

      // Animate edge lines
      edgeLines.forEach(({ edge, mat }) => {
        const isEdgeConnected =
          selId === null ||
          edge.source === selId ||
          edge.target === selId;

        mat.opacity = isEdgeConnected
          ? (edge.signal === 'CONTRADICTORY' ? 0.95 : Math.max(0.4, edge.strength * 0.8))
          : 0.06;
      });

      // Animate edge particle flows
      particles.forEach((p) => {
        const progress = (elapsed * p.speed + p.offset) % 1;
        p.mesh.position.lerpVectors(p.src, p.tgt, progress);
      });

      if (renderer) {
        renderer.render(scene, camera);
      }
    };

    animate();

    // 7. Cleanup on Unmount
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      dom.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);

      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
        renderer.dispose();
      }

      // Dispose geometries & materials
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    };
  }, []);

  // ─── 2D Fallback if WebGL fails ───
  if (hasWebGLError) {
    return (
      <div style={{ width: '100%', height: '100%', position: 'relative', background: '#05080d' }}>
        <svg style={{ width: '100%', height: '100%' }} viewBox="-120 -120 240 240">
          {ORCHID47_EDGES.map((edge) => {
            const src = ORCHID47_NODES.find((n) => n.id === edge.source);
            const tgt = ORCHID47_NODES.find((n) => n.id === edge.target);
            if (!src || !tgt) return null;
            const isConnected = selectedNodeId === edge.source || selectedNodeId === edge.target;
            return (
              <line
                key={edge.id}
                x1={src.x}
                y1={src.y}
                x2={tgt.x}
                y2={tgt.y}
                stroke={edge.signal === 'CONTRADICTORY' ? '#f87171' : '#1d7ebf'}
                strokeWidth={isConnected ? 2 : 0.8}
                strokeOpacity={isConnected ? 0.9 : 0.3}
              />
            );
          })}
          {ORCHID47_NODES.map((node) => {
            const isSelected = node.id === selectedNodeId;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => onNodeSelect(isSelected ? null : node)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  r={isSelected ? 6 : 4}
                  fill={isSelected ? '#38bdf8' : '#a78bfa'}
                  stroke="#05080d"
                  strokeWidth={1}
                />
                <text
                  x={8}
                  y={3}
                  fontSize={4}
                  fill="#94a3b8"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: '#05080d',
        overflow: 'hidden',
      }}
    >
      {/* Node Hover Tooltip */}
      {hoveredNode && (
        <div
          style={{
            position: 'absolute',
            top: 50,
            left: 210,
            background: 'rgba(7, 16, 26, 0.95)',
            border: '1px solid #1a3550',
            borderRadius: 2,
            padding: '6px 12px',
            pointerEvents: 'none',
            backdropFilter: 'blur(8px)',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
            animation: 'myc-fade-in 0.15s ease',
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#' + NODE_CONFIG[hoveredNode.type].color.toString(16).padStart(6, '0'),
            }}
          />
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#f1f5f9' }}>{hoveredNode.label}</div>
            <div style={{ fontSize: 9, fontFamily: 'monospace', color: '#64748b' }}>
              {hoveredNode.type.replace(/_/g, ' ')} · {hoveredNode.sublabel}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
