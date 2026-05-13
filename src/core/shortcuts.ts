/**
 * GaussForge - Keyboard Shortcuts
 * Centralized keyboard shortcut management
 */

import type { KeyboardShortcut } from '../types';

/** Default keyboard shortcuts */
export const DEFAULT_SHORTCUTS: KeyboardShortcut[] = [
  // Tool shortcuts
  { key: 'v', action: 'tool.select', description: 'Select tool' },
  { key: 'b', action: 'tool.brush', description: 'Brush tool' },
  { key: 'e', action: 'tool.eraser', description: 'Eraser tool' },
  { key: 'g', action: 'tool.move', description: 'Move tool' },
  { key: 's', action: 'tool.scale', description: 'Scale tool' },
  { key: 'r', action: 'tool.rotate', description: 'Rotate tool' },
  { key: 'p', action: 'tool.paint', description: 'Paint tool' },

  // File operations
  { key: 'n', ctrl: true, action: 'file.new', description: 'New scene' },
  { key: 'o', ctrl: true, action: 'file.open', description: 'Open file' },
  { key: 's', ctrl: true, action: 'file.save', description: 'Save file' },
  { key: 'e', ctrl: true, shift: true, action: 'file.export', description: 'Export' },

  // Edit operations
  { key: 'z', ctrl: true, action: 'edit.undo', description: 'Undo' },
  { key: 'z', ctrl: true, shift: true, action: 'edit.redo', description: 'Redo' },
  { key: 'a', ctrl: true, action: 'edit.selectAll', description: 'Select all' },
  { key: 'Delete', action: 'edit.delete', description: 'Delete selected' },
  { key: 'd', ctrl: true, action: 'edit.duplicate', description: 'Duplicate selected' },

  // View operations
  { key: 'f', action: 'view.focus', description: 'Focus selection' },
  { key: 'h', action: 'view.reset', description: 'Reset camera' },
  { key: 'g', ctrl: true, action: 'view.toggleGrid', description: 'Toggle grid' },
  { key: '1', action: 'view.front', description: 'Front view' },
  { key: '3', action: 'view.right', description: 'Right view' },
  { key: '7', action: 'view.top', description: 'Top view' },

  // Quality presets
  { key: '1', ctrl: true, action: 'quality.low', description: 'Low quality' },
  { key: '2', ctrl: true, action: 'quality.medium', description: 'Medium quality' },
  { key: '3', ctrl: true, action: 'quality.high', description: 'High quality' },
  { key: '4', ctrl: true, action: 'quality.ultra', description: 'Ultra quality' },
];

/** Format a shortcut for display */
export function formatShortcut(shortcut: KeyboardShortcut): string {
  const parts: string[] = [];
  if (shortcut.ctrl) parts.push('Ctrl');
  if (shortcut.shift) parts.push('Shift');
  if (shortcut.alt) parts.push('Alt');
  parts.push(shortcut.key.toUpperCase());
  return parts.join('+');
}

/** Check if a keyboard event matches a shortcut */
export function matchesShortcut(
  event: KeyboardEvent,
  shortcut: KeyboardShortcut,
): boolean {
  const ctrlMatch = shortcut.ctrl ? (event.ctrlKey || event.metaKey) : !(event.ctrlKey || event.metaKey);
  const shiftMatch = shortcut.shift ? event.shiftKey : !event.shiftKey;
  const altMatch = shortcut.alt ? event.altKey : !event.altKey;
  const keyMatch = event.key.toLowerCase() === shortcut.key.toLowerCase();

  return ctrlMatch && shiftMatch && altMatch && keyMatch;
}
