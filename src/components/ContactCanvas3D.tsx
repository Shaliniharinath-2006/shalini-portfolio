import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  detectSoftwareWebGL,
  prefersReducedMotion,
  scheduleAfterSoftwareDraw,
} from '../utils/webgl';

const _dummy = new THREE.Object3D();

/**
 * Subtle 3D geometric undulating field & orbital rings behind the Contact
 * section, paused automatically when out of the viewport.
 */
export function ContactCanvas3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = prefersReducedMotion();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080d25, 0.06);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 80);
    camera.position.set(0, 2.2, 9.2);
    camera.lookAt(0, 0, 0);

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

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x080d25, 0);
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xdcebfa, 0x080d25, 1.0);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0x315dad, 2.2);
    key.position.set(5, 6, 4);
    scene.add(key);

    // Instanced geometric lattice wave (14x9 = 126 instances)
    const cols = 14;
    const rows = 9;
    const count = cols * rows;
    const geo = new THREE.OctahedronGeometry(0.055, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xdcebfa,
      roughness: 0.35,
      metalness: 0.65,
    });
    const lattice = new THREE.InstancedMesh(geo, mat, count);
    lattice.frustumCulled = false;
    scene.add(lattice);

    // Delicate orbital horizon arc
    const arcGeo = new THREE.TorusGeometry(4.8, 0.018, 12, 96);
    const arcMat = new THREE.MeshStandardMaterial({
      color: 0x315dad,
      roughness: 0.28,
      metalness: 0.78,
      transparent: true,
      opacity: 0.55,
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    arcMesh.rotation.set(Math.PI * 0.42, 0.2, 0);
    arcMesh.position.set(0, -0.6, -2.2);
    scene.add(arcMesh);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 680;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) return;
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        let idx = 0;
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            const x = (c - (cols - 1) / 2) * 1.15;
            const z = (r - (rows - 1) / 2) * 1.05 - 1.5;
            const y =
              -1.4 +
              Math.sin(x * 0.45 + elapsed * 0.65) * 0.38 +
              Math.cos(z * 0.5 + elapsed * 0.55) * 0.32;
            _dummy.position.set(x, y, z);
            _dummy.rotation.set(elapsed * 0.25, elapsed * 0.35, 0);
            _dummy.scale.setScalar(1);
            _dummy.updateMatrix();
            lattice.setMatrixAt(idx++, _dummy.matrix);
          }
        }
        lattice.instanceMatrix.needsUpdate = true;
        arcMesh.rotation.z = elapsed * 0.08;
        renderer.render(scene, camera);
      }

      if (reducedMotion) return;
      if (isSoftwareGl) {
        scheduleAfterSoftwareDraw(renderer, tick, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      arcGeo.dispose();
      arcMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
