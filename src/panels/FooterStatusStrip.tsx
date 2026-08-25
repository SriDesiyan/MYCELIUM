'use client';

import React from 'react';

const STAGES = [
  'DISCOVER',
  'INGEST',
  'NORMALIZE',
  'GATE SUFFICIENCY',
  'RESOLVE ENTITIES',
  'MAP RELATIONSHIPS',
  'TEMPORAL ANALYSIS',
  'REASON UNDER UNCERTAINTY',
  'PRIORITIZE LEADS',
  'EXPLAIN',
  'PRESERVE PROVENANCE',
  'INVESTIGATOR VERIFY',
];

interface Props {
  activeStage?: number; // 0-11
}

export default function FooterStatusStrip({ activeStage = 7 }: Props) {
  return (
    <footer className="myc-footer-strip">
      {STAGES.map((stage, i) => (
        <React.Fragment key={stage}>
          <div className={`myc-footer-stage ${i === activeStage ? 'active' : ''}`}>
            <div className="myc-footer-node" />
            <span>{stage}</span>
          </div>
          {i < STAGES.length - 1 && (
            <span className="myc-footer-arrow">›</span>
          )}
        </React.Fragment>
      ))}
    </footer>
  );
}
