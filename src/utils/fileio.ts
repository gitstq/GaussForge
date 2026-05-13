/**
 * GaussForge - File I/O Utilities
 * Handle file import/export operations
 */

import type { GaussianSplat } from '../types';

/** Download data as a file */
export function downloadFile(data: string, filename: string, mimeType: string): void {
  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** Read a file as text */
export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

/** Read a file as ArrayBuffer */
export function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsArrayBuffer(file);
  });
}

/** Export splats to JSON file */
export function exportSplatsJSON(splats: GaussianSplat[], filename?: string): void {
  const data = {
    version: '1.0.0',
    exportDate: new Date().toISOString(),
    splatCount: splats.length,
    splats: splats.map((s) => ({
      id: s.id,
      position: s.position,
      color: s.color.map((c) => Math.round(c * 1000) / 1000),
      opacity: Math.round(s.opacity * 1000) / 1000,
      scale: s.scale,
      rotation: s.rotation,
    })),
  };

  const json = JSON.stringify(data, null, 2);
  downloadFile(json, filename || `gaussforge-export-${Date.now()}.json`, 'application/json');
}

/** Export splats to PLY format */
export function exportSplatsPLY(splats: GaussianSplat[], filename?: string): void {
  const header = [
    'ply',
    'format ascii 1.0',
    `element vertex ${splats.length}`,
    'property float x',
    'property float y',
    'property float z',
    'property float red',
    'property float green',
    'property float blue',
    'property float opacity',
    'property float scale_x',
    'property float scale_y',
    'property float scale_z',
    'property float rot_0',
    'property float rot_1',
    'property float rot_2',
    'property float rot_3',
    'end_header',
  ].join('\n');

  const rows = splats.map((s) =>
    [
      s.position[0], s.position[1], s.position[2],
      s.color[0] * 255, s.color[1] * 255, s.color[2] * 255,
      s.opacity,
      s.scale[0], s.scale[1], s.scale[2],
      s.rotation[0], s.rotation[1], s.rotation[2], s.rotation[3],
    ].join(' ')
  );

  const content = header + '\n' + rows.join('\n') + '\n';
  downloadFile(content, filename || `gaussforge-export-${Date.now()}.ply`, 'text/plain');
}

/** Import splats from JSON file */
export async function importSplatsJSON(file: File): Promise<GaussianSplat[]> {
  const text = await readFileAsText(file);
  const data = JSON.parse(text);

  if (!data.splats || !Array.isArray(data.splats)) {
    throw new Error('Invalid splat file format');
  }

  return data.splats.map((s: Record<string, unknown>) => ({
    id: (s.id as string) || `imported_${Math.random().toString(36).substring(2, 9)}`,
    position: (s.position as [number, number, number]) || [0, 0, 0],
    color: (s.color as [number, number, number]) || [0.5, 0.5, 0.5],
    opacity: (s.opacity as number) ?? 0.8,
    scale: (s.scale as [number, number, number]) || [0.05, 0.05, 0.05],
    rotation: (s.rotation as [number, number, number, number]) || [0, 0, 0, 1],
    sh: (s.sh as number[]) || new Array(45).fill(0),
  }));
}

/** Trigger a file open dialog */
export function openFileDialog(accept: string): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.onchange = () => {
      const file = input.files?.[0] || null;
      resolve(file);
    };
    input.click();
  });
}

/** Capture a screenshot from a canvas element */
export function captureScreenshot(canvas: HTMLCanvasElement): string {
  return canvas.toDataURL('image/png');
}

/** Download a screenshot */
export function downloadScreenshot(canvas: HTMLCanvasElement, filename?: string): void {
  const dataUrl = captureScreenshot(canvas);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename || `gaussforge-screenshot-${Date.now()}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
