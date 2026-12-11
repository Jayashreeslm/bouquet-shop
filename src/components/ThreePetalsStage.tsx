import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ThreePetalsStageProps {
  scrollVelocityRef: React.MutableRefObject<number>;
  className?: string;
}

interface PetalSeed {
  x: number;
  y: number;
  z: number;
  scale: number;
  speedY: number;
  swayFreq: number;
  swayAmp: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  phase: number;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createProceduralPetalGeometry(): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(0.46, 0.58, 10, 12);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = (y + 0.29) / 0.58;
    const widthProfile = Math.sin(Math.pow(t, 0.7) * Math.PI) * 1.18 + 0.14 * (1 - t);
    const nx = x * widthProfile;

    const cupZ = -(nx * nx) * 1.5 + Math.sin(t * Math.PI) * 0.09;
    const tipCurl = Math.pow(Math.max(0, t - 0.62), 2) * 0.52;

    pos.setXYZ(i, nx, y, cupZ - tipCurl);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export function ThreePetalsStage({ scrollVelocityRef, className = '' }: ThreePetalsStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
    camera.position.set(0, 0, 10.5);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xfff9f2, 0xd98c9b, 1.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4ea, 1.75);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf4dce1, 0.95);
    rimLight.position.set(-6, -3, 4);
    scene.add(rimLight);

    const petalGeo = createProceduralPetalGeometry();
    const petalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.38,
      metalness: 0.02,
      sheen: 0.85,
      sheenRoughness: 0.48,
      sheenColor: new THREE.Color(0xfff9f2),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });

    const petalCount = 44;
    const instancedPetals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    instancedPetals.frustumCulled = false;

    const palette = ['#F4DCE1', '#EAB7C2', '#D98C9B', '#FFF5EE', '#C97B8D'];
    const seeds: PetalSeed[] = [];

    for (let i = 0; i < petalCount; i += 1) {
      const seed: PetalSeed = {
        x: (Math.random() - 0.5) * 12.5,
        y: (Math.random() - 0.5) * 9.0,
        z: (Math.random() - 0.5) * 5.2 - 0.5,
        scale: 0.68 + Math.random() * 0.65,
        speedY: 0.24 + Math.random() * 0.32,
        swayFreq: 0.45 + Math.random() * 0.65,
        swayAmp: 0.45 + Math.random() * 0.6,
        rotSpeedX: (Math.random() - 0.5) * 0.72,
        rotSpeedY: (Math.random() - 0.5) * 0.85,
        rotSpeedZ: (Math.random() - 0.5) * 0.6,
        phase: Math.random() * Math.PI * 2,
      };
      seeds.push(seed);

      _color.set(palette[i % palette.length]);
      instancedPetals.setColorAt(i, _color);
    }

    if (instancedPetals.instanceColor) {
      instancedPetals.instanceColor.needsUpdate = true;
    }
    scene.add(instancedPetals);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 1.1;
      pointerTarget.y = -(e.clientY / window.innerHeight - 0.5) * 0.7;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const clock = new THREE.Clock();
    let frameId = 0;
    let smoothedWind = 0;
    let disposed = false;

    const updatePetals = (elapsed: number, delta: number) => {
      const targetWind = THREE.MathUtils.clamp(scrollVelocityRef.current * 0.045, -1.8, 1.8);
      smoothedWind = THREE.MathUtils.damp(smoothedWind, targetWind, 4.5, delta);

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 3.2, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 3.2, delta);

      camera.position.x = pointerCurrent.x;
      camera.position.y = pointerCurrent.y;
      camera.lookAt(0, 0, 0);

      for (let i = 0; i < petalCount; i += 1) {
        const s = seeds[i];
        s.y -= (s.speedY + Math.abs(smoothedWind) * 0.28) * delta;
        if (s.y < -5.0) {
          s.y = 5.0;
          s.x = (Math.random() - 0.5) * 12.5;
        }

        const swayX = Math.sin(elapsed * s.swayFreq + s.phase) * s.swayAmp;
        const driftZ = Math.cos(elapsed * s.swayFreq * 0.7 + s.phase) * 0.35;

        _dummy.position.set(s.x + swayX + smoothedWind * 0.65, s.y, s.z + driftZ);
        _dummy.rotation.set(
          s.phase + elapsed * s.rotSpeedX + smoothedWind * 0.35,
          s.phase * 0.7 + elapsed * s.rotSpeedY,
          s.phase * 1.3 + elapsed * s.rotSpeedZ,
        );
        _dummy.scale.setScalar(s.scale);
        _dummy.updateMatrix();
        instancedPetals.setMatrixAt(i, _dummy.matrix);
      }
      instancedPetals.instanceMatrix.needsUpdate = true;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      updatePetals(elapsed, delta);
      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }
    };

    updatePetals(0, 0.016);
    renderer.render(scene, camera);

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      petalGeo.dispose();
      petalMat.dispose();
      envTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollVelocityRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
}
