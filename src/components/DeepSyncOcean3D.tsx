import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  detectSoftwareWebGL,
  prefersReducedMotion,
  scheduleAfterSoftwareDraw,
} from '../utils/webgl';

interface DepthZone {
  id: string;
  label: string;
  range: string;
  cameraY: number;
  targetY: number;
  speciesNote: string;
}

const DEPTH_ZONES: DepthZone[] = [
  {
    id: 'epipelagic',
    label: 'Sunlight Zone',
    range: '0 – 200 m',
    cameraY: 4.8,
    targetY: 1.6,
    speciesNote: 'Surface currents · Pelagic marine species & thermal profiles',
  },
  {
    id: 'mesopelagic',
    label: 'Twilight Zone',
    range: '200 – 1,000 m',
    cameraY: 2.8,
    targetY: 0.4,
    speciesNote: 'Thermocline transition · Vertical migration corridors',
  },
  {
    id: 'bathypelagic',
    label: 'Midnight Zone',
    range: '1,000 – 4,000 m',
    cameraY: 1.2,
    targetY: -0.9,
    speciesNote: 'Deep ocean basins · Hydrographic sensor arrays',
  },
  {
    id: 'abyssal',
    label: 'Bathymetric Floor',
    range: '4,000 m+',
    cameraY: 2.2,
    targetY: -1.6,
    speciesNote: 'Seafloor relief · Trench contours & benthic observations',
  },
];

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export function DeepSyncOcean3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeZone, setActiveZone] = useState<DepthZone>(DEPTH_ZONES[0]);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const zoneRef = useRef<DepthZone>(DEPTH_ZONES[0]);
  zoneRef.current = activeZone;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = prefersReducedMotion();

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080d25);
    scene.fog = new THREE.FogExp2(0x080d25, 0.055);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(7.4, 4.8, 7.6);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // Balanced warm/cool lighting rig
    const hemi = new THREE.HemisphereLight(0xdcebfa, 0x080d25, 1.1);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xf7f4ed, 1.85);
    key.position.set(6, 9, 5);
    scene.add(key);

    const rim = new THREE.PointLight(0x315dad, 12, 24);
    rim.position.set(-6, 3, -4);
    scene.add(rim);

    const oceanGroup = new THREE.Group();
    scene.add(oceanGroup);

    // 1. Procedural Bathymetric Seafloor Terrain
    const terrainGeo = new THREE.PlaneGeometry(11, 11, 56, 56);
    terrainGeo.rotateX(-Math.PI / 2);
    const pos = terrainGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const ridge =
        Math.sin(x * 0.55) * Math.cos(z * 0.48) * 0.85 +
        Math.sin((x + z) * 0.9) * 0.28 -
        Math.exp(-((x - 1.4) ** 2 + (z + 1.1) ** 2) * 0.22) * 1.35;
      const y = -2.0 + ridge;
      pos.setY(i, y);

      const t = THREE.MathUtils.clamp((y + 3.2) / 2.4, 0, 1);
      _color.setHex(0x0b1636).lerp(new THREE.Color(0x315dad), t * 0.72);
      colors[i * 3] = _color.r;
      colors[i * 3 + 1] = _color.g;
      colors[i * 3 + 2] = _color.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.76,
      metalness: 0.14,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    oceanGroup.add(terrainMesh);

    // Topographic contour wireframe overlay slightly raised above seabed (no Z-fighting)
    const contourMat = new THREE.MeshBasicMaterial({
      color: 0xdcebfa,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const contourMesh = new THREE.Mesh(terrainGeo, contourMat);
    contourMesh.position.y = 0.03;
    oceanGroup.add(contourMesh);

    // 2. Layered Depth Strata Planes (4 translucent oceanographic strata)
    const strataLevels = [2.1, 0.8, -0.5];
    const strataGeo = new THREE.PlaneGeometry(10.8, 10.8);
    strataGeo.rotateX(-Math.PI / 2);
    const strataMats: THREE.MeshPhysicalMaterial[] = [];
    strataLevels.forEach((levelY, idx) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: idx === 0 ? 0xdcebfa : idx === 1 ? 0x6c96db : 0x315dad,
        roughness: 0.15,
        metalness: 0.05,
        transparent: true,
        opacity: idx === 0 ? 0.17 : 0.1,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      strataMats.push(mat);
      const plane = new THREE.Mesh(strataGeo, mat);
      plane.position.y = levelY;
      plane.renderOrder = 3 + idx;
      oceanGroup.add(plane);
    });

    // 3. Composite Multi-Part Oceanographic Sensor Buoys (4 stations)
    const buoyCoords = [
      [-2.8, -1.6],
      [2.4, -2.1],
      [-1.5, 2.5],
      [3.1, 1.8],
    ];
    const mastGeo = new THREE.CylinderGeometry(0.025, 0.025, 3.8, 10);
    const collarGeo = new THREE.CylinderGeometry(0.16, 0.2, 0.22, 16);
    const beaconGeo = new THREE.OctahedronGeometry(0.13, 0);
    const anchorGeo = new THREE.CylinderGeometry(0.24, 0.3, 0.18, 12);

    const mastMat = new THREE.MeshStandardMaterial({
      color: 0xdcebfa,
      metalness: 0.82,
      roughness: 0.24,
    });
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xf7f4ed,
      metalness: 0.3,
      roughness: 0.55,
    });
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0x6ea4ff,
      emissive: 0x315dad,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.6,
    });

    buoyCoords.forEach(([bx, bz]) => {
      const buoyGroup = new THREE.Group();
      buoyGroup.position.set(bx, -2.0, bz);

      const anchor = new THREE.Mesh(anchorGeo, collarMat);
      anchor.position.y = 0.09;

      const mast = new THREE.Mesh(mastGeo, mastMat);
      mast.position.y = 2.0;

      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.position.y = 3.95;

      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.y = 4.25;

      buoyGroup.add(anchor, mast, collar, beacon);
      oceanGroup.add(buoyGroup);
    });

    // 4. Marine Species Migration Paths (smooth curved TubeGeometry)
    const pathCurves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 1.4, -2.6),
        new THREE.Vector3(-1.4, 0.9, -0.4),
        new THREE.Vector3(1.8, 1.6, 0.9),
        new THREE.Vector3(4.2, 0.7, 2.8),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.6, -0.2, 2.9),
        new THREE.Vector3(-0.6, 0.3, 1.1),
        new THREE.Vector3(2.2, -0.6, -1.2),
        new THREE.Vector3(4.3, -0.1, -2.8),
      ]),
    ];
    const tubeGeos: THREE.TubeGeometry[] = [];
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0xf1ebdd,
      emissive: 0x315dad,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.4,
      transparent: true,
      opacity: 0.82,
    });
    pathCurves.forEach((curve) => {
      const geo = new THREE.TubeGeometry(curve, 64, 0.032, 8, false);
      tubeGeos.push(geo);
      oceanGroup.add(new THREE.Mesh(geo, tubeMat));
    });

    // 5. Instanced Marine Species Data Points (64 instances)
    const speciesCount = 64;
    const speciesGeo = new THREE.OctahedronGeometry(0.08, 1);
    const speciesMat = new THREE.MeshStandardMaterial({
      color: 0xdcebfa,
      emissive: 0x315dad,
      emissiveIntensity: 0.4,
      roughness: 0.28,
      metalness: 0.5,
    });
    const speciesMesh = new THREE.InstancedMesh(speciesGeo, speciesMat, speciesCount);
    speciesMesh.frustumCulled = false;

    const speciesSeeds = Array.from({ length: speciesCount }, (_, i) => ({
      angle: (i / speciesCount) * Math.PI * 2,
      radius: 1.2 + ((i * 37) % 100) * 0.032,
      baseY: -1.1 + ((i * 23) % 100) * 0.03,
      speed: 0.16 + (i % 5) * 0.045,
      scale: 0.75 + (i % 4) * 0.22,
    }));

    speciesSeeds.forEach((s, i) => {
      _dummy.position.set(Math.cos(s.angle) * s.radius, s.baseY, Math.sin(s.angle) * s.radius);
      _dummy.scale.setScalar(s.scale);
      _dummy.updateMatrix();
      speciesMesh.setMatrixAt(i, _dummy.matrix);
      _color.setHex(i % 2 === 0 ? 0xf7f4ed : 0xdcebfa);
      speciesMesh.setColorAt(i, _color);
    });
    speciesMesh.instanceMatrix.needsUpdate = true;
    if (speciesMesh.instanceColor) speciesMesh.instanceColor.needsUpdate = true;
    oceanGroup.add(speciesMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer drag orbit interaction
    let dragging = false;
    let prevX = 0;
    let targetYaw = 0.52;
    let currentYaw = 0.52;
    let currentCamY = DEPTH_ZONES[0].cameraY;
    let currentTargetY = DEPTH_ZONES[0].targetY;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      targetYaw += dx * 0.0065;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!dragging && !reducedMotion) {
        targetYaw += delta * 0.14;
      }

      const damp = 1 - Math.exp(-4.5 * delta);
      currentYaw += (targetYaw - currentYaw) * damp;
      currentCamY += (zoneRef.current.cameraY - currentCamY) * damp;
      currentTargetY += (zoneRef.current.targetY - currentTargetY) * damp;

      const orbitRadius = 9.8;
      camera.position.set(
        Math.sin(currentYaw) * orbitRadius,
        currentCamY,
        Math.cos(currentYaw) * orbitRadius
      );
      camera.lookAt(0, currentTargetY, 0);

      if (!reducedMotion) {
        for (let i = 0; i < speciesCount; i++) {
          const s = speciesSeeds[i];
          const a = s.angle + elapsed * s.speed;
          _dummy.position.set(
            Math.cos(a) * s.radius,
            s.baseY + Math.sin(elapsed * 0.9 + i) * 0.16,
            Math.sin(a) * s.radius
          );
          _dummy.rotation.set(0, -a, 0);
          _dummy.scale.setScalar(s.scale);
          _dummy.updateMatrix();
          speciesMesh.setMatrixAt(i, _dummy.matrix);
        }
        speciesMesh.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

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
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      terrainGeo.dispose();
      terrainMat.dispose();
      contourMat.dispose();
      strataGeo.dispose();
      strataMats.forEach((m) => m.dispose());
      mastGeo.dispose();
      collarGeo.dispose();
      beaconGeo.dispose();
      anchorGeo.dispose();
      mastMat.dispose();
      collarMat.dispose();
      beaconMat.dispose();
      tubeGeos.forEach((g) => g.dispose());
      tubeMat.dispose();
      speciesGeo.dispose();
      speciesMat.dispose();
      envRT.dispose();

      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="relative h-[400px] sm:h-[460px] w-full overflow-hidden rounded-2xl border border-[#DCEBFA]/18 bg-[#080D25]">
      {/* Isolated WebGL Mount Container */}
      <div ref={mountRef} className="h-full w-full" />

      {/* Minimal Top-Left Viewport Title */}
      <div className="pointer-events-none absolute top-4 left-4 rounded-xl bg-[#080D25]/88 px-4 py-2.5 border border-[#DCEBFA]/16">
        <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#DCEBFA]/70">
          Interactive 3D Bathymetry · Drag to Rotate
        </p>
        <p className="mt-0.5 text-xs font-medium text-[#F7F4ED]">
          {activeZone.label} ({activeZone.range})
        </p>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Center Occlusion, No backdrop-blur) */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 w-[min(94%,640px)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#080D25]/92 px-3 py-1 text-[11px] font-medium text-[#DCEBFA] border border-[#DCEBFA]/20 cursor-pointer hover:bg-[#101A38]"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              <span>Depth Layers</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full rounded-2xl bg-[#080D25]/94 p-3 border border-[#DCEBFA]/18 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {DEPTH_ZONES.map((zone) => {
                const selected = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZone(zone)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#DCEBFA] text-[#080D25]'
                        : 'bg-[#101A38] text-[#DCEBFA]/80 hover:text-[#F7F4ED]'
                    }`}
                  >
                    {zone.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-center text-[11px] text-[#DCEBFA]/72">
              {activeZone.speciesNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
