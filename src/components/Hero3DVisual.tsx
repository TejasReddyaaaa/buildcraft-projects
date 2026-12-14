import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Layers, RotateCw } from 'lucide-react';
import { DomainId, PROJECT_DOMAINS } from '../data/projects';

interface Hero3DVisualProps {
  activeDomainId: DomainId;
  onSelectDomain: (id: DomainId) => void;
}

const _targetColor = new THREE.Color();
const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createRadarFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    const cx = 256;
    const cy = 256;

    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 248);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
    grad.addColorStop(0.45, 'rgba(56, 189, 248, 0.08)');
    grad.addColorStop(1, 'rgba(5, 7, 11, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Concentric precision radar rings
    [76, 136, 198, 240].forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle =
        idx === 2 ? 'rgba(56, 189, 248, 0.34)' : 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = idx === 2 ? 1.5 : 1;
      if (idx === 1) ctx.setLineDash([6, 8]);
      else ctx.setLineDash([]);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Radial crosshairs
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 64, cy + Math.sin(a) * 64);
      ctx.lineTo(cx + Math.cos(a) * 240, cy + Math.sin(a) * 240);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createEngravedRingTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    for (let i = 0; i < 72; i++) {
      const x = (i / 72) * canvas.width;
      const major = i % 6 === 0;
      ctx.lineWidth = major ? 2.5 : 1;
      ctx.beginPath();
      ctx.moveTo(x, major ? 18 : 42);
      ctx.lineTo(x, major ? 110 : 86);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(16, 185, 129, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 64);
    ctx.lineTo(canvas.width, 64);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createHexChassisGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const outerR = 1.12;
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(angle) * outerR;
    const y = Math.sin(angle) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  const innerR = 0.74;
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(angle) * innerR;
    const y = Math.sin(angle) * innerR;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.048,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

export function Hero3DVisual({ activeDomainId, onSelectDomain }: Hero3DVisualProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [exploded, setExploded] = useState(false);

  const activeDomain =
    PROJECT_DOMAINS.find((d) => d.id === activeDomainId) || PROJECT_DOMAINS[0];

  const accentHexRef = useRef<string>(activeDomain.accentHex);
  const activeIndexRef = useRef<number>(
    Math.max(
      0,
      PROJECT_DOMAINS.findIndex((d) => d.id === activeDomainId)
    )
  );
  const explodedRef = useRef<boolean>(false);

  useEffect(() => {
    accentHexRef.current = activeDomain.accentHex;
    activeIndexRef.current = Math.max(
      0,
      PROJECT_DOMAINS.findIndex((d) => d.id === activeDomainId)
    );
  }, [activeDomain.accentHex, activeDomainId]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070B12');
    scene.fog = new THREE.FogExp2('#070B12', 0.052);

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      60
    );
    camera.position.set(0, 0.48, 6.5);
    camera.lookAt(0, -0.05, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Futuristic warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight('#BAE6FD', '#0F172A', 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF7ED', 2.4);
    keyLight.position.set(4.6, 6.2, 5.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(accentHexRef.current, 2.8);
    rimLight.position.set(-4.5, -1.6, -4.5);
    scene.add(rimLight);

    const cyanFill = new THREE.DirectionalLight('#38BDF8', 1.25);
    cyanFill.position.set(3.2, -2.5, 2.2);
    scene.add(cyanFill);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const ringTexture = createEngravedRingTexture(maxAnisotropy);
    const radarTexture = createRadarFloorTexture(maxAnisotropy);

    // Calibrated PBR materials (>= 0.25 roughness/metalness contrast)
    const obsidianTitaniumMat = new THREE.MeshStandardMaterial({
      color: '#1E293B',
      metalness: 0.9,
      roughness: 0.2,
    });

    const engravedGimbalMat = new THREE.MeshStandardMaterial({
      color: '#E2E8F0',
      metalness: 0.78,
      roughness: 0.28,
      map: ringTexture,
    });

    const carbonMat = new THREE.MeshStandardMaterial({
      color: '#334155',
      metalness: 0.18,
      roughness: 0.78,
    });

    const accentMetalMat = new THREE.MeshStandardMaterial({
      color: accentHexRef.current,
      emissive: accentHexRef.current,
      emissiveIntensity: 0.75,
      metalness: 0.55,
      roughness: 0.18,
    });

    const holoWireMat = new THREE.MeshBasicMaterial({
      color: '#38BDF8',
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });

    const crystalShellMat = new THREE.MeshPhysicalMaterial({
      color: accentHexRef.current,
      metalness: 0.04,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.72,
      thickness: 1.5,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 1.0,
      depthWrite: !isSoftwareGl,
    });

    // Multi-part futuristic architectural core assembly
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // 1. Front & rear split hex-titanium armor plates (separate cleanly in exploded view)
    const hexChassisGeo = createHexChassisGeometry();
    const frontChassis = new THREE.Mesh(hexChassisGeo, obsidianTitaniumMat);
    frontChassis.castShadow = !isSoftwareGl;
    frontChassis.receiveShadow = !isSoftwareGl;
    heroGroup.add(frontChassis);

    const rearChassis = new THREE.Mesh(hexChassisGeo, carbonMat);
    rearChassis.scale.setScalar(0.86);
    rearChassis.position.z = -0.22;
    heroGroup.add(rearChassis);

    // 2. Optical crystal prism
    const crystalGeo = new THREE.OctahedronGeometry(0.62, 0);
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalShellMat);
    crystalMesh.renderOrder = 2;
    heroGroup.add(crystalMesh);

    // 3. Holographic geodesic wire shell
    const holoCageGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const holoCage = new THREE.Mesh(holoCageGeo, holoWireMat);
    heroGroup.add(holoCage);

    // 4. Luminous metallic energy core
    const innerCoreGeo = new THREE.IcosahedronGeometry(0.32, 0);
    const innerCore = new THREE.Mesh(innerCoreGeo, accentMetalMat);
    heroGroup.add(innerCore);

    // 5. Machined equatorial gimbal ring
    const outerGimbalGeo = new THREE.TorusGeometry(1.66, 0.072, 20, 96);
    const outerGimbal = new THREE.Mesh(outerGimbalGeo, engravedGimbalMat);
    outerGimbal.rotation.x = Math.PI * 0.36;
    outerGimbal.castShadow = !isSoftwareGl;
    heroGroup.add(outerGimbal);

    // 6. Cross-axis structural stabilizer ring
    const midRingGeo = new THREE.TorusGeometry(2.02, 0.028, 16, 96);
    const midRing = new THREE.Mesh(midRingGeo, carbonMat);
    midRing.rotation.x = -Math.PI * 0.28;
    midRing.rotation.y = Math.PI * 0.22;
    heroGroup.add(midRing);

    // 7. Glowing accent orbital ring
    const accentRingGeo = new THREE.TorusGeometry(1.34, 0.022, 12, 80);
    const accentRing = new THREE.Mesh(accentRingGeo, accentMetalMat);
    accentRing.rotation.y = Math.PI * 0.45;
    heroGroup.add(accentRing);

    // 8. 6 orbiting multi-part domain satellite nodes
    const satellitesGroup = new THREE.Group();
    heroGroup.add(satellitesGroup);

    const satBodyGeo = new THREE.CylinderGeometry(0.11, 0.145, 0.13, 6);
    const satCapGeo = new THREE.OctahedronGeometry(0.088, 0);
    const satMaterials: THREE.MeshStandardMaterial[] = [];
    const satNodes: THREE.Group[] = [];
    const satBasePositions: THREE.Vector3[] = [];

    PROJECT_DOMAINS.forEach((domain, index) => {
      const angle = (index / PROJECT_DOMAINS.length) * Math.PI * 2;
      const nodeGroup = new THREE.Group();
      const radius = 2.02;
      const basePos = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.4,
        Math.sin(angle) * radius
      );
      satBasePositions.push(basePos);
      nodeGroup.position.copy(basePos);

      const housing = new THREE.Mesh(satBodyGeo, obsidianTitaniumMat);
      housing.rotation.x = Math.PI / 2;
      nodeGroup.add(housing);

      const capMat = new THREE.MeshStandardMaterial({
        color: domain.accentHex,
        emissive: domain.accentHex,
        emissiveIntensity: index === activeIndexRef.current ? 1.2 : 0.28,
        metalness: 0.45,
        roughness: 0.22,
      });
      satMaterials.push(capMat);

      const cap = new THREE.Mesh(satCapGeo, capMat);
      cap.position.z = 0.105;
      nodeGroup.add(cap);

      nodeGroup.lookAt(0, 0, 0);
      satellitesGroup.add(nodeGroup);
      satNodes.push(nodeGroup);
    });

    // 9. 48 Instanced futuristic orbital data-shards
    const particleCount = 48;
    const microGeo = new THREE.OctahedronGeometry(0.036, 0);
    const microMat = new THREE.MeshStandardMaterial({
      color: '#7DD3FC',
      emissive: '#0284C7',
      emissiveIntensity: 0.45,
      metalness: 0.7,
      roughness: 0.28,
    });
    const instancedNodes = new THREE.InstancedMesh(microGeo, microMat, particleCount);
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.52 + (i % 5) * 0.18;
      const scale = 0.8 + ((i * 19) % 10) * 0.035;
      _dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.65,
        r * Math.sin(phi) * Math.sin(theta)
      );
      _dummy.rotation.set(i * 0.4, i * 0.7, 0);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, _dummy.matrix);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    instancedNodes.computeBoundingSphere();
    scene.add(instancedNodes);

    // 10. Grounded holographic radar base disc
    const radarGeo = new THREE.PlaneGeometry(5.8, 5.8);
    const radarMat = new THREE.MeshBasicMaterial({
      map: radarTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const radarPlane = new THREE.Mesh(radarGeo, radarMat);
    radarPlane.rotation.x = -Math.PI / 2;
    radarPlane.position.y = -2.22;
    scene.add(radarPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let targetRotY = 0.25;
    let targetRotX = 0.14;
    let currentRotY = 0.25;
    let currentRotX = 0.14;
    let explodeAmount = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        targetRotY += dx * 0.0085;
        targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.006, -0.78, 0.78);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelScheduled();
    };

    const handleContextRestored = () => {
      if (!disposed) scheduleNext();
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointercancel', handlePointerUp);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let resizeRafId = 0;
    let timeoutId = 0;
    let disposed = false;
    let lastW = 0;
    let lastH = 0;
    const clock = new THREE.Clock();

    function applySize(w: number, h: number) {
      if (disposed || (w === lastW && h === lastH)) return;
      lastW = w;
      lastH = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    }

    // Apply initial container dimensions before first frame
    applySize(
      Math.max(1, Math.floor(container.clientWidth)),
      Math.max(1, Math.floor(container.clientHeight))
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      if (w === lastW && h === lastH) return;
      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        applySize(w, h);
      });
    });
    resizeObserver.observe(container);

    function cancelScheduled() {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRafId);
      window.clearTimeout(timeoutId);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            timeoutId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(cb, 80);
          }
        };
        timeoutId = window.setTimeout(poll, 5);
      } else {
        timeoutId = window.setTimeout(cb, 80);
      }
    }

    function updateScene(delta: number, elapsed: number) {
      _targetColor.set(accentHexRef.current);
      const colorBlend = 1 - Math.exp(-5 * delta);
      accentMetalMat.color.lerp(_targetColor, colorBlend);
      accentMetalMat.emissive.lerp(_targetColor, colorBlend);
      crystalShellMat.color.lerp(_targetColor, colorBlend);
      rimLight.color.lerp(_targetColor, colorBlend);
      holoWireMat.color.lerp(_targetColor, colorBlend * 0.5);

      // Smoothly damp exploded view separation
      explodeAmount = THREE.MathUtils.damp(
        explodeAmount,
        explodedRef.current ? 1 : 0,
        5.5,
        delta
      );

      frontChassis.position.z = explodeAmount * 0.65;
      rearChassis.position.z = -0.22 - explodeAmount * 0.68;
      outerGimbal.scale.setScalar(1 + explodeAmount * 0.14);
      holoCage.scale.setScalar(1 + explodeAmount * 0.22);

      for (let i = 0; i < satMaterials.length; i++) {
        const isCurrent = i === activeIndexRef.current;
        satMaterials[i].emissiveIntensity = THREE.MathUtils.damp(
          satMaterials[i].emissiveIntensity,
          isCurrent ? 1.4 : 0.25,
          6,
          delta
        );
        const nextScale = THREE.MathUtils.damp(
          satNodes[i].scale.x,
          isCurrent ? 1.38 : 0.96,
          6,
          delta
        );
        satNodes[i].scale.setScalar(nextScale);
        const radiusMul = 1 + explodeAmount * 0.22;
        satNodes[i].position.set(
          satBasePositions[i].x * radiusMul,
          satBasePositions[i].y * radiusMul,
          satBasePositions[i].z * radiusMul
        );
      }

      if (!isDragging) {
        targetRotY += delta * 0.26;
      }

      currentRotY = THREE.MathUtils.damp(
        currentRotY,
        targetRotY + pointerX * 0.24,
        4.5,
        delta
      );
      currentRotX = THREE.MathUtils.damp(
        currentRotX,
        targetRotX - pointerY * 0.18,
        4.5,
        delta
      );

      heroGroup.rotation.y = currentRotY;
      heroGroup.rotation.x = currentRotX;
      heroGroup.position.y = Math.sin(elapsed * 1.15) * 0.08;

      crystalMesh.rotation.y = -elapsed * 0.5;
      crystalMesh.rotation.z = elapsed * 0.24;
      innerCore.rotation.x = elapsed * 0.65;
      innerCore.rotation.y = elapsed * 0.45;
      holoCage.rotation.y = elapsed * 0.16;
      holoCage.rotation.x = -elapsed * 0.1;

      outerGimbal.rotation.z = elapsed * 0.3;
      midRing.rotation.z = -elapsed * 0.2;
      accentRing.rotation.x = elapsed * 0.38;
      satellitesGroup.rotation.y = elapsed * 0.18;
      instancedNodes.rotation.y = -elapsed * 0.07;
      radarPlane.rotation.z = elapsed * 0.05;
    }

    function scheduleNext() {
      if (disposed) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      updateScene(delta, elapsed);
      renderer.render(scene, camera);
      scheduleNext();
    }

    if (prefersReducedMotion) {
      updateScene(0.016, 0.5);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelScheduled();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointercancel', handlePointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      hexChassisGeo.dispose();
      crystalGeo.dispose();
      holoCageGeo.dispose();
      innerCoreGeo.dispose();
      outerGimbalGeo.dispose();
      midRingGeo.dispose();
      accentRingGeo.dispose();
      satBodyGeo.dispose();
      satCapGeo.dispose();
      microGeo.dispose();
      radarGeo.dispose();

      obsidianTitaniumMat.dispose();
      engravedGimbalMat.dispose();
      carbonMat.dispose();
      accentMetalMat.dispose();
      holoWireMat.dispose();
      crystalShellMat.dispose();
      microMat.dispose();
      radarMat.dispose();
      satMaterials.forEach((m) => m.dispose());

      ringTexture.dispose();
      radarTexture.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px] sm:min-h-[470px] rounded-xl overflow-hidden border border-white/10 bg-[#070B12] flex flex-col">
      {/* Dedicated isolated WebGL canvas container */}
      <div className="relative flex-1 w-full min-h-[320px] overflow-hidden">
        {webglUnavailable ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
            <p className="font-display text-2xl font-bold">{activeDomain.name}</p>
            <p className="mt-2 text-sm text-zinc-400 max-w-sm">{activeDomain.description}</p>
          </div>
        ) : (
          <div
            ref={mountRef}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D futuristic domain architecture model. Drag to rotate."
          />
        )}

        {/* Solid dark HUD caption (zero backdrop-filter over WebGL) */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-3">
          <div className="bg-[#0B101A] border border-white/10 rounded-lg px-3.5 py-2">
            <p className="text-xs font-semibold text-white">{activeDomain.name}</p>
            <p className="text-[11px] font-mono text-emerald-400 tabular-nums mt-0.5">
              Minor {activeDomain.minorRange} · Major {activeDomain.majorRange}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 bg-[#0B101A] border border-white/10 rounded-lg px-2.5 py-1.5 text-[11px] text-zinc-300">
            <RotateCw className="w-3 h-3 text-cyan-400" aria-hidden="true" />
            <span>Drag to orbit 3D</span>
          </div>
        </div>
      </div>

      {/* Unified bottom control dock (solid surface, zero viewport occlusion) */}
      <div className="border-t border-white/10 bg-[#0B101A] px-3 py-2.5 flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Inspect project domains in 3D"
          className="flex items-center gap-1 overflow-x-auto"
        >
          {PROJECT_DOMAINS.map((domain) => {
            const active = domain.id === activeDomainId;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectDomain(domain.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-emerald-500 text-[#05070B] font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {domain.shortName}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setExploded((prev) => !prev)}
          aria-pressed={exploded}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            exploded
              ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
              : 'bg-[#070B12] border-white/10 text-zinc-300 hover:text-white hover:border-white/25'
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{exploded ? 'Assemble' : 'Explode'}</span>
        </button>
      </div>
    </div>
  );
}
