/**
 * GaussForge - Status Bar Component
 */

import React from 'react';
import { styles } from '../styles';

interface StatusBarProps {
  splatCount: number;
  fps: number;
  tool: string;
  quality: string;
  sortMethod: string;
  gpuMemory: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  splatCount,
  fps,
  tool,
  quality,
  sortMethod,
  gpuMemory,
}) => {
  return (
    <div style={styles.statusBar}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <span>⚡ GaussForge v1.0.0</span>
        <span>
          Splats: <span style={{ color: '#a5b4fc' }}>{splatCount.toLocaleString()}</span>
        </span>
        <span>
          FPS: <span style={{ color: fps >= 30 ? '#4ade80' : fps >= 15 ? '#fbbf24' : '#f87171' }}>{fps}</span>
        </span>
      </div>
      <div style={{ display: 'flex', gap: '16px' }}>
        <span>
          Tool: <span style={{ color: '#a5b4fc', textTransform: 'capitalize' }}>{tool}</span>
        </span>
        <span>
          Quality: <span style={{ color: '#a5b4fc' }}>{quality}</span>
        </span>
        <span>
          Sort: <span style={{ color: '#a5b4fc' }}>{sortMethod}</span>
        </span>
        <span>GPU: {gpuMemory}</span>
      </div>
    </div>
  );
};
