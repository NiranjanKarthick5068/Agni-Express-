import * as THREE from 'three';
import { COLORS } from '../design/tokens';
import { createParcelTextureSet, type ParcelTextureSet } from './textures';

export interface ProceduralParcelRig {
  root: THREE.Group;
  nodes: {
    BoxBody: THREE.Group;
    Flap_FL: THREE.Group;
    Flap_FR: THREE.Group;
    Flap_BL: THREE.Group;
    Flap_BR: THREE.Group;
    Label: THREE.Mesh;
    Tape: THREE.Group;
    ScanLine: THREE.Mesh;
  };
  materials: {
    tapeMat: THREE.MeshStandardMaterial;
    scanLineMat: THREE.MeshBasicMaterial;
  };
  textures: ParcelTextureSet;
  dispose: () => void;
}

/**
 * Composite multi-part procedural Hero Parcel stand-in (1.0 x 0.7 x 0.8 m).
 * Exposes exact Blender manifest node names (Flap_FL, Flap_FR, Flap_BL, Flap_BR, Label, Tape)
 * so real GLB delivery requires zero scene code rewrites.
 */
export function buildProceduralParcelHero(anisotropy = 4): ProceduralParcelRig {
  const root = new THREE.Group();
  root.name = 'parcel_hero';

  const textures = createParcelTextureSet(anisotropy);

  const W = 1.0;
  const H = 0.7;
  const D = 0.8;
  const T = 0.022; // corrugated wall thickness

  // PBR materials with clear roughness/metalness contrast
  const outerCardboardMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.cardboardMap,
    bumpMap: textures.cardboardBump,
    bumpScale: 0.012,
    roughness: 0.85,
    metalness: 0.02,
  });

  const innerCardboardMat = new THREE.MeshStandardMaterial({
    color: '#7E5A36',
    bumpMap: textures.cardboardBump,
    bumpScale: 0.008,
    roughness: 0.92,
    metalness: 0.0,
  });

  const cornerGuardMat = new THREE.MeshStandardMaterial({
    color: '#9C7144',
    roughness: 0.78,
    metalness: 0.04,
  });

  const tapeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.tapeMap,
    roughness: 0.36,
    metalness: 0.08,
    transparent: true,
    opacity: 1,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const labelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.labelMap,
    roughness: 0.48,
    metalness: 0.02,
  });

  const frontDecalMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.frontBrandMap,
    transparent: true,
    roughness: 0.75,
    metalness: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const scanLineMat = new THREE.MeshBasicMaterial({
    color: COLORS.flame,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });

  const geometries: THREE.BufferGeometry[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  // Hollow open-top carton body (so flaps reveal real interior!)
  const BoxBody = new THREE.Group();
  BoxBody.name = 'BoxBody';

  // Bottom slab
  const bottomMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(W, T, D)), outerCardboardMat);
  bottomMesh.position.y = -H / 2 + T / 2;
  bottomMesh.castShadow = true;
  bottomMesh.receiveShadow = true;
  BoxBody.add(bottomMesh);

  // Interior dark craft liner floor
  const innerLiner = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(W - T * 2.2, 0.014, D - T * 2.2)),
    new THREE.MeshStandardMaterial({ color: '#1A2029', roughness: 0.7, metalness: 0.1 }),
  );
  innerLiner.position.y = -H / 2 + T + 0.008;
  BoxBody.add(innerLiner);

  // 4 distinct outer walls (front, back, left, right)
  const frontWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(W, H, T)), outerCardboardMat);
  frontWall.position.set(0, 0, D / 2 - T / 2);
  frontWall.castShadow = true;
  frontWall.receiveShadow = true;
  BoxBody.add(frontWall);

  const backWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(W, H, T)), outerCardboardMat);
  backWall.position.set(0, 0, -D / 2 + T / 2);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  BoxBody.add(backWall);

  const leftWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(T, H, D - T * 2)), outerCardboardMat);
  leftWall.position.set(-W / 2 + T / 2, 0, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  BoxBody.add(leftWall);

  const rightWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(T, H, D - T * 2)), outerCardboardMat);
  rightWall.position.set(W / 2 - T / 2, 0, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  BoxBody.add(rightWall);

  // Subtle bevelled corner edge trim ribs (4 corners) for sculpted silhouette
  const cornerGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.016, H - 0.006, 8));
  const corners: [number, number][] = [
    [-W / 2 + 0.006, D / 2 - 0.006],
    [W / 2 - 0.006, D / 2 - 0.006],
    [-W / 2 + 0.006, -D / 2 + 0.006],
    [W / 2 - 0.006, -D / 2 + 0.006],
  ];
  for (const [cx, cz] of corners) {
    const rib = new THREE.Mesh(cornerGeo, cornerGuardMat);
    rib.position.set(cx, 0, cz);
    BoxBody.add(rib);
  }

  // Front face (+Z) brand stencil plane (revealed at 360 deg in Beat 3)
  const frontBrandMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.84, 0.56)), frontDecalMat);
  frontBrandMesh.position.set(0, 0, D / 2 + 0.003);
  BoxBody.add(frontBrandMesh);

  // Shipping Label on back-left / back face (-Z, rotated so parcel rotY = 155 deg presents it crisply!)
  const Label = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.66, 0.5)), labelMat);
  Label.name = 'Label';
  Label.position.set(0, 0.02, -D / 2 - 0.004);
  Label.rotation.y = Math.PI;
  BoxBody.add(Label);

  // Scanner laser line hovering just off the shipping label barcode
  const ScanLine = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.62, 0.016)), scanLineMat);
  ScanLine.name = 'ScanLine';
  ScanLine.position.set(0, -0.1, -D / 2 - 0.012);
  ScanLine.rotation.y = Math.PI;
  ScanLine.visible = false;
  BoxBody.add(ScanLine);

  root.add(BoxBody);

  // Four articulated top flaps pivoted at exact top rim edges
  const flapDepth = D / 2 - 0.008;
  const flapWidth = W / 2 - 0.008;
  const flapThickness = 0.014;

  const makeFlap = (
    name: string,
    hingePos: [number, number, number],
    meshOffset: [number, number, number],
    size: [number, number, number],
  ) => {
    const group = new THREE.Group();
    group.name = name;
    group.position.set(...hingePos);

    const outer = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(size[0], size[1], size[2])), outerCardboardMat);
    outer.position.set(...meshOffset);
    outer.castShadow = true;
    outer.receiveShadow = true;
    group.add(outer);

    const inner = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(size[0] - 0.02, size[2] - 0.02)),
      innerCardboardMat,
    );
    inner.position.set(meshOffset[0], meshOffset[1] - size[1] / 2 - 0.001, meshOffset[2]);
    inner.rotation.x = Math.PI / 2;
    group.add(inner);

    root.add(group);
    return group;
  };

  // Front flaps (hinge at +Z, fold inward along -Z)
  const Flap_FL = makeFlap(
    'Flap_FL',
    [-W / 4, H / 2, D / 2 - T / 2],
    [0, flapThickness / 2, -flapDepth / 2],
    [flapWidth, flapThickness, flapDepth],
  );
  const Flap_FR = makeFlap(
    'Flap_FR',
    [W / 4, H / 2, D / 2 - T / 2],
    [0, flapThickness / 2, -flapDepth / 2],
    [flapWidth, flapThickness, flapDepth],
  );
  // Back flaps (hinge at -Z, fold inward along +Z)
  const Flap_BL = makeFlap(
    'Flap_BL',
    [-W / 4, H / 2, -D / 2 + T / 2],
    [0, flapThickness / 2, flapDepth / 2],
    [flapWidth, flapThickness, flapDepth],
  );
  const Flap_BR = makeFlap(
    'Flap_BR',
    [W / 4, H / 2, -D / 2 + T / 2],
    [0, flapThickness / 2, flapDepth / 2],
    [flapWidth, flapThickness, flapDepth],
  );

  // Branded Packing Tape across center seam + front/back fold-down tabs
  const Tape = new THREE.Group();
  Tape.name = 'Tape';

  const topTape = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(W + 0.006, 0.006, 0.11)), tapeMat);
  topTape.position.set(0, H / 2 + flapThickness + 0.004, 0);
  Tape.add(topTape);

  const leftTapeTab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.006, 0.16, 0.11)), tapeMat);
  leftTapeTab.position.set(-W / 2 - 0.003, H / 2 - 0.072, 0);
  Tape.add(leftTapeTab);

  const rightTapeTab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.006, 0.16, 0.11)), tapeMat);
  rightTapeTab.position.set(W / 2 + 0.003, H / 2 - 0.072, 0);
  Tape.add(rightTapeTab);

  root.add(Tape);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    outerCardboardMat.dispose();
    innerCardboardMat.dispose();
    cornerGuardMat.dispose();
    tapeMat.dispose();
    labelMat.dispose();
    frontDecalMat.dispose();
    scanLineMat.dispose();
    textures.dispose();
  };

  return {
    root,
    nodes: {
      BoxBody,
      Flap_FL,
      Flap_FR,
      Flap_BL,
      Flap_BR,
      Label,
      Tape,
      ScanLine,
    },
    materials: {
      tapeMat,
      scanLineMat,
    },
    textures,
    dispose,
  };
}

