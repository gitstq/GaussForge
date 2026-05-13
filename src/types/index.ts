/**
 * GaussForge - Type Definitions
 * Core type definitions for the 3D Gaussian Splatting editor
 */

/** Represents a single 3D Gaussian splat with all its properties */
export interface GaussianSplat {
  /** Unique identifier */
  id: string;
  /** 3D position (x, y, z) */
  position: [number, number, number];
  /** Color in RGB (0-1 range) */
  color: [number, number, number];
  /** Opacity (0-1 range) */
  opacity: number;
  /** Scale along each axis */
  scale: [number, number, number];
  /** Rotation as quaternion (x, y, z, w) */
  rotation: [number, number, number, number];
  /** Spherical harmonics coefficients for view-dependent color */
  sh: number[];
}

/** Editor tool modes */
export type ToolMode =
  | 'select'
  | 'brush'
  | 'eraser'
  | 'move'
  | 'scale'
  | 'rotate'
  | 'paint';

/** Render quality preset */
export type RenderQuality = 'low' | 'medium' | 'high' | 'ultra';

/** Sort method for Gaussian splats */
export type SortMethod = 'radial' | 'depth' | 'none';

/** Camera projection mode */
export type ProjectionMode = 'perspective' | 'orthographic';

/** Viewport configuration */
export interface ViewportConfig {
  width: number;
  height: number;
  backgroundColor: string;
  showGrid: boolean;
  showAxes: boolean;
  projection: ProjectionMode;
  fieldOfView: number;
}

/** Editor state */
export interface EditorState {
  tool: ToolMode;
  quality: RenderQuality;
  sortMethod: SortMethod;
  splatCount: number;
  selectedSplats: Set<string>;
  isPlaying: boolean;
  fps: number;
  gpuMemory: string;
}

/** Brush configuration */
export interface BrushConfig {
  radius: number;
  strength: number;
  falloff: 'linear' | 'gaussian' | 'smooth';
  color: [number, number, number];
  opacity: number;
}

/** Gaussian splat data file format */
export interface SplatFileFormat {
  version: string;
  splatCount: number;
  splats: Float32Array;
  metadata?: {
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  };
}

/** Export options */
export interface ExportOptions {
  format: 'ply' | 'splat' | 'json';
  quality: RenderQuality;
  includeMetadata: boolean;
  compress: boolean;
}

/** History action for undo/redo */
export interface HistoryAction {
  type: 'add' | 'delete' | 'modify' | 'transform';
  description: string;
  timestamp: number;
  splatIds: string[];
  previousData?: GaussianSplat[];
  newData?: GaussianSplat[];
}

/** Keyboard shortcut definition */
export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: string;
  description: string;
}

/** Panel layout configuration */
export interface PanelLayout {
  leftPanel: boolean;
  rightPanel: boolean;
  bottomPanel: boolean;
  leftPanelWidth: number;
  rightPanelWidth: number;
  bottomPanelHeight: number;
}
