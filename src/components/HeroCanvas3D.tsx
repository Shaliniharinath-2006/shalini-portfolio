import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  detectSoftwareWebGL,
  prefersReducedMotion,
  scheduleAfterSoftwareDraw,
} from '../utils/webgl';

// Pre-allocated math helpers outside render loop (zero GC)
const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();

/**
 * Hero 3D sculptural background:
 * Composite architectural astrolabe sculpture + instanced atmospheric data
 * nodes reacting smoothly to pointer movement with RoomEnvironment PBR reflections.
 */
export function HeroCanvas3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = prefersReducedMotion();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080d25, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 11.5);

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
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x080d25, 0);
    container.appendChild(renderer.domElement);

    // Procedural studio environment for crisp metallic & optical-glass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // 3-point balanced warm/cool architectural lighting
    const hemiLight = new THREE.HemisphereLight(0xdcebfa, 0x080d25, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf7f4ed, 2.0);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x315dad, 9, 24);
    rimLight.position.set(-5, 3, 4);
    scene.add(rimLight);

    const pointerLight = new THREE.PointLight(0xdcebfa, 6, 18);
    pointerLight.position.set(2, 1, 6);
    scene.add(pointerLight);

    // Composite 7-part architectural orbital sculpture (positioned left-of-center depth layer)
    const sculpture = new THREE.Group();
    sculpture.position.set(-1.8, 0.25, -1.6);
    scene.add(sculpture);

    const brushedRoyalMat = new THREE.MeshPhysicalMaterial({
      color: 0x315dad,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.6,
    });

    const champagneIvoryMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1ebdd,
      metalness: 0.72,
      roughness: 0.34,
      clearcoat: 0.4,
    });

    const midnightSlateMat = new THREE.MeshStandardMaterial({
      color: 0x101a38,
      metalness: 0.42,
      roughness: 0.58,
    });

    const glassCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xdcebfa,
      metalness: 0.1,
      roughness: 0.12,
      transparent: true,
      opacity: isSoftwareGl ? 0.35 : 0.48,
      clearcoat: 1.0,
      ior: 1.52,
    });

    // Part 1: Outer orbital meridian ring
    const outerRingGeo = new THREE.TorusGeometry(3.3, 0.045, 20, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, brushedRoyalMat);
    outerRing.rotation.set(Math.PI * 0.28, Math.PI * 0.15, 0);
    sculpture.add(outerRing);

    // Part 2: Mid-inclined ivory calibration ring
    const midRingGeo = new THREE.TorusGeometry(2.55, 0.032, 18, 84);
    const midRing = new THREE.Mesh(midRingGeo, champagneIvoryMat);
    midRing.rotation.set(-Math.PI * 0.32, Math.PI * 0.42, 0.4);
    sculpture.add(midRing);

    // Part 3: Inner gimbal band
    const innerRingGeo = new THREE.TorusGeometry(1.78, 0.055, 16, 72);
    const innerRing = new THREE.Mesh(innerRingGeo, midnightSlateMat);
    innerRing.rotation.set(Math.PI * 0.48, -Math.PI * 0.2, 0.25);
    sculpture.add(innerRing);

    // Part 4: Faceted optical polyhedron core
    const coreGeo = new THREE.OctahedronGeometry(0.95, 1);
    const coreMesh = new THREE.Mesh(coreGeo, glassCoreMat);
    sculpture.add(coreMesh);

    // Part 5: Architectural wireframe cage around core
    const cageEdges = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.25, 0));
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xdcebfa,
      transparent: true,
      opacity: 0.32,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    sculpture.add(cageLines);

    // Part 6 & 7: Twin satellite calibration nodes riding the rings
    const satGeo = new THREE.IcosahedronGeometry(0.14, 1);
    const satA = new THREE.Mesh(satGeo, champagneIvoryMat);
    const satB = new THREE.Mesh(satGeo, brushedRoyalMat);
    sculpture.add(satA, satB);

    // Secondary sculpted accent arch on far right backdrop
    const rightSculpture = new THREE.Group();
    rightSculpture.position.set(4.5, -1.3, -3.2);
    const rightRingGeo = new THREE.TorusGeometry(2.1, 0.025, 16, 72);
    const rightRing = new THREE.Mesh(rightRingGeo, brushedRoyalMat);
    rightRing.rotation.set(0.7, -0.5, 0.2);
    const rightInnerGeo = new THREE.TorusGeometry(1.4, 0.018, 14, 64);
    const rightInner = new THREE.Mesh(rightInnerGeo, champagneIvoryMat);
    rightInner.rotation.set(-0.5, 0.8, 0);
    rightSculpture.add(rightRing, rightInner);
    scene.add(rightSculpture);

    // Instanced subtle atmospheric data nodes (72 instances -> single draw call)
    const nodeCount = 72;
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xdcebfa,
      roughness: 0.35,
      metalness: 0.6,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    instancedNodes.frustumCulled = false;

    const basePositions: Array<{ x: number; y: number; z: number; phase: number; scale: number }> = [];
    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 14;
      const y = (Math.cos(i * 78.233) * 19234.123 % 1) * 8;
      const z = -1.5 - Math.abs(Math.sin(i * 4.31)) * 6.5;
      const scale = 0.65 + (i % 5) * 0.22;
      basePositions.push({ x, y, z, phase: i * 0.45, scale });

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, _dummy.matrix);

      _targetColor.setHex(i % 3 === 0 ? 0xf7f4ed : i % 3 === 1 ? 0xdcebfa : 0x4e7fd4);
      instancedNodes.setColorAt(i, _targetColor);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    scene.add(instancedNodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking with exponential damping
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Pause rendering when hero scrolls out of view
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        const dampFactor = 1 - Math.exp(-4 * delta);
        smoothMouseX += (targetMouseX - smoothMouseX) * dampFactor;
        smoothMouseY += (targetMouseY - smoothMouseY) * dampFactor;

        if (!reducedMotion) {
          outerRing.rotation.z = elapsed * 0.14;
          midRing.rotation.x = -Math.PI * 0.32 + elapsed * 0.18;
          innerRing.rotation.y = -Math.PI * 0.2 - elapsed * 0.22;
          coreMesh.rotation.y = elapsed * 0.28;
          coreMesh.rotation.x = elapsed * 0.16;
          cageLines.rotation.y = -elapsed * 0.18;
          cageLines.rotation.z = elapsed * 0.11;

          satA.position.set(
            Math.cos(elapsed * 0.55) * 3.3,
            Math.sin(elapsed * 0.55) * 1.4,
            Math.sin(elapsed * 0.55) * 2.1
          );
          satB.position.set(
            Math.sin(elapsed * 0.72) * 2.55,
            Math.cos(elapsed * 0.72) * 2.0,
            Math.cos(elapsed * 0.72) * 1.3
          );

          rightRing.rotation.z = -elapsed * 0.12;
          rightInner.rotation.y = elapsed * 0.2;

          for (let i = 0; i < nodeCount; i++) {
            const p = basePositions[i];
            _dummy.position.set(
              p.x + Math.sin(elapsed * 0.35 + p.phase) * 0.18,
              p.y + Math.cos(elapsed * 0.42 + p.phase) * 0.22,
              p.z
            );
            _dummy.rotation.set(elapsed * 0.3 + p.phase, elapsed * 0.25, 0);
            _dummy.scale.setScalar(p.scale);
            _dummy.updateMatrix();
            instancedNodes.setMatrixAt(i, _dummy.matrix);
          }
          instancedNodes.instanceMatrix.needsUpdate = true;
        }

        // Smooth mouse-responsive lighting & camera parallax
        sculpture.rotation.y = smoothMouseX * 0.24;
        sculpture.rotation.x = -smoothMouseY * 0.18;
        pointerLight.position.x = smoothMouseX * 6;
        pointerLight.position.y = smoothMouseY * 4 + 1;
        camera.position.x = smoothMouseX * 0.55;
        camera.position.y = 0.3 + smoothMouseY * 0.35;
        camera.lookAt(0, 0, -1);

        renderer.render(scene, camera);
      }

      if (reducedMotion) return;

      if (isSoftwareGl) {
        scheduleAfterSoftwareDraw(renderer, renderFrame, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      outerRingGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      coreGeo.dispose();
      cageEdges.dispose();
      satGeo.dispose();
      rightRingGeo.dispose();
      rightInnerGeo.dispose();
      nodeGeo.dispose();

      brushedRoyalMat.dispose();
      champagneIvoryMat.dispose();
      midnightSlateMat.dispose();
      glassCoreMat.dispose();
      cageMat.dispose();
      nodeMat.dispose();
      envRT.dispose();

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
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
    />
  );
}
