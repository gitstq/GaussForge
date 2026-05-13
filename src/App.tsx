/**
 * GaussForge - Main App Component
 */

import React, { useEffect, useCallback } from 'react';
import { useEditor } from './hooks/useEditor';
import { Header } from './components/Header';
import { Viewport } from './components/Viewport';
import { RightPanel } from './components/RightPanel';
import { StatusBar } from './components/StatusBar';
import { styles } from './styles';
import { DEFAULT_SHORTCUTS, matchesShortcut } from './core/shortcuts';
import { HistoryManager } from './core/history';

const App: React.FC = () => {
  const editor = useEditor();
  const historyRef = React.useRef(new HistoryManager());

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      for (const shortcut of DEFAULT_SHORTCUTS) {
        if (matchesShortcut(e, shortcut)) {
          e.preventDefault();
          handleShortcutAction(shortcut.action);
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editor]);

  const handleShortcutAction = useCallback(
    (action: string) => {
      switch (action) {
        case 'tool.select':
          editor.setTool('select');
          break;
        case 'tool.brush':
          editor.setTool('brush');
          break;
        case 'tool.eraser':
          editor.setTool('eraser');
          break;
        case 'tool.move':
          editor.setTool('move');
          break;
        case 'tool.scale':
          editor.setTool('scale');
          break;
        case 'tool.rotate':
          editor.setTool('rotate');
          break;
        case 'tool.paint':
          editor.setTool('paint');
          break;
        case 'edit.undo':
          editor.undo();
          break;
        case 'edit.redo':
          editor.redo();
          break;
        case 'edit.delete':
          editor.deleteSelected();
          break;
        case 'edit.selectAll':
          editor.selectAll();
          break;
        case 'file.new':
          editor.clearScene();
          break;
        case 'file.open':
          editor.importFile();
          break;
        case 'file.save':
          editor.exportJSON();
          break;
        case 'view.reset':
          editor.resetCamera();
          break;
        case 'view.front':
          editor.setView('front');
          break;
        case 'view.right':
          editor.setView('right');
          break;
        case 'view.top':
          editor.setView('top');
          break;
        case 'view.toggleGrid':
          editor.toggleGrid();
          break;
        case 'quality.low':
          editor.setQuality('low');
          break;
        case 'quality.medium':
          editor.setQuality('medium');
          break;
        case 'quality.high':
          editor.setQuality('high');
          break;
        case 'quality.ultra':
          editor.setQuality('ultra');
          break;
      }
    },
    [editor],
  );

  return (
    <div style={styles.app}>
      <Header
        tool={editor.state.tool}
        quality={editor.state.quality}
        sortMethod={editor.state.sortMethod}
        onToolChange={editor.setTool}
        onQualityChange={editor.setQuality}
        onSortMethodChange={editor.setSortMethod}
        onUndo={editor.undo}
        onRedo={editor.redo}
        canUndo={true}
        canRedo={true}
        onNew={editor.clearScene}
        onOpen={editor.importFile}
        onSave={editor.exportJSON}
        onScreenshot={editor.takeScreenshot}
      />
      <div style={styles.main}>
        <Viewport
          viewportRef={editor.viewportRef}
          splatCount={editor.state.splatCount}
          tool={editor.state.tool}
        />
        <RightPanel
          splatCount={editor.state.splatCount}
          fps={editor.state.fps}
          gpuMemory={editor.state.gpuMemory}
          quality={editor.state.quality}
          sortMethod={editor.state.sortMethod}
          brushConfig={editor.brushConfig}
          onGenerateDemo={editor.generateDemo}
          onClearScene={editor.clearScene}
          onExportPLY={editor.exportPLY}
          onSetQuality={editor.setQuality}
          onSetSortMethod={editor.setSortMethod}
          onSetBrushConfig={editor.setBrushConfig}
          onResetCamera={editor.resetCamera}
          onToggleGrid={editor.toggleGrid}
          onToggleAxes={editor.toggleAxes}
          onSetView={editor.setView}
        />
      </div>
      <StatusBar
        splatCount={editor.state.splatCount}
        fps={editor.state.fps}
        tool={editor.state.tool}
        quality={editor.state.quality}
        sortMethod={editor.state.sortMethod}
        gpuMemory={editor.state.gpuMemory}
      />
    </div>
  );
};

export default App;
