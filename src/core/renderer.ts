/**
 * GaussForge - WebGL Renderer
 * Custom shader-based renderer for 3D Gaussian splats using Three.js
 */

import * as THREE from 'three';
import type { GaussianSplat, RenderQuality } from '../types';

/** Vertex shader for Gaussian splat rendering */
const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aPosition;
  attribute vec3 aColor;
  attribute float aOpacity;
  attribute vec3 aScale;
  attribute vec4 aRotation;

  uniform mat4 uProjection;
  uniform mat4 uModelView;
  uniform vec2 uViewport;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vOpacity;

  // Quaternion to rotation matrix
  mat3 quatToMat(vec4 q) {
    float x = q.x, y = q.y, z = q.z, w = q.w;
    return mat3(
      1.0 - 2.0*(y*y + z*z), 2.0*(x*y - w*z), 2.0*(x*z + w*y),
      2.0*(x*y + w*z), 1.0 - 2.0*(x*x + z*z), 2.0*(y*z - w*x),
      2.0*(x*z - w*y), 2.0*(y*z + w*x), 1.0 - 2.0*(x*x + y*y)
    );
  }

  void main() {
    vColor = aColor;
    vOpacity = aOpacity;

    vec4 mvPosition = uModelView * vec4(aPosition, 1.0);

    // Apply rotation and scale in view space
    mat3 rotMat = quatToMat(aRotation);
    vec3 scaled = rotMat * aScale;

    // Project to screen space
    vec4 projected = uProjection * mvPosition;

    // Calculate screen-space size of the Gaussian
    float focalLength = uViewport.y * 0.5 / tan(radians(45.0) * 0.5);
    vec2 screenSize = scaled.xy * focalLength / max(-mvPosition.z, 0.001);

    // Output position with screen-space offset
    gl_Position = projected;
    gl_Position.xy += vec2(position.xy) * projected.w * screenSize * uPixelRatio / uViewport;

    // Point size for fallback rendering
    gl_PointSize = max(length(screenSize) * uPixelRatio, 1.0);
  }
`;

/** Fragment shader for Gaussian splat rendering */
const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vOpacity;

  void main() {
    // Gaussian falloff from center
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist2 = dot(center, center);

    // Discard pixels outside the Gaussian radius
    if (dist2 > 0.25) discard;

    // Gaussian weight
    float alpha = exp(-dist2 * 8.0) * vOpacity;

    gl_FragColor = vec4(vColor, alpha);
  }
`;

/** Quality settings mapping */
const QUALITY_SETTINGS: Record<RenderQuality, { splatScale: number; maxSplats: number }> = {
  low: { splatScale: 1.5, maxSplats: 100_000 },
  medium: { splatScale: 1.0, maxSplats: 500_000 },
  high: { splatScale: 0.8, maxSplats: 2_000_000 },
  ultra: { splatScale: 0.6, maxSplats: Infinity },
};

/** Gaussian Splat Renderer */
export class SplatRenderer {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private points: THREE.Points | null = null;
  private geometry: THREE.BufferGeometry | null = null;
  private material: THREE.ShaderMaterial | null = null;
  private gridHelper: THREE.GridHelper | null = null;
  private axesHelper: THREE.AxesHelper | null = null;
  private quality: RenderQuality = 'medium';
  private animationFrameId: number = 0;
  private clock: THREE.Clock = new THREE.Clock();

  constructor(container: HTMLElement) {
    // Initialize Three.js scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0a1a);

    // Initialize camera
    const aspect = container.clientWidth / container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.01, 1000);
    this.camera.position.set(0, 2, 6);
    this.camera.lookAt(0, 0, 0);