export interface ProceduralMarkerRig {
  root: THREE.Group;
  dispose: () => void;
}

/**
 * Composite 4-part location_marker stand-in (Pin head, stem, accent cap, concentric ground ring).
 * Pivoted at base-center (y = 0) flush with the floor map.
 */
export function buildProceduralLocationMarker(colorHex: string, name: string): ProceduralMarkerRig {
  const root = new THREE.Group();
  root.name = name;

  const pinMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.28,
    metalness: 0.45,
    emissive: colorHex,
    emissiveIntensity: 0.25,
  });

  const capMat = new THREE.MeshStandardMaterial({
    color: COLORS.paper,
    roughness: 0.22,
    metalness: 0.65,
  });

  const ringMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const stemGeo = new THREE.CylinderGeometry(0.018, 0.004, 0.22, 14);
  const stem = new THREE.Mesh(stemGeo, pinMat);
  stem.position.y = 0.11;
  root.add(stem);

  const headGeo = new THREE.SphereGeometry(0.068, 18, 16);
  const head = new THREE.Mesh(headGeo, pinMat);
  head.position.y = 0.25;
  root.add(head);

  const collarGeo = new THREE.TorusGeometry(0.052, 0.01, 10, 20);
  const collar = new THREE.Mesh(collarGeo, capMat);
  collar.position.y = 0.25;
  collar.rotation.x = Math.PI / 2;
  root.add(collar);

  const ringGeo = new THREE.RingGeometry(0.08, 0.13, 32);
  const groundRing = new THREE.Mesh(ringGeo, ringMat);
  groundRing.name = 'GroundRing';
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = 0.008;
  root.add(groundRing);

  return {
    root,
    dispose: () => {
      stemGeo.dispose();
      headGeo.dispose();
      collarGeo.dispose();
      ringGeo.dispose();
      pinMat.dispose();
      capMat.dispose();
      ringMat.dispose();
    },
  };
}
