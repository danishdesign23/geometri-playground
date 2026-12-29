import * as THREE from 'three';
import {
  SHAPE_DATA,
  type AnalysisFlags,
  type Dimensions,
  type ShapeId,
} from '../data/shapes';

export function buildShapeMeshes(
  shape: ShapeId,
  dims: Dimensions,
  flags: AnalysisFlags,
): { shapeMesh: THREE.Group; analysisGroup: THREE.Group } {
  const shapeMesh = new THREE.Group();
  const analysisGroup = new THREE.Group();

  const { dim1, dim2, dim3 } = dims;
  const sf = 0.045;

  const activeColor = flags.faces ? 0xffffff : SHAPE_DATA[shape].colorHex;
  const mainMat = new THREE.MeshPhysicalMaterial({
    color: activeColor,
    metalness: 0.05,
    roughness: 0.32,
    clearcoat: 0.3,
    transparent: true,
    opacity: flags.faces ? 0.65 : 0.96,
    side: THREE.DoubleSide,
  });

  let geom: THREE.BufferGeometry;

  if (shape === 'cube') {
    const s = dim1 * sf;
    geom = new THREE.BoxGeometry(s, s, s);
    shapeMesh.add(new THREE.Mesh(geom, mainMat));
  } else if (shape === 'cuboid') {
    geom = new THREE.BoxGeometry(dim1 * sf, dim3 * sf, dim2 * sf);
    shapeMesh.add(new THREE.Mesh(geom, mainMat));
  } else if (shape === 'pyramid') {
    const rBase = dim1 * sf * 0.7071;
    const h = dim1 * 1.2 * sf;
    geom = new THREE.ConeGeometry(rBase, h, 4);
    const mesh = new THREE.Mesh(geom, mainMat);
    mesh.rotation.y = Math.PI / 4;
    shapeMesh.add(mesh);
  } else if (shape === 'prism') {
    geom = new THREE.CylinderGeometry(dim1 * sf * 0.6, dim1 * sf * 0.6, dim1 * 1.2 * sf, 3);
    shapeMesh.add(new THREE.Mesh(geom, mainMat));
  } else if (shape === 'cylinder') {
    geom = new THREE.CylinderGeometry(dim1 * sf, dim1 * sf, dim3 * sf, 64);
    shapeMesh.add(new THREE.Mesh(geom, mainMat));
  } else if (shape === 'cone') {
    geom = new THREE.ConeGeometry(dim1 * sf, dim3 * sf, 64);
    shapeMesh.add(new THREE.Mesh(geom, mainMat));
  } else {
    geom = new THREE.SphereGeometry(dim1 * sf, 48, 48);
    shapeMesh.add(new THREE.Mesh(geom, mainMat));
  }

  if (shape !== 'sphere') {
    if (flags.edges) {
      if (shape === 'cylinder') {
        const rCyl = dim1 * sf;
        const hhCyl = (dim3 * sf) / 2;
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xe11d48 });
        const topRing = new THREE.Mesh(new THREE.TorusGeometry(rCyl, 0.024, 12, 64), ringMat);
        topRing.rotation.x = Math.PI / 2;
        topRing.position.y = hhCyl;
        const bottomRing = new THREE.Mesh(new THREE.TorusGeometry(rCyl, 0.024, 12, 64), ringMat);
        bottomRing.rotation.x = Math.PI / 2;
        bottomRing.position.y = -hhCyl;
        analysisGroup.add(topRing, bottomRing);
      } else if (shape === 'cone') {
        const rCone = dim1 * sf;
        const hhCone = (dim3 * sf) / 2;
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xe11d48 });
        const baseRing = new THREE.Mesh(new THREE.TorusGeometry(rCone, 0.024, 12, 64), ringMat);
        baseRing.rotation.x = Math.PI / 2;
        baseRing.position.y = -hhCone;
        analysisGroup.add(baseRing);
      } else {
        const edgeLines = new THREE.LineSegments(
          new THREE.EdgesGeometry(geom),
          new THREE.LineBasicMaterial({ color: 0xe11d48 }),
        );
        if (shape === 'pyramid') edgeLines.rotation.y = Math.PI / 4;
        analysisGroup.add(edgeLines);
      }
    }

    if (flags.corners) {
      const spMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
      const cornerPositions: Array<[number, number, number]> = [];

      if (shape === 'cube' || shape === 'cuboid') {
        const w = dim1 * sf;
        const h = shape === 'cube' ? dim1 * sf : dim3 * sf;
        const d = shape === 'cube' ? dim1 * sf : dim2 * sf;
        const hw = w / 2;
        const hh = h / 2;
        const hd = d / 2;
        cornerPositions.push(
          [-hw, -hh, -hd],
          [hw, -hh, -hd],
          [hw, -hh, hd],
          [-hw, -hh, hd],
          [-hw, hh, -hd],
          [hw, hh, -hd],
          [hw, hh, hd],
          [-hw, hh, hd],
        );
      } else if (shape === 'pyramid') {
        const hs = (dim1 * sf) / 2;
        const hh = (dim1 * 1.2 * sf) / 2;
        cornerPositions.push(
          [-hs, -hh, -hs],
          [hs, -hh, -hs],
          [hs, -hh, hs],
          [-hs, -hh, hs],
          [0, hh, 0],
        );
      } else if (shape === 'prism') {
        const r = dim1 * sf * 0.6;
        const hh = (dim1 * 1.2 * sf) / 2;
        for (let i = 0; i < 3; i++) {
          const ang = (i * 2 * Math.PI) / 3 + Math.PI / 2;
          const x = r * Math.cos(ang);
          const z = r * Math.sin(ang);
          cornerPositions.push([x, -hh, z], [x, hh, z]);
        }
      } else if (shape === 'cone') {
        const hh = (dim3 * sf) / 2;
        cornerPositions.push([0, hh, 0]);
      }

      const spGeom = new THREE.SphereGeometry(0.11, 20, 20);
      for (const pos of cornerPositions) {
        const sp = new THREE.Mesh(spGeom, spMat);
        sp.position.set(pos[0], pos[1], pos[2]);
        analysisGroup.add(sp);
      }
    }
  }

  return { shapeMesh, analysisGroup };
}

export function disposeObject3D(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  root.traverse((obj) => {
    const anyObj = obj as THREE.Mesh & THREE.Line;
    if (anyObj.geometry) geometries.add(anyObj.geometry);
    if (anyObj.material) {
      if (Array.isArray(anyObj.material)) {
        anyObj.material.forEach((m) => materials.add(m));
      } else {
        materials.add(anyObj.material);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}
