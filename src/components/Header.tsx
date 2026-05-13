/**
 * GaussForge - Header Component
 */

import React from 'react';
import { styles } from '../styles';
import type { ToolMode, RenderQuality, SortMethod } from '../types';

interface HeaderProps {
  tool: ToolMode;
  quality: RenderQuality;
  sortMethod: SortMethod;
  onToolChange: (tool: ToolMode) => void;
  onQualityChange: (quality: RenderQuality) => void;
  onSortMethodChange: (method: SortMethod) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onNew: () => void;
  onOpen: () => void;
  onSave: () => void;
  onScreenshot: () => void;
}

const TOOLS: { mode: ToolMode; icon: string; label: string }[] = [
  { mode: 'select', icon: '🖱️', label: 'Select (V)' },
  { mode: 'brush', icon: '🖌️', label: 'Brush (B)' },
  { mode: 'eraser', icon: '🧹', label: 'Eraser (E)' },
  { mode: 'move', icon: '✋', label: 'Move (G)' },
  { mode: 'scale', icon: '📐', label: 'Scale (S)' },
  { mode: 'rotate', icon: '🔄', label: 'Rotate (R)' },
  { mode: 'paint', icon: '🎨', label: 'Paint (P)' },
];

export const Header: React.FC<HeaderProps> = ({
  tool,
  quality,
  sortMethod,
  onToolChange,
  onQualityChange,
  onSortMethodChange,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onNew,
  onOpen,
  onSave,
  onScreenshot,
}) => {
  return (
    <div style={styles.header}>
      <div style={styles.headerLeft}>
        <span style={styles.logo}>⚡ GaussForge</span>
        <span style={{ fontSize: '11px', color: '#555' }}>v1.0.0</span>
      </div>

      <div style={styles.headerCenter}>
        {TOOLS.map(({ mode, icon, label }) => (
          <button
            key={mode}
            title={label}
            onClick={() => onToolChange(mode)}
            style={styles.toolButton(tool === mode)}
          >
            {icon}
          </button>
        ))}

        <div style={{ width: '1px', height: '24px', backgroundColor: '#2a2a5a', margin: '0 8px' }} />

        <button
          title="Undo (Ctrl+Z)"
          onClick={onUndo}
          disabled={!canUndo}
          style={{
            ...styles.toolButton(false),
            opacity: canUndo ? 1 : 0.3,
          }}
        >
          ↩️
        </button>
        <button
          title="Redo (Ctrl+Shift+Z)"
          onClick={onRedo}
          disabled={!canRedo}
          style={{
            ...styles.toolButton(false),
            opacity: canRedo ? 1 : 0.3,
          }}
        >
          ↪️
        </button>

        <div style={{ width: '1px', height: '24px', backgroundColor: '#2a2a5a', margin: '0 8px' }} />

        <select
          value={quality}
          onChange={(e) => onQualityChange(e.target.value as RenderQuality)}
          style={styles.select}
          title="Render Quality"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="ultra">Ultra</option>
        </select>

        <select
          value={sortMethod}
          onChange={(e) => onSortMethodChange(e.target.value as SortMethod)}
          style={styles.select}
          title="Sort Method"
        >
          <option value="radial">Radial Sort</option>
          <option value="depth">Depth Sort</option>
          <option value="none">No Sort</option>
        </select>
      </div>

      <div style={styles.headerRight}>
        <button onClick={onNew} style={styles.button} title="New Scene">
          📄 New
        </button>
        <button onClick={onOpen} style={styles.button} title="Open File">
          📂 Open
        </button>
        <button onClick={onSave} style={styles.button} title="Export JSON">
          💾 Save
        </button>
        <button onClick={onScreenshot} style={styles.button} title="Screenshot">
          📸
        </button>
      </div>
    </div>
  );
};
