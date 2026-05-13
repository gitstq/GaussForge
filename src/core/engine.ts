/**
 * GaussForge - Gaussian Splat Core Engine
 * Manages the lifecycle, rendering, and manipulation of 3D Gaussian splats
 */

import * as THREE from 'three';
import type {
  GaussianSplat,
  SortMethod,
  RenderQuality,
  BrushConfig,
  SplatFileFormat,
} from '../types';

/** Generate a unique ID for each splat */
function generateId(): string {
  return `splat_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/** Create a default GaussianSplat at the origin */
export function createDefaultSplat(
  position: [number, number, number] = [0, 0, 0],
  color: [number, number, number] = [0.5, 0.5, 0.5],
): GaussianSplat {
  return {
    id: generateId(),
    position,
    color,
    opacity: 0.8,
    scale: [0.05, 0.05, 0.05],
    rotation: [0, 0, 0, 1],
    sh: new Array(45).fill(0),
  };
}

/** Gaussian Splat Engine - manages all splat data and operations */
export class GaussianEngine {
  private splats: Map<string, GaussianSplat> = new Map();
  private sortMethod: SortMethod = 'radial';
  private quality: RenderQuality = 'medium';
  private boundingBox: THREE.Box3 | null = null;
  private boundingSphere: THREE.Sphere | null = null;
  private dirty = true;

  /** Get total number of splats */
  get count(): number {
    return this.splats.size;
  }

  /** Get all splat IDs */
  get ids(): string[] {
    return Array.from(this.splats.keys());
  }

  /** Check if data needs re-sorting */
  get needsSort(): boolean {
    return this.dirty;
  }

  /** Clear the dirty flag */
  markClean(): void {
    this.dirty = false;
  }

  /** Add a single splat */
  addSplat(splat: GaussianSplat): void {
    this.splats.set(splat.id, splat);
    this.dirty = true;
  }

  /** Add multiple splats at once */
  addSplats(splats: GaussianSplat[]): void {
    for (const s of splats) {
      this.splats.set(s.id, s);
    }
    this.dirty = true;
  }

  /** Remove splats by IDs */
  removeSplats(ids: string[]): GaussianSplat[] {
    const removed: GaussianSplat[] = [];
    for (const id of ids) {
      const s = this.splats.get(id);
      if (s) {
        removed.push(s);
        this.splats.delete(id);
      }
    }
    if (removed.length > 0) this.dirty = true;
    return removed;
  }

  /** Get a splat by ID */
  getSplat(id: string): GaussianSplat | undefined {
    return this.splats.get(id);
  }

  /** Get all splats as array */
  getAllSplats(): GaussianSplat[] {
    return Array.from(this.splats.values());
  }

  /** Update splat properties */
  updateSplat(id: string, updates: Partial<GaussianSplat>): boolean {
    const splat = this.splats.get(id);
    if (!splat) return false;
    Object.assign(splat, updates);
    this.dirty = true;
    return true;
  }

  /** Select splats within a sphere (for brush/selection tools) */
  selectInSphere(
    center: THREE.Vector3,
    radius: number,
  ): GaussianSplat[] {
    const result: GaussianSplat[] = [];
    const r2 = radius * radius;
    for (const splat of this.splats.values()) {
      const dx = splat.position[0] - center.x;
      const dy = splat.position[1] - center.y;
      const dz = splat.position[2] - center.z;
      if (dx * dx + dy * dy + dz * dz <= r2) {
        result.push(splat);
      }
    }
    return result;
  }

  /** Apply brush operation to splats in a region */
  applyBrush(
    center: THREE.Vector3,
    config: BrushConfig,
  ): number {
    const affected = this.selectInSphere(center, config.radius);
    for (const splat of affected) {
      const dx = splat.position[0] - center.x;
      const dy = splat.position[1] - center.y;
      const dz = splat.position[2] - center.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const t = 1 - Math.min(dist / config.radius, 1);
      const factor =
        config.falloff === 'gaussian'
          ? Math.exp(-3 * t * t)
          : config.falloff === 'smooth'
            ? t * t * (3 - 2 * t)
            : t;

      const influence = factor * config.strength;
      splat.color[0] = splat.color[0] * (1 - influence) + config.color[0] * influence;
      splat.color[1] = splat.color[1] * (1 - influence) + config.color[1] * influence;
      splat.color[2] = splat.color[2] * (1 - influence) + config.color[2] * influence;
      splat.opacity = Math.min(1, splat.opacity * (1 - influence * 0.5) + config.opacity * influence * 0.5);
    }
    if (affected.length > 0) this.dirty = true;
    return affected.length;
  }

  /** Sort splats by the configured method */
  sort(cameraPosition: THREE.Vector3): GaussianSplat[] {
    const splats = this.getAllSplats();
    if (this.sortMethod === 'none' || splats.length === 0) {
      this.dirty = false;
      return splats;
    }

    if (this.sortMethod === 'depth') {
      splats.sort((a, b) => {
        const da =
          (a.position[0] - cameraPosition.x) ** 2 +
          (a.position[1] - cameraPosition.y) ** 2 +
          (a.position[2] - cameraPosition.z) ** 2;
        const db =
          (b.position[0] - cameraPosition.x) ** 2 +
          (b.position[1] - cameraPosition.y) ** 2 +
          (b.position[2] - cameraPosition.z) ** 2;
        return db - da; // Back to front
      });
    } else {
      // Radial sort from center
      const center = this.computeBoundingSphere();
      if (center) {
        splats.sort((a, b) => {
          const da =
            (a.position[0] - center.center.x) ** 2 +
            (a.position[1] - center.center.y) ** 2 +
            (a.position[2] - center.center.z) ** 2;
          const db =
            (b.position[0] - center.center.x) ** 2 +
            (b.position[1] - center.center.y) ** 2 +
            (b.position[2] - center.center.z) ** 2;
          return db - da;
        });
      }
    }

    this.dirty = false;
    return splats;
  }

  /** Compute bounding box of all splats */
  computeBoundingBox(): THREE.Box3 | null {
    const splats = this.getAllSplats();
    if (splats.length === 0) return null;

    const box = new THREE.Box3();
    for (const s of splats) {
      box.expandByPoint(new THREE.Vector3(...s.position));
    }
    this.boundingBox = box;
    return box;
  }

  /** Compute bounding sphere of all splats */
  computeBoundingSphere(): THREE.Sphere | null {
    const box = this.computeBoundingBox();
    if (!box) return null;
    const sphere = new THREE.Sphere();
    box.getBoundingSphere(sphere);
    this.boundingSphere = sphere;
    return sphere;
  }

  /** Set the sort method */
  setSortMethod(method: SortMethod): void {
    this.sortMethod = method;
    this.dirty = true;
  }

  /** Set render quality */
  setQuality(quality: RenderQuality): void {
    this.quality = quality;
  }

  /** Get current render quality */
  getQuality(): RenderQuality {
    return this.quality;
  }

  /** Get max splat count for current quality setting */
  getMaxVisibleSplats(): number {
    switch (this.quality) {
      case 'low':
        return 100_000;
      case 'medium':
        return 500_000;
      case 'high':
        return 2_000_000;
      case 'ultra':
        return Infinity;
    }
  }

  /** Clear all splats */
  clear(): void {
    this.splats.clear();
    this.boundingBox = null;
    this.boundingSphere = null;
    this.dirty = true;
  }

  /** Generate demo scene with procedural splats */
  generateDemoScene(): GaussianSplat[] {
    this.clear();
    const splats: GaussianSplat[] = [];

    // Generate a sphere of splats
    const sphereCount = 5000;
    for (let i = 0; i < sphereCount; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = 2 + Math.random() * 0.3;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      // Gradient color based on position
      const hue = (theta / (2 * Math.PI) + phi / Math.PI) * 0.5;
      const rgb = hslToRgb(hue, 0.7, 0.6);

      splats.push(
        createDefaultSplat([x, y, z], rgb),
      );
    }

    // Generate ground plane splats
    const planeCount = 3000;
    for (let i = 0; i < planeCount; i++) {
      const x = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 8;
      const y = -2 + Math.random() * 0.1;

      const brightness = 0.2 + Math.random() * 0.15;
      splats.push(
        createDefaultSplat([x, y, z], [brightness, brightness + 0.05, brightness + 0.1]),
      );
    }

    // Generate floating particles
    const particleCount = 2000;
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 6;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 6;

      const hue = Math.random();
      const rgb = hslToRgb(hue, 0.9, 0.7);
      const splat = createDefaultSplat([x, y, z], rgb);
      splat.opacity = 0.3 + Math.random() * 0.4;
      splat.scale = [
        0.02 + Math.random() * 0.03,
        0.02 + Math.random() * 0.03,
        0.02 + Math.random() * 0.03,
      ];
      splats.push(splat);
    }

    this.addSplats(splats);
    return splats;
  }

  /** Export splats to file format */
  exportToFile(options: { format: 'json'; includeMetadata: boolean }): string {
    const splats = this.getAllSplats();
    const data: SplatFileFormat = {
      version: '1.0.0',
      splatCount: splats.length,
      splats: new Float32Array(0),
      metadata: options.includeMetadata
        ? {
            name: 'GaussForge Export',
            description: 'Exported from GaussForge',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        : undefined,
    };

    if (options.format === 'json') {
      return JSON.stringify(
        {
          ...data,
          splats: splats.map((s) => ({
            id: s.id,
            position: s.position,
            color: s.color,
            opacity: s.opacity,
            scale: s.scale,
            rotation: s.rotation,
          })),
        },
        null,
        2,
      );
    }

    return '';
  }

  /** Import splats from JSON data */
  importFromJSON(json: string): number {
    try {
      const data = JSON.parse(json);
      this.clear();

      const splatArray = Array.isArray(data.splats) ? data.splats : [];
      for (const s of splatArray) {
        const splat: GaussianSplat = {
          id: s.id || generateId(),
          position: s.position || [0, 0, 0],
          color: s.color || [0.5, 0.5, 0.5],
          opacity: s.opacity ?? 0.8,
          scale: s.scale || [0.05, 0.05, 0.05],
          rotation: s.rotation || [0, 0, 0, 1],
          sh: s.sh || new Array(45).fill(0),
        };
        this.addSplat(splat);
      }

      return this.count;
    } catch {
      console.error('Failed to import splat data');
      return 0;
    }
  }
}

/** Convert HSL to RGB (all values 0-1) */
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return [r, g, b];
}
