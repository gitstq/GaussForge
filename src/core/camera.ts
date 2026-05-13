/**
 * GaussForge - Camera Controller
 * Orbit camera controls for the 3D viewport
 */

import * as THREE from 'three';

/** Camera controller options */
export interface CameraControllerOptions {
  /** Rotation speed multiplier */
  rotateSpeed?: number;
  /** Pan speed multiplier */
  panSpeed?: number;
  /** Zoom speed multiplier */
  zoomSpeed?: number;
  /** Minimum distance from target */
  minDistance?: number;
  /** Maximum distance from target */
  maxDistance?: number;
  /** Enable damping */
  enableDamping?: boolean;
  /** Damping factor */
  dampingFactor?: number;
}

/** Default options */
const DEFAULT_OPTIONS: Required<CameraControllerOptions> = {
  rotateSpeed: 1.0,
  panSpeed: 1.0,
  zoomSpeed: 1.0,
  minDistance: 0.5,
  maxDistance: 100,
  enableDamping: true,
  dampingFactor: 0.08,
};

/** Orbit camera controller */
export class CameraController {
  private camera: THREE.PerspectiveCamera;
  private target: THREE.Vector3;
  private options: Required<CameraControllerOptions>;

  // State
  private isRotating = false;
  private isPanning = false;
  private spherical = new THREE.Spherical();
  private sphericalDelta = new THREE.Spherical();
  private panOffset = new THREE.Vector3();
  private lastPosition = new THREE.Vector3();
  private rotateStart = new THREE.Vector2();
  private panStart = new THREE.Vector2();

  constructor(camera: THREE.PerspectiveCamera, options?: CameraControllerOptions) {
    this.camera = camera;
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.target = new THREE.Vector3(0, 0, 0);

    // Initialize spherical coordinates from camera position
    this.updateSphericalFromCamera();
    this.lastPosition.copy(this.camera.position);
  }

  /** Update spherical coordinates from current camera position */
  private updateSphericalFromCamera(): void {
    const offset = new THREE.Vector3().copy(this.camera.position).sub(this.target);
    this.spherical.setFromVector3(offset);
  }

  /** Attach event listeners to a DOM element */
  attach(element: HTMLElement): () => void {
    const onMouseDown = (e: MouseEvent) => this.onPointerDown(e, element);
    const onMouseMove = (e: MouseEvent) => this.onPointerMove(e);
    const onMouseUp = () => this.onPointerUp();
    const onWheel = (e: WheelEvent) => this.onWheel(e);
    const onContextMenu = (e: Event) => e.preventDefault();

    element.addEventListener('mousedown', onMouseDown);
    element.addEventListener('mousemove', onMouseMove);
    element.addEventListener('mouseup', onMouseUp);
    element.addEventListener('mouseleave', onMouseUp);
    element.addEventListener('wheel', onWheel, { passive: false });
    element.addEventListener('contextmenu', onContextMenu);

    // Touch support
    const onTouchStart = (e: TouchEvent) => this.onTouchStart(e, element);
    const onTouchMove = (e: TouchEvent) => this.onTouchMove(e);
    const onTouchEnd = () => this.onPointerUp();

    element.addEventListener('touchstart', onTouchStart, { passive: false });
    element.addEventListener('touchmove', onTouchMove, { passive: false });
    element.addEventListener('touchend', onTouchEnd);

    // Return cleanup function
    return () => {
      element.removeEventListener('mousedown', onMouseDown);
      element.removeEventListener('mousemove', onMouseMove);
      element.removeEventListener('mouseup', onMouseUp);
      element.removeEventListener('mouseleave', onMouseUp);
      element.removeEventListener('wheel', onWheel);
      element.removeEventListener('contextmenu', onContextMenu);
      element.removeEventListener('touchstart', onTouchStart);
      element.removeEventListener('touchmove', onTouchMove);
      element.removeEventListener('touchend', onTouchEnd);
    };
  }

  private onPointerDown(e: MouseEvent, element: HTMLElement): void {
    if (e.button === 0) {
      // Left click - rotate
      this.isRotating = true;
      this.rotateStart.set(e.clientX, e.clientY);
    } else if (e.button === 1 || e.button === 2) {
      // Middle or right click - pan
      this.isPanning = true;
      this.panStart.set(e.clientX, e.clientY);
    }
  }

  private onPointerMove(e: MouseEvent): void {
    if (this.isRotating) {
      const deltaX = e.clientX - this.rotateStart.x;
      const deltaY = e.clientY - this.rotateStart.y;

      this.sphericalDelta.theta -= deltaX * 0.01 * this.options.rotateSpeed;
      this.sphericalDelta.phi -= deltaY * 0.01 * this.options.rotateSpeed;

      // Clamp phi to avoid flipping
      this.sphericalDelta.phi = Math.max(
        0.01,
        Math.min(Math.PI - 0.01, this.sphericalDelta.phi),
      );

      this.rotateStart.set(e.clientX, e.clientY);
    }

    if (this.isPanning) {
      const deltaX = e.clientX - this.panStart.x;
      const deltaY = e.clientY - this.panStart.y;

      const panLeft = new THREE.Vector3();
      const panUp = new THREE.Vector3();
      const offset = new THREE.Vector3().copy(this.camera.position).sub(this.target);

      panLeft.setFromMatrixColumn(this.camera.matrix, 0);
      panUp.setFromMatrixColumn(this.camera.matrix, 1);

      const distance = offset.length();
      const panScale = distance * 0.002 * this.options.panSpeed;

      this.panOffset.copy(panLeft).multiplyScalar(-deltaX * panScale);
      this.panOffset.add(panUp.multiplyScalar(deltaY * panScale));

      this.panStart.set(e.clientX, e.clientY);
    }
  }

