/**
 * GaussForge - Viewport Component
 */

import React from 'react';
import { styles } from '../styles';

interface ViewportProps {
  viewportRef: React.RefObject<HTMLDivElement>;
  splatCount: number;
  tool: string;
}

export const Viewport: React.FC<ViewportProps> = ({
  viewportRef,
  splatCount,
  tool,
}) => {
  return (
    <div style={styles.viewport}>
      <div ref={viewportRef} style={styles.canvas} />

      {splatCount === 0 && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          gap: '16px',
        }}>
          <div style={{ fontSize: '64px', opacity: 0.3 }}>🔮</div>
          <div style={{ fontSize: '16px', color: '#555', fontWeight: 500 }}>
            No Gaussian Splats Loaded
          </div>
          <div style={{ fontSize: '12px', color: '#444', textAlign: 'center', maxWidth: '300px' }}>
            Click "Generate Demo" in the right panel to create a sample scene,
            or import a .json splat file to get started.
          </div>
        </div>
      )}

      {/* Tool indicator overlay */}
      <div style={{
        position: 'absolute',
        bottom: '12px',
        left: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 10px',
        borderRadius: '6px',
        backgroundColor: 'rgba(15, 15, 35, 0.8)',
        border: '1px solid #2a2a5a',
        fontSize: '11px',
        color: '#888',
      }}>
        <span>Tool:</span>
        <span style={{ color: '#a5b4fc', fontWeight: 600, textTransform: 'capitalize' }}>{tool}</span>
      </div>

      {/* Controls hint */}
      <div style={{
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        display: 'flex',
        gap: '8px',
        fontSize: '10px',
        color: '#444',
      }}>
        <span>LMB: Rotate</span>
        <span>RMB: Pan</span>
        <span>Scroll: Zoom</span>
      </div>
    </div>
  );
};
