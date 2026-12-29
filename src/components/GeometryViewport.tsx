import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  Box,
  Minimize2,
  Sparkles,
  SquareDashedBottom,
} from 'lucide-react';
import {
  SHAPE_DATA,
  type AnalysisFlags,
  type Dimensions,
  type ShapeId,
} from '../data/shapes';
import { buildShapeMeshes, disposeObject3D } from '../three/buildGeometry';
import { Net2DView } from './Net2DView';

interface GeometryViewportProps {
  shape: ShapeId;
  dims: Dimensions;
  flags: AnalysisFlags;
  isNetOpen: boolean;
  onToggleNet: () => void;
  onResetTalk: () => void;
}

const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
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

export function GeometryViewport({
  shape,
  dims,
  flags,
  isNetOpen,
  onToggleNet,
  onResetTalk,
}: GeometryViewportProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const shapeMeshRef = useRef<THREE.Group | null>(null);
  const analysisGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  const isNetOpenRef = useRef(isNetOpen);
  isNetOpenRef.current = isNetOpen;

  const isDraggingRef = useRef(false);
  const prevMouseRef = useRef({ x: 0, y: 0 });
  const angleXRef = useRef(1.05);
  const angleYRef = useRef(0.75);
  const distanceRef = useRef(11.5);
  const camTargetRef = useRef<{ x: number; y: number; d: number } | null>(null);
  const spawnStartRef = useRef(performance.now());
  const prevShapeRef = useRef<ShapeId>(shape);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe0f2fe);
    sceneRef.current = scene;

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    cameraRef.current = camera;

    const updateCam = () => {
      const d = distanceRef.current;
      const ax = angleXRef.current;
      const ay = angleYRef.current;
      camera.position.x = d * Math.sin(ax) * Math.sin(ay);
      camera.position.y = d * Math.cos(ax);
      camera.position.z = d * Math.sin(ax) * Math.cos(ay);
      camera.lookAt(0, 0, 0);
    };
    updateCam();

    const renderer = new THREE.WebGLRenderer({ antialias: !isSoftwareGl });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setSize(w, h);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const gridHelper = new THREE.GridHelper(16, 16, 0x38bdf8, 0xbae6fd);
    gridHelper.position.y = -2.4;
    scene.add(gridHelper);

    // Skala * Math.PI menyamakan kecerahan pencahayaan Three.js 0.188 dengan Three.js r128 pada file HTML
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85 * Math.PI);
    scene.add(ambientLight);
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9 * Math.PI);
    dirLight1.position.set(10, 20, 15);
    scene.add(dirLight1);
    const dirLight2 = new THREE.DirectionalLight(0xfef08a, 0.45 * Math.PI);
    dirLight2.position.set(-12, -10, -10);
    scene.add(dirLight2);

    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      angleYRef.current -= (e.clientX - prevMouseRef.current.x) * 0.008;
      angleXRef.current -= (e.clientY - prevMouseRef.current.y) * 0.008;
      angleXRef.current = Math.max(0.15, Math.min(Math.PI - 0.15, angleXRef.current));
      updateCam();
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        prevMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || e.touches.length !== 1) return;
      angleYRef.current -= (e.touches[0].clientX - prevMouseRef.current.x) * 0.01;
      angleXRef.current -= (e.touches[0].clientY - prevMouseRef.current.y) * 0.01;
      angleXRef.current = Math.max(0.15, Math.min(Math.PI - 0.15, angleXRef.current));
      updateCam();
      prevMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    const onTouchEnd = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd);

    const handleResize = () => {
      if (!container.parentElement) return;
      const nw = Math.max(container.parentElement.clientWidth, 1);
      const nh = Math.max(container.parentElement.clientHeight, 1);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(handleResize);
    if (container.parentElement) ro.observe(container.parentElement);

    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const animate = () => {
      if (disposed) return;
      const now = performance.now();

      if (isDraggingRef.current) camTargetRef.current = null;
      const ct = camTargetRef.current;
      if (ct) {
        angleXRef.current += (ct.x - angleXRef.current) * 0.1;
        angleYRef.current += (ct.y - angleYRef.current) * 0.1;
        distanceRef.current += (ct.d - distanceRef.current) * 0.1;
        updateCam();
        if (Math.abs(ct.x - angleXRef.current) < 0.002 && Math.abs(ct.y - angleYRef.current) < 0.002) {
          camTargetRef.current = null;
        }
      } else if (!isDraggingRef.current && !isNetOpenRef.current) {
        angleYRef.current += isSoftwareGl ? 0 : 0.0035;
        updateCam();
      }

      const k = Math.min(1, (now - spawnStartRef.current) / 700);
      const s = Math.max(0.001, easeOutBack(k));
      const bob = Math.sin(now / 900) * 0.08 * k;

      [shapeMeshRef.current, analysisGroupRef.current].forEach((g) => {
        if (!g) return;
        g.scale.setScalar(s);
        g.position.y = bob;
        g.rotation.y = (1 - k) * 1.2;
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    spawnStartRef.current = performance.now();
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      if (shapeMeshRef.current) disposeObject3D(shapeMeshRef.current);
      if (analysisGroupRef.current) disposeObject3D(analysisGroupRef.current);
      gridHelper.geometry.dispose();
      (gridHelper.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (shapeMeshRef.current) {
      scene.remove(shapeMeshRef.current);
      disposeObject3D(shapeMeshRef.current);
    }
    if (analysisGroupRef.current) {
      scene.remove(analysisGroupRef.current);
      disposeObject3D(analysisGroupRef.current);
    }

    const { shapeMesh, analysisGroup } = buildShapeMeshes(shape, dims, flags);
    scene.add(shapeMesh);
    scene.add(analysisGroup);
    shapeMeshRef.current = shapeMesh;
    analysisGroupRef.current = analysisGroup;

    if (prevShapeRef.current !== shape) {
      spawnStartRef.current = performance.now();
      prevShapeRef.current = shape;
    }
  }, [shape, dims, flags]);

  useEffect(() => {
    if (!isNetOpen && containerRef.current?.parentElement && cameraRef.current && rendererRef.current) {
      const w = Math.max(containerRef.current.parentElement.clientWidth, 1);
      const h = Math.max(containerRef.current.parentElement.clientHeight, 1);
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    }
  }, [isNetOpen]);

  const handleResetCamera = () => {
    const TWO_PI = Math.PI * 2;
    let y = ((angleYRef.current % TWO_PI) + TWO_PI) % TWO_PI;
    if (y > Math.PI) y -= TWO_PI;
    angleYRef.current = y;
    camTargetRef.current = { x: 1.05, y: 0.75, d: 11.5 };
    onResetTalk();
  };

  const data = SHAPE_DATA[shape];

  return (
    <div className="cartoon-card relative overflow-hidden bg-sky-100 h-[440px] sm:h-[470px] flex items-center justify-center">
      {/* Badge Instruksi Interaksi */}
      <div className="absolute top-3.5 left-3.5 bg-white/95 border-2 border-slate-800 px-3 py-1.5 rounded-xl text-xs font-extrabold text-slate-800 pointer-events-none flex items-center gap-2 z-20 shadow-[3px_3px_0px_#1e293b]">
        {isNetOpen ? (
          <>
            <SquareDashedBottom className="w-3.5 h-3.5 text-orange-500" aria-hidden="true" />
            <span>Tampilan Jaring-Jaring 2D Datar</span>
          </>
        ) : (
          <>
            <Sparkles className="w-3.5 h-3.5 text-orange-500" aria-hidden="true" />
            <span>Geser layar untuk memutar 3D</span>
          </>
        )}
      </div>

      {/* Badge Nama Bangun Aktif di Pojok Kanan Atas Canvas */}
      <div className="absolute top-3.5 right-3.5 bg-yellow-300 border-2 border-slate-800 px-3.5 py-1.5 rounded-xl text-xs font-cartoon font-bold text-slate-900 pointer-events-none z-20 shadow-[3px_3px_0px_#1e293b]">
        {isNetOpen ? data.netBadge : data.badge}
      </div>

      {/* Tombol Reset Kamera (Khusus Mode 3D) */}
      {!isNetOpen && (
        <button
          type="button"
          onClick={handleResetCamera}
          className="cartoon-btn absolute bottom-3.5 right-3.5 bg-white hover:bg-amber-100 text-slate-800 px-3 py-1.5 text-xs font-extrabold z-20 flex items-center gap-1.5"
        >
          <Minimize2 className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
          Reset Sudut
        </button>
      )}

      {/* Legenda Garis Lipatan (Khusus Mode Jaring-Jaring 2D) */}
      {isNetOpen && (
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 pointer-events-none z-20">
          <div className="bg-white/95 border-2 border-slate-800 px-3 py-1.5 rounded-xl text-[11px] font-extrabold text-slate-800 flex items-center gap-3 shadow-[3px_3px_0px_#1e293b]">
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-slate-800 inline-block" /> Garis Potong
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 border-b-2 border-dashed border-orange-600 inline-block" /> Garis Lipatan (Rusuk)
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleNet}
            className="pointer-events-auto cartoon-btn bg-yellow-300 hover:bg-yellow-200 text-slate-900 px-3 py-1.5 text-xs font-extrabold flex items-center gap-1.5"
          >
            <Box className="w-3.5 h-3.5 text-orange-600" aria-hidden="true" />
            Lipat ke 3D
          </button>
        </div>
      )}

      {/* Container 3D Three.js */}
      <div
        ref={containerRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing ${isNetOpen ? 'hidden' : 'view-swap'}`}
      />

      {/* Container Jaring-Jaring 2D Datar (SVG Presisi) */}
      {isNetOpen && (
        <div className="w-full h-full grid-paper-2d flex items-center justify-center p-6 pt-14 pb-14 view-swap">
          <Net2DView shape={shape} dims={dims} />
        </div>
      )}
    </div>
  );
}