  private onPointerUp(): void {
    this.isRotating = false;
    this.isPanning = false;
  }

  private onWheel(e: WheelEvent): void {
    e.preventDefault();

    const delta = e.deltaY > 0 ? 1 : -1;
    const zoomFactor = 1 + delta * 0.1 * this.options.zoomSpeed;

    this.spherical.radius *= zoomFactor;
    this.spherical.radius = Math.max(
      this.options.minDistance,
      Math.min(this.options.maxDistance, this.spherical.radius),
    );
  }

  private onTouchStart(e: TouchEvent, element: HTMLElement): void {
    if (e.touches.length === 1) {
      this.isRotating = true;
      this.rotateStart.set(e.touches[0].clientX, e.touches[0].clientY);
    } else if (e.touches.length === 2) {
      this.isPanning = true;
      this.panStart.set(
        (e.touches[0].clientX + e.touches[1].clientX) / 2,
        (e.touches[0].clientY + e.touches[1].clientY) / 2,
      );
    }
  }

  private onTouchMove(e: TouchEvent): void {
    e.preventDefault();
    if (e.touches.length === 1 && this.isRotating) {
      const deltaX = e.touches[0].clientX - this.rotateStart.x;
      const deltaY = e.touches[0].clientY - this.rotateStart.y;

      this.sphericalDelta.theta -= deltaX * 0.01 * this.options.rotateSpeed;
      this.sphericalDelta.phi -= deltaY * 0.01 * this.options.rotateSpeed;
      this.sphericalDelta.phi = Math.max(0.01, Math.min(Math.PI - 0.01, this.sphericalDelta.phi));

      this.rotateStart.set(e.touches[0].clientX, e.touches[0].clientY);
    } else if (e.touches.length === 2 && this.isPanning) {
      const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;

      const deltaX = cx - this.panStart.x;
      const deltaY = cy - this.panStart.y;

      const offset = new THREE.Vector3().copy(this.camera.position).sub(this.target);
      const distance = offset.length();
      const panScale = distance * 0.002 * this.options.panSpeed;

      const panLeft = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 0);
      const panUp = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 1);

      this.panOffset.copy(panLeft).multiplyScalar(-deltaX * panScale);
      this.panOffset.add(panUp.multiplyScalar(deltaY * panScale));

      this.panStart.set(cx, cy);
    }
  }

  /** Update camera position - call every frame */
  update(): void {
    // Apply spherical delta
    this.spherical.theta += this.sphericalDelta.theta;
    this.spherical.phi += this.sphericalDelta.phi;

    // Clamp
    this.spherical.phi = Math.max(0.01, Math.min(Math.PI - 0.01, this.spherical.phi));
    this.spherical.radius = Math.max(
      this.options.minDistance,
      Math.min(this.options.maxDistance, this.spherical.radius),
    );

    // Apply damping
    if (this.options.enableDamping) {
      this.sphericalDelta.theta *= 1 - this.options.dampingFactor;
      this.sphericalDelta.phi *= 1 - this.options.dampingFactor;
      this.panOffset.multiplyScalar(1 - this.options.dampingFactor);
    } else {
      this.sphericalDelta.theta = 0;
      this.sphericalDelta.phi = 0;
      this.panOffset.set(0, 0, 0);
    }

    // Update target
    this.target.add(this.panOffset);

    // Calculate new camera position
    const offset = new THREE.Vector3().setFromSpherical(this.spherical);
    this.camera.position.copy(this.target).add(offset);
    this.camera.lookAt(this.target);

    this.lastPosition.copy(this.camera.position);
  }

  /** Reset camera to default position */
  reset(): void {
    this.target.set(0, 0, 0);
    this.spherical.set(6, Math.PI / 3, 0);
    this.sphericalDelta.set(0, 0, 6);
    this.panOffset.set(0, 0, 0);
  }

  /** Focus camera on a specific point */
  focusOn(point: THREE.Vector3, distance?: number): void {
    this.target.copy(point);
    if (distance !== undefined) {
      this.spherical.radius = distance;
    }
  }

  /** Set camera to a preset view */
  setView(view: 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom'): void {
    const distance = this.spherical.radius;
    switch (view) {
      case 'front':
        this.spherical.set(distance, Math.PI / 2, 0);
        break;
      case 'back':
        this.spherical.set(distance, Math.PI / 2, Math.PI);
        break;
      case 'left':
        this.spherical.set(distance, Math.PI / 2, Math.PI / 2);
        break;
      case 'right':
        this.spherical.set(distance, Math.PI / 2, -Math.PI / 2);
        break;
      case 'top':
        this.spherical.set(distance, 0.01, 0);
        break;
      case 'bottom':
        this.spherical.set(distance, Math.PI - 0.01, 0);
        break;
    }
  }
}
