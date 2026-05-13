/**
 * GaussForge - Right Panel Component
 */

import React from 'react';
import { styles } from '../styles';
import type { BrushConfig, RenderQuality, SortMethod } from '../types';

interface RightPanelProps {
  splatCount: number;
  fps: number;
  gpuMemory: string;
  quality: RenderQuality;
  sortMethod: SortMethod;
  brushConfig: BrushConfig;
  onGenerateDemo: () => void;
  onClearScene: () => void;
  onExportPLY: () => void;
  onSetQuality: (q: RenderQuality) => void;
  onSetSortMethod: (m: SortMethod) => void;
  onSetBrushConfig: (config: Partial<BrushConfig>) => void;
  onResetCamera: () => void;
  onToggleGrid: () => void;
  onToggleAxes: () => void;
  onSetView: (view: 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom') => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  splatCount,
  fps,
  gpuMemory,
  quality,
  sortMethod,
  brushConfig,
  onGenerateDemo,
  onClearScene,
  onExportPLY,
  onSetQuality,
  onSetSortMethod,
  onSetBrushConfig,
  onResetCamera,
  onToggleGrid,
  onToggleAxes,
  onSetView,
}) => {
  return (
    <div style={styles.panel}>
      {/* Scene Stats */}
      <div style={styles.panelSection}>
        <div style={styles.panelTitle}>📊 Scene Stats</div>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>
              {splatCount > 1000
                ? `${(splatCount / 1000).toFixed(1)}K`
                : splatCount}
            </div>
            <div style={styles.statLabel}>Splats</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{fps}</div>
            <div style={styles.statLabel}>FPS</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{gpuMemory}</div>
            <div style={styles.statLabel}>GPU Memory</div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statValue, textTransform: 'capitalize' as const }}>
              {quality}
            </div>
            <div style={styles.statLabel}>Quality</div>
          </div>
        </div>
      </div>

      {/* Scene Actions */}
      <div style={styles.panelSection}>
        <div style={styles.panelTitle}>🎬 Scene</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button onClick={onGenerateDemo} style={styles.buttonPrimary}>
            ✨ Generate Demo Scene
          </button>
          <button onClick={onClearScene} style={styles.button}>
            🗑️ Clear Scene
          </button>
          <button onClick={onExportPLY} style={styles.button}>
            📦 Export as PLY
          </button>
        </div>
      </div>

      {/* Render Settings */}
      <div style={styles.panelSection}>
        <div style={styles.panelTitle}>⚙️ Render Settings</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div>
            <div style={styles.label}>Quality</div>
            <select
              value={quality}
              onChange={(e) => onSetQuality(e.target.value as RenderQuality)}
              style={{ ...styles.select, width: '100%' }}
            >
              <option value="low">Low (100K max)</option>
              <option value="medium">Medium (500K max)</option>
              <option value="high">High (2M max)</option>
              <option value="ultra">Ultra (unlimited)</option>
            </select>
          </div>
          <div>
            <div style={styles.label}>Sort Method</div>
            <select
              value={sortMethod}
              onChange={(e) => onSetSortMethod(e.target.value as SortMethod)}
              style={{ ...styles.select, width: '100%' }}
            >
              <option value="radial">Radial (from center)</option>
              <option value="depth">Depth (from camera)</option>
              <option value="none">None (insertion order)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Brush Settings */}
      <div style={styles.panelSection}>
        <div style={styles.panelTitle}>🖌️ Brush Settings</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div>
            <div style={styles.label}>
              Radius: {brushConfig.radius.toFixed(2)}
            </div>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.05"
              value={brushConfig.radius}
              onChange={(e) => onSetBrushConfig({ radius: parseFloat(e.target.value) })}
              style={styles.slider}
            />
          </div>
          <div>
            <div style={styles.label}>
              Strength: {brushConfig.strength.toFixed(2)}
            </div>
            <input
              type="range"
              min="0.01"
              max="1.0"
              step="0.01"
              value={brushConfig.strength}
              onChange={(e) => onSetBrushConfig({ strength: parseFloat(e.target.value) })}
              style={styles.slider}
            />
          </div>
          <div>
            <div style={styles.label}>
              Opacity: {brushConfig.opacity.toFixed(2)}
            </div>
            <input
              type="range"
              min="0.01"
              max="1.0"
              step="0.01"
              value={brushConfig.opacity}
              onChange={(e) => onSetBrushConfig({ opacity: parseFloat(e.target.value) })}
              style={styles.slider}
            />
          </div>
          <div>
            <div style={styles.label}>Falloff</div>
            <select
              value={brushConfig.falloff}
              onChange={(e) =>
                onSetBrushConfig({
                  falloff: e.target.value as 'linear' | 'gaussian' | 'smooth',
                })
              }
              style={{ ...styles.select, width: '100%' }}
            >
              <option value="linear">Linear</option>
              <option value="gaussian">Gaussian</option>
              <option value="smooth">Smooth</option>
            </select>
          </div>
          <div>
            <div style={styles.label}>Brush Color</div>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {[
                [0.9, 0.3, 0.3],
                [0.3, 0.9, 0.3],
                [0.3, 0.3, 0.9],
                [0.9, 0.9, 0.3],
                [0.9, 0.3, 0.9],
                [0.3, 0.9, 0.9],
                [0.9, 0.6, 0.2],
                [1.0, 1.0, 1.0],
              ].map(([r, g, b], i) => (
                <button
                  key={i}
                  onClick={() => onSetBrushConfig({ color: [r, g, b] })}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '4px',
                    border:
                      brushConfig.color[0] === r &&
                      brushConfig.color[1] === g &&
                      brushConfig.color[2] === b
                        ? '2px solid #fff'
                        : '1px solid #333',
                    backgroundColor: `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)})`,
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Camera */}
      <div style={styles.panelSection}>
        <div style={styles.panelTitle}>📷 Camera</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button onClick={onResetCamera} style={styles.button}>
            🏠 Reset Camera
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px' }}>
            {(
              [
                ['Top', 'top'],
                ['Front', 'front'],
                ['Right', 'right'],
                ['Bottom', 'bottom'],
                ['Back', 'back'],
                ['Left', 'left'],
              ] as const
            ).map(([label, view]) => (
              <button
                key={view}
                onClick={() => onSetView(view)}
                style={{
                  ...styles.button,
                  padding: '4px 8px',
                  fontSize: '11px',
                  justifyContent: 'center',
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={onToggleGrid} style={styles.button}>
              🔲 Grid
            </button>
            <button onClick={onToggleAxes} style={styles.button}>
              📐 Axes
            </button>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts */}
      <div style={styles.panelSection}>
        <div style={styles.panelTitle}>⌨️ Shortcuts</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', fontSize: '11px' }}>
          {[
            ['V', 'Select'],
            ['B', 'Brush'],
            ['E', 'Eraser'],
            ['G', 'Move'],
            ['R', 'Rotate'],
            ['P', 'Paint'],
            ['Ctrl+Z', 'Undo'],
            ['Ctrl+Shift+Z', 'Redo'],
            ['Del', 'Delete'],
            ['Ctrl+A', 'Select All'],
            ['F', 'Focus'],
            ['H', 'Reset View'],
          ].map(([key, desc]) => (
            <div
              key={key}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '2px 0',
              }}
            >
              <span style={{ color: '#666' }}>{desc}</span>
              <kbd
                style={{
                  padding: '1px 5px',
                  borderRadius: '3px',
                  backgroundColor: '#1a1a3a',
                  border: '1px solid #2a2a5a',
                  fontSize: '10px',
                  color: '#888',
                  fontFamily: 'monospace',
                }}
              >
                {key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
