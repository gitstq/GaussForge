/**
 * GaussForge - Main Application Hook
 * Orchestrates the entire editor state and logic
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { GaussianEngine } from '../core/engine';
import { SplatRenderer } from '../core/renderer';
import { HistoryManager, createAddAction, createDeleteAction, createModifyAction } from '../core/history';
import { CameraController } from '../core/camera';
import { exportSplatsJSON, exportSplatsPLY, importSplatsJSON, openFileDialog, downloadScreenshot } from '../utils/fileio';
import type {
  ToolMode,
  RenderQuality,
  SortMethod,
  BrushConfig,
  EditorState,
  GaussianSplat,
} from '../types';

/** Main editor hook return type */
export interface UseEditorReturn {
  // State
  state: EditorState;
  brushConfig: BrushConfig;
  // Refs
  viewportRef: React.RefObject<HTMLDivElement>;
  // Actions
  setTool: (tool: ToolMode) => void;
  setQuality: (quality: RenderQuality) => void;
  setSortMethod: (method: SortMethod) => void;
  setBrushConfig: (config: Partial<BrushConfig>) => void;
  generateDemo: () => void;
  clearScene: () => void;
  undo: () => void;
  redo: () => void;
  importFile: () => Promise<void>;
  exportJSON: () => void;
  exportPLY: () => void;
  takeScreenshot: () => void;
  toggleGrid: () => void;
  toggleAxes: () => void;
  resetCamera: () => void;
  setView: (view: 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom') => void;
  deleteSelected: () => void;
  selectAll: () => void;
  deselectAll: () => void;
}

export function useEditor(): UseEditorReturn {
  const viewportRef = useRef<HTMLDivElement>(null!);
  const engineRef = useRef(new GaussianEngine());
  const rendererRef = useRef<SplatRenderer | null>(null);
  const cameraControllerRef = useRef<CameraController | null>(null);
  const historyRef = useRef(new HistoryManager());

  const [state, setState] = useState<EditorState>({
    tool: 'select',
    quality: 'medium',
    sortMethod: 'radial',
    splatCount: 0,
    selectedSplats: new Set<string>(),
    isPlaying: true,
    fps: 0,
    gpuMemory: '0 MB',
  });

  const [brushConfig, setBrushConfigState] = useState<BrushConfig>({
    radius: 0.5,
    strength: 0.5,
    falloff: 'gaussian',
    color: [0.5, 0.3, 0.8],
    opacity: 0.8,
  });

  // Initialize renderer
  useEffect(() => {
    if (!viewportRef.current) return;

    const renderer = new SplatRenderer(viewportRef.current);
    rendererRef.current = renderer;

    const camera = renderer.getCamera();
    const controller = new CameraController(camera);
    cameraControllerRef.current = controller;

    const cleanup = controller.attach(viewportRef.current);

    // Start render loop
    renderer.startRenderLoop((fps) => {
      controller.update();
      setState((prev) => ({
        ...prev,
        fps,
        gpuMemory: renderer.getMemoryUsage(),
      }));
    });

    // Handle resize
    const handleResize = () => {
      if (viewportRef.current) {
        const { clientWidth, clientHeight } = viewportRef.current;
        renderer.resize(clientWidth, clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cleanup();
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      rendererRef.current = null;
    };
  }, []);

  // Update renderer when splats change
  const updateRenderer = useCallback(() => {
    if (!rendererRef.current) return;
    const engine = engineRef.current;
    const camera = rendererRef.current.getCamera();

    if (engine.needsSort) {
      const sorted = engine.sort(camera.position);
      rendererRef.current.updateSplats(sorted);
    }

    setState((prev) => ({
      ...prev,
      splatCount: engine.count,
    }));
  }, []);

  // Set tool
  const setTool = useCallback((tool: ToolMode) => {
    setState((prev) => ({ ...prev, tool }));
  }, []);

  // Set quality
  const setQuality = useCallback((quality: RenderQuality) => {
    setState((prev) => ({ ...prev, quality }));
    engineRef.current.setQuality(quality);
    if (rendererRef.current) {
      rendererRef.current.setQuality(quality);
    }
    updateRenderer();
  }, [updateRenderer]);

  // Set sort method
  const setSortMethod = useCallback((method: SortMethod) => {
    setState((prev) => ({ ...prev, sortMethod: method }));
    engineRef.current.setSortMethod(method);
    updateRenderer();
  }, [updateRenderer]);

  // Set brush config
  const setBrushConfig = useCallback((config: Partial<BrushConfig>) => {
    setBrushConfigState((prev) => ({ ...prev, ...config }));
  }, []);

  // Generate demo scene
  const generateDemo = useCallback(() => {
    const engine = engineRef.current;
    engine.generateDemoScene();
    const splats = engine.getAllSplats();
    historyRef.current.push(createAddAction(splats));
    updateRenderer();
  }, [updateRenderer]);

  // Clear scene
  const clearScene = useCallback(() => {
    const engine = engineRef.current;
    const splats = engine.getAllSplats();
    if (splats.length > 0) {
      historyRef.current.push(createDeleteAction(splats));
    }
    engine.clear();
    if (rendererRef.current) {
      rendererRef.current.clearSplats();
    }
    setState((prev) => ({
      ...prev,
      splatCount: 0,
      selectedSplats: new Set(),
    }));
  }, []);

  // Undo
  const undo = useCallback(() => {
    const action = historyRef.current.undo();
    if (!action) return;
    const engine = engineRef.current;

    switch (action.type) {
      case 'add':
        engine.removeSplats(action.splatIds);
        break;
      case 'delete':
        if (action.previousData) {
          engine.addSplats(action.previousData);
        }
        break;
      case 'modify':
        if (action.previousData) {
          for (const s of action.previousData) {
            engine.updateSplat(s.id, s);
          }
        }
        break;
    }
    updateRenderer();
  }, [updateRenderer]);

  // Redo
  const redo = useCallback(() => {
    const action = historyRef.current.redo();
    if (!action) return;
    const engine = engineRef.current;

    switch (action.type) {
      case 'add':
        if (action.newData) {
          engine.addSplats(action.newData);
        }
        break;
      case 'delete':
        engine.removeSplats(action.splatIds);
        break;
      case 'modify':
        if (action.newData) {
          for (const s of action.newData) {
            engine.updateSplat(s.id, s);
          }
        }
        break;
    }
    updateRenderer();
  }, [updateRenderer]);

  // Import file
  const importFile = useCallback(async () => {
    const file = await openFileDialog('.json');
    if (!file) return;

    try {
      const splats = await importSplatsJSON(file);
      const engine = engineRef.current;
      engine.clear();
      engine.addSplats(splats);
      historyRef.current.push(createAddAction(splats));
      updateRenderer();
    } catch (err) {
      console.error('Import failed:', err);
    }
  }, [updateRenderer]);

  // Export JSON
  const exportJSON = useCallback(() => {
    const splats = engineRef.current.getAllSplats();
    exportSplatsJSON(splats);
  }, []);

  // Export PLY
  const exportPLY = useCallback(() => {
    const splats = engineRef.current.getAllSplats();
    exportSplatsPLY(splats);
  }, []);

  // Screenshot
  const takeScreenshot = useCallback(() => {
    if (rendererRef.current) {
      downloadScreenshot(rendererRef.current.getDOMElement());
    }
  }, []);

  // Toggle grid
  const toggleGrid = useCallback(() => {
    if (rendererRef.current) {
      // Simple toggle - we track state via the renderer
      rendererRef.current.showGrid(true);
    }
  }, []);

  // Toggle axes
  const toggleAxes = useCallback(() => {
    if (rendererRef.current) {
      rendererRef.current.showAxes(true);
    }
  }, []);

  // Reset camera
  const resetCamera = useCallback(() => {
    cameraControllerRef.current?.reset();
  }, []);

  // Set view
  const setView = useCallback(
    (view: 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom') => {
      cameraControllerRef.current?.setView(view);
    },
    [],
  );

  // Delete selected
  const deleteSelected = useCallback(() => {
    const { selectedSplats } = state;
    if (selectedSplats.size === 0) return;

    const ids = Array.from(selectedSplats);
    const engine = engineRef.current;
    const toDelete = ids
      .map((id) => engine.getSplat(id))
      .filter((s): s is GaussianSplat => s !== undefined);

    historyRef.current.push(createDeleteAction(toDelete));
    engine.removeSplats(ids);

    setState((prev) => ({
      ...prev,
      selectedSplats: new Set(),
    }));
    updateRenderer();
  }, [state.selectedSplats, updateRenderer]);

  // Select all
  const selectAll = useCallback(() => {
    const ids = engineRef.current.ids;
    setState((prev) => ({
      ...prev,
      selectedSplats: new Set(ids),
    }));
  }, []);

  // Deselect all
  const deselectAll = useCallback(() => {
    setState((prev) => ({
      ...prev,
      selectedSplats: new Set(),
    }));
  }, []);

  return {
    state,
    brushConfig,
    viewportRef,
    setTool,
    setQuality,
    setSortMethod,
    setBrushConfig,
    generateDemo,
    clearScene,
    undo,
    redo,
    importFile,
    exportJSON,
    exportPLY,
    takeScreenshot,
    toggleGrid,
    toggleAxes,
    resetCamera,
    setView,
    deleteSelected,
    selectAll,
    deselectAll,
  };
}
