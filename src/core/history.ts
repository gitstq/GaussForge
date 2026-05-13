/**
 * GaussForge - History Manager
 * Undo/redo system for editor operations
 */

import type { HistoryAction, GaussianSplat } from '../types';

/** Maximum history entries */
const MAX_HISTORY = 50;

/** History Manager for undo/redo operations */
export class HistoryManager {
  private undoStack: HistoryAction[] = [];
  private redoStack: HistoryAction[] = [];

  /** Push a new action to the undo stack */
  push(action: HistoryAction): void {
    this.undoStack.push(action);
    this.redoStack = []; // Clear redo on new action

    // Trim history if too long
    if (this.undoStack.length > MAX_HISTORY) {
      this.undoStack.shift();
    }
  }

  /** Undo the last action, returns the action or null */
  undo(): HistoryAction | null {
    const action = this.undoStack.pop();
    if (action) {
      this.redoStack.push(action);
      return action;
    }
    return null;
  }

  /** Redo the last undone action */
  redo(): HistoryAction | null {
    const action = this.redoStack.pop();
    if (action) {
      this.undoStack.push(action);
      return action;
    }
    return null;
  }

  /** Check if undo is available */
  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  /** Check if redo is available */
  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  /** Get undo stack size */
  get undoCount(): number {
    return this.undoStack.length;
  }

  /** Get redo stack size */
  get redoCount(): number {
    return this.redoStack.length;
  }

  /** Get the last action description */
  getLastActionDescription(): string {
    if (this.undoStack.length === 0) return '';
    return this.undoStack[this.undoStack.length - 1].description;
  }

  /** Clear all history */
  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
  }
}

/** Create a history action for adding splats */
export function createAddAction(splats: GaussianSplat[]): HistoryAction {
  return {
    type: 'add',
    description: `Added ${splats.length} splat(s)`,
    timestamp: Date.now(),
    splatIds: splats.map((s) => s.id),
    newData: splats,
  };
}

/** Create a history action for deleting splats */
export function createDeleteAction(splats: GaussianSplat[]): HistoryAction {
  return {
    type: 'delete',
    description: `Deleted ${splats.length} splat(s)`,
    timestamp: Date.now(),
    splatIds: splats.map((s) => s.id),
    previousData: splats,
  };
}

/** Create a history action for modifying splats */
export function createModifyAction(
  splatIds: string[],
  previousData: GaussianSplat[],
  newData: GaussianSplat[],
): HistoryAction {
  return {
    type: 'modify',
    description: `Modified ${splatIds.length} splat(s)`,
    timestamp: Date.now(),
    splatIds,
    previousData,
    newData,
  };
}