    // Initialize WebGL renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x0a0a1a);
    container.appendChild(this.renderer.domElement);
  }

  /** Get the renderer's DOM element */
  getDOMElement(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  /** Get the Three.js camera */
  getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }

  /** Get the Three.js scene */
  getScene(): THREE.Scene {
    return this.scene;
  }

  /** Set render quality */
  setQuality(quality: RenderQuality): void {
    this.quality = quality;
  }

  /** Update splat data in the GPU buffers */
  updateSplats(splats: GaussianSplat[]): void {
    const settings = QUALITY_SETTINGS[this.quality];
    const visibleSplats = splats.slice(0, settings.maxSplats);
    const count = visibleSplats.length;

    if (count === 0) {
      this.clearSplats();
      return;
    }

    // Allocate typed arrays
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const opacities = new Float32Array(count);
    const scales = new Float32Array(count * 3);
    const rotations = new Float32Array(count * 4);

    // Fill buffers
    for (let i = 0; i < count; i++) {
      const s = visibleSplats[i];
      const i3 = i * 3;
      const i4 = i * 4;

      positions[i3] = s.position[0];
      positions[i3 + 1] = s.position[1];
      positions[i3 + 2] = s.position[2];

      colors[i3] = s.color[0];
      colors[i3 + 1] = s.color[1];
      colors[i3 + 2] = s.color[2];

      opacities[i] = s.opacity;

      scales[i3] = s.scale[0] * settings.splatScale;
      scales[i3 + 1] = s.scale[1] * settings.splatScale;
      scales[i3 + 2] = s.scale[2] * settings.splatScale;

      rotations[i4] = s.rotation[0];
      rotations[i4 + 1] = s.rotation[1];
      rotations[i4 + 2] = s.rotation[2];
      rotations[i4 + 3] = s.rotation[3];
    }

    // Create or update geometry
    if (!this.geometry) {
      this.geometry = new THREE.BufferGeometry();
    }

    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    this.geometry.setAttribute('aOpacity', new THREE.BufferAttribute(opacities, 1));
    this.geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 3));
    this.geometry.setAttribute('aRotation', new THREE.BufferAttribute(rotations, 4));

    // Create or update material
    if (!this.material) {
      this.material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uProjection: { value: this.camera.projectionMatrix },
          uModelView: { value: this.camera.matrixWorldInverse },
          uViewport: {
            value: new THREE.Vector2(
              this.renderer.domElement.width,
              this.renderer.domElement.height,
            ),
          },
          uPixelRatio: { value: this.renderer.getPixelRatio() },
        },
      });
    }

    // Create or update points mesh
    if (!this.points) {
      this.points = new THREE.Points(this.geometry, this.material);
      this.scene.add(this.points);
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aColor.needsUpdate = true;
    this.geometry.attributes.aOpacity.needsUpdate = true;
    this.geometry.attributes.aScale.needsUpdate = true;
    this.geometry.attributes.aRotation.needsUpdate = true;
  }

  /** Clear all splats from the scene */
  clearSplats(): void {
    if (this.points) {
      this.scene.remove(this.points);
      this.points.geometry.dispose();
      (this.points.material as THREE.Material).dispose();
      this.points = null;
      this.geometry = null;
      this.material = null;
    }
  }

  /** Show/hide grid */
  showGrid(visible: boolean): void {
    if (visible && !this.gridHelper) {
      this.gridHelper = new THREE.GridHelper(20, 40, 0x333355, 0x222244);
      this.gridHelper.position.y = -2;
      this.scene.add(this.gridHelper);
    } else if (!visible && this.gridHelper) {
      this.scene.remove(this.gridHelper);
      this.gridHelper.dispose();
      this.gridHelper = null;
    }
  }

  /** Show/hide axes */
  showAxes(visible: boolean): void {
    if (visible && !this.axesHelper) {
      this.axesHelper = new THREE.AxesHelper(3);
      this.scene.add(this.axesHelper);
    } else if (!visible && this.axesHelper) {
      this.scene.remove(this.axesHelper);
      this.axesHelper.dispose();
      this.axesHelper = null;
    }
  }

  /** Set background color */
  setBackground(color: string): void {
    this.scene.background = new THREE.Color(color);
    this.renderer.setClearColor(color);
  }

  /** Render a single frame */
  render(): void {
    // Update shader uniforms
    if (this.material) {
      this.material.uniforms.uProjection.value = this.camera.projectionMatrix;
      this.material.uniforms.uModelView.value = this.camera.matrixWorldInverse;
    }

    this.renderer.render(this.scene, this.camera);
  }

  /** Start the render loop, returns FPS */
  startRenderLoop(onFrame?: (fps: number) => void): void {
    let frameCount = 0;
    let lastTime = performance.now();

    const animate = () => {
      this.animationFrameId = requestAnimationFrame(animate);
      this.render();

      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (now - lastTime));
        if (onFrame) onFrame(fps);
        frameCount = 0;
        lastTime = now;
      }
    };

    animate();
  }

  /** Stop the render loop */
  stopRenderLoop(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = 0;
    }
  }

  /** Handle window resize */
  resize(width: number, height: number): void {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  /** Raycast to find splats near a screen position */
  raycast(screenX: number, screenY: number, splats: GaussianSplat[]): GaussianSplat[] {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((screenX - rect.left) / rect.width) * 2 - 1,
      -((screenY - rect.top) / rect.height) * 2 + 1,
    );

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, this.camera);

    // Find splats close to the ray
    const ray = raycaster.ray;
    const results: GaussianSplat[] = [];

    for (const splat of splats) {
      const point = new THREE.Vector3(...splat.position);
      const distance = ray.distanceToPoint(point);
      if (distance < 0.3) {
        results.push(splat);
      }
    }

    return results;
  }

  /** Get estimated GPU memory usage */
  getMemoryUsage(): string {
    if (!this.geometry) return '0 MB';
    const posAttr = this.geometry.getAttribute('position');
    const byteCount = posAttr ? posAttr.array.byteLength * 5 : 0; // 5 attributes
    return `${(byteCount / (1024 * 1024)).toFixed(1)} MB`;
  }

  /** Dispose all resources */
  dispose(): void {
    this.stopRenderLoop();
    this.clearSplats();
    if (this.gridHelper) {
      this.scene.remove(this.gridHelper);
      this.gridHelper.dispose();
    }
    if (this.axesHelper) {
      this.scene.remove(this.axesHelper);
      this.axesHelper.dispose();
    }
    this.renderer.dispose();
  }
}
