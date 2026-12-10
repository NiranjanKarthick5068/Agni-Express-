import * as THREE from 'three';
import { COLORS } from '../design/tokens';
import {
  createConcreteDockTexture,
  createCorrugatedWallTextures,
  createHubSignTexture,
  createLaptopKeyboardTexture,
  createLaptopScreenTexture,
  createPhoneScreenTexture,
  createVanLiveryTexture,
} from './realisticTextures';

/**
 * Multi-part procedural PBR 3D assets for S14 (Logistics Journey) and S17 (Ecosystem Finale).
 * Every model uses composite 3–12+ part silhouettes with varied roughness/metalness, bottom-center
 * ground pivots, procedural CanvasTexture PBR maps, and exposes the exact Blender manifest node
 * names (Wheel_F, Wheel_R, Handlebar, CargoBox, Wheel_FL..RR, Door_Rear_L/R, Shell, Roof, Belt,
 * Diverter, ScannerBeam, Lid, Screen).
 */

export interface ProceduralMotorcycleRig {
  root: THREE.Group;
  nodes: {
    Wheel_F: THREE.Mesh;
    Wheel_R: THREE.Mesh;
    Handlebar: THREE.Group;
    CargoBox: THREE.Mesh;
  };
  dispose: () => void;
}

export function buildProceduralMotorcycle(): ProceduralMotorcycleRig {
  const root = new THREE.Group();
  root.name = 'motorcycle';

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const g = <T extends THREE.BufferGeometry>(geo: T) => {
    geos.push(geo);
    return geo;
  };
  const m = <T extends THREE.Material>(mat: T) => {
    mats.push(mat);
    return mat;
  };

  const tireMat = m(new THREE.MeshStandardMaterial({ color: '#14171C', roughness: 0.9, metalness: 0.05 }));
  const alloyMat = m(new THREE.MeshStandardMaterial({ color: '#B5BECB', roughness: 0.25, metalness: 0.85 }));
  const bodyMat = m(
    new THREE.MeshPhysicalMaterial({
      color: COLORS.flame,
      roughness: 0.28,
      metalness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
    }),
  );
  const frameMat = m(new THREE.MeshStandardMaterial({ color: '#2B3340', roughness: 0.38, metalness: 0.72 }));
  const seatMat = m(new THREE.MeshStandardMaterial({ color: '#181C22', roughness: 0.82, metalness: 0.04 }));
  const cargoMat = m(new THREE.MeshStandardMaterial({ color: '#151A22', roughness: 0.45, metalness: 0.18 }));
  const riderMat = m(new THREE.MeshStandardMaterial({ color: '#232B36', roughness: 0.78, metalness: 0.06 }));
  const helmetMat = m(
    new THREE.MeshPhysicalMaterial({
      color: '#F4F1EA',
      roughness: 0.2,
      metalness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    }),
  );
  const visorMat = m(new THREE.MeshStandardMaterial({ color: '#0E141E', roughness: 0.08, metalness: 0.75 }));
  const headlightMat = m(
    new THREE.MeshStandardMaterial({
      color: '#FFF9E8',
      emissive: '#FFD280',
      emissiveIntensity: 1.15,
      roughness: 0.15,
    }),
  );
  const taillightMat = m(
    new THREE.MeshStandardMaterial({
      color: '#FF3B30',
      emissive: '#FF3B30',
      emissiveIntensity: 0.85,
      roughness: 0.2,
    }),
  );

  // Tires with alloy rims & brake discs
  const wheelGeo = g(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 22));
  wheelGeo.rotateX(Math.PI / 2);
  const rimGeo = g(new THREE.CylinderGeometry(0.17, 0.17, 0.135, 14));
  rimGeo.rotateX(Math.PI / 2);
  const hubGeo = g(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 10));
  hubGeo.rotateX(Math.PI / 2);

  const makeWheel = (name: string, x: number) => {
    const w = new THREE.Mesh(wheelGeo, tireMat);
    w.name = name;
    w.position.set(x, 0.28, 0);
    w.add(new THREE.Mesh(rimGeo, alloyMat));
    w.add(new THREE.Mesh(hubGeo, frameMat));
    root.add(w);
    return w;
  };

  const Wheel_F = makeWheel('Wheel_F', 0.64);
  const Wheel_R = makeWheel('Wheel_R', -0.56);

  // Mudguards & engine block
  const fenderF = new THREE.Mesh(g(new THREE.BoxGeometry(0.32, 0.06, 0.16)), bodyMat);
  fenderF.position.set(0.6, 0.56, 0);
  fenderF.rotation.z = -0.22;
  root.add(fenderF);

  const engineBlock = new THREE.Mesh(g(new THREE.BoxGeometry(0.46, 0.3, 0.28)), frameMat);
  engineBlock.position.set(0.02, 0.38, 0);
  root.add(engineBlock);

  const exhaust = new THREE.Mesh(g(new THREE.CylinderGeometry(0.036, 0.044, 0.72, 10)), alloyMat);
  exhaust.rotation.z = Math.PI / 2 + 0.08;
  exhaust.position.set(-0.32, 0.3, 0.18);
  root.add(exhaust);

  // Sculpted chassis fairing, fuel tank & rider seat
  const chassis = new THREE.Mesh(g(new THREE.BoxGeometry(0.92, 0.22, 0.28)), bodyMat);
  chassis.position.set(0.1, 0.58, 0);
  root.add(chassis);

  const tank = new THREE.Mesh(g(new THREE.BoxGeometry(0.42, 0.2, 0.3)), bodyMat);
  tank.position.set(0.24, 0.74, 0);
  tank.rotation.z = -0.14;
  root.add(tank);

  const seat = new THREE.Mesh(g(new THREE.BoxGeometry(0.56, 0.11, 0.28)), seatMat);
  seat.position.set(-0.14, 0.72, 0);
  root.add(seat);

  // Twin front telescopic forks
  const forkGeo = g(new THREE.CylinderGeometry(0.028, 0.028, 0.72, 10));
  [-0.09, 0.09].forEach((fz) => {
    const fork = new THREE.Mesh(forkGeo, alloyMat);
    fork.position.set(0.48, 0.62, fz);
    fork.rotation.z = 0.36;
    root.add(fork);
  });

  // Handlebar assembly + headlight cowl + visor screen
  const Handlebar = new THREE.Group();
  Handlebar.name = 'Handlebar';
  Handlebar.position.set(0.37, 0.94, 0);

  const bar = new THREE.Mesh(g(new THREE.CylinderGeometry(0.022, 0.022, 0.64, 10)), frameMat);
  bar.rotation.x = Math.PI / 2;
  Handlebar.add(bar);

  const gripGeo = g(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 10));
  [-0.27, 0.27].forEach((gz) => {
    const grip = new THREE.Mesh(gripGeo, seatMat);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(0, 0, gz);
    Handlebar.add(grip);
  });

  const cowl = new THREE.Mesh(g(new THREE.BoxGeometry(0.18, 0.22, 0.26)), bodyMat);
  cowl.position.set(0.12, -0.06, 0);
  Handlebar.add(cowl);

  const headlight = new THREE.Mesh(g(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 14)), headlightMat);
  headlight.rotation.z = Math.PI / 2;
  headlight.position.set(0.21, -0.06, 0);
  Handlebar.add(headlight);

  const windScreen = new THREE.Mesh(g(new THREE.BoxGeometry(0.04, 0.18, 0.24)), visorMat);
  windScreen.position.set(0.14, 0.08, 0);
  windScreen.rotation.z = 0.32;
  Handlebar.add(windScreen);
  root.add(Handlebar);

  // Rear branded thermal delivery CargoBox with lid, safety stripe & taillight
  const CargoBox = new THREE.Mesh(g(new THREE.BoxGeometry(0.56, 0.48, 0.52)), cargoMat);
  CargoBox.name = 'CargoBox';
  CargoBox.position.set(-0.56, 0.9, 0);

  const cargoLid = new THREE.Mesh(g(new THREE.BoxGeometry(0.58, 0.06, 0.54)), frameMat);
  cargoLid.position.set(0, 0.24, 0);
  CargoBox.add(cargoLid);

  const cargoStripe = new THREE.Mesh(g(new THREE.BoxGeometry(0.57, 0.09, 0.53)), bodyMat);
  cargoStripe.position.set(0, 0.02, 0);
  CargoBox.add(cargoStripe);

  const taillight = new THREE.Mesh(g(new THREE.BoxGeometry(0.04, 0.08, 0.22)), taillightMat);
  taillight.position.set(-0.28, -0.14, 0);
  CargoBox.add(taillight);
  root.add(CargoBox);

  // Stylized rider silhouette with helmet & dark visor
  const torso = new THREE.Mesh(g(new THREE.CapsuleGeometry(0.15, 0.34, 6, 12)), riderMat);
  torso.position.set(-0.04, 1.04, 0);
  torso.rotation.z = -0.2;
  root.add(torso);

  const safetyVest = new THREE.Mesh(g(new THREE.BoxGeometry(0.28, 0.28, 0.32)), bodyMat);
  safetyVest.position.set(-0.04, 1.04, 0);
  safetyVest.rotation.z = -0.2;
  root.add(safetyVest);

  const helmet = new THREE.Mesh(g(new THREE.SphereGeometry(0.155, 16, 14)), helmetMat);
  helmet.position.set(0.06, 1.4, 0);
  root.add(helmet);

  const visor = new THREE.Mesh(g(new THREE.BoxGeometry(0.1, 0.085, 0.22)), visorMat);
  visor.position.set(0.16, 1.39, 0);
  root.add(visor);

  return {
    root,
    nodes: { Wheel_F, Wheel_R, Handlebar, CargoBox },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
    },
  };
}

export interface ProceduralCourierVanRig {
  root: THREE.Group;
  nodes: {
    Wheel_FL: THREE.Mesh;
    Wheel_FR: THREE.Mesh;
    Wheel_RL: THREE.Mesh;
    Wheel_RR: THREE.Mesh;
    Door_Rear_L: THREE.Group;
    Door_Rear_R: THREE.Group;
  };
  dispose: () => void;
}

export function buildProceduralCourierVan(anisotropy = 4): ProceduralCourierVanRig {
  const root = new THREE.Group();
  root.name = 'courier_van';

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const g = <T extends THREE.BufferGeometry>(geo: T) => {
    geos.push(geo);
    return geo;
  };
  const m = <T extends THREE.Material>(mat: T) => {
    mats.push(mat);
    return mat;
  };

  const liveryTex = createVanLiveryTexture(anisotropy);
  texs.push(liveryTex);

  const paintMat = m(
    new THREE.MeshPhysicalMaterial({
      color: '#F2EFE8',
      roughness: 0.26,
      metalness: 0.14,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    }),
  );
  const liveryMat = m(
    new THREE.MeshPhysicalMaterial({
      map: liveryTex,
      roughness: 0.28,
      metalness: 0.12,
      clearcoat: 0.8,
      clearcoatRoughness: 0.16,
    }),
  );
  const accentMat = m(
    new THREE.MeshPhysicalMaterial({
      color: COLORS.flame,
      roughness: 0.3,
      metalness: 0.2,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
    }),
  );
  const glassMat = m(
    new THREE.MeshPhysicalMaterial({
      color: '#111A26',
      roughness: 0.08,
      metalness: 0.72,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    }),
  );
  const tireMat = m(new THREE.MeshStandardMaterial({ color: '#14171D', roughness: 0.92, metalness: 0.04 }));
  const hubcapMat = m(new THREE.MeshStandardMaterial({ color: '#BCC5D2', roughness: 0.24, metalness: 0.86 }));
  const darkMetal = m(new THREE.MeshStandardMaterial({ color: '#1E242E', roughness: 0.58, metalness: 0.48 }));
  const headlightMat = m(
    new THREE.MeshStandardMaterial({
      color: '#FFF9E8',
      emissive: '#FFE09E',
      emissiveIntensity: 1.25,
      roughness: 0.12,
    }),
  );
  const taillightMat = m(
    new THREE.MeshStandardMaterial({
      color: '#FF3B30',
      emissive: '#FF3B30',
      emissiveIntensity: 0.9,
      roughness: 0.2,
    }),
  );

  // Main Cargo Box Body (+X forward; +Z and -Z carry full high-res Agni Express flank livery)
  const cargoShell = new THREE.Mesh(g(new THREE.BoxGeometry(2.38, 1.42, 1.38)), [
    paintMat, // +X front bulkhead
    darkMetal, // -X rear door frame
    paintMat, // +Y roof
    darkMetal, // -Y underbody
    liveryMat, // +Z right flank
    liveryMat, // -Z left flank
  ]);
  cargoShell.position.set(-0.35, 1.07, 0);
  root.add(cargoShell);

  // Aerodynamic roof fairing / wind deflector above cab
  const fairing = new THREE.Mesh(g(new THREE.BoxGeometry(0.68, 0.34, 1.26)), paintMat);
  fairing.position.set(0.92, 1.56, 0);
  fairing.rotation.z = -0.34;
  root.add(fairing);

  // Sculpted Cab body & nose hood
  const cab = new THREE.Mesh(g(new THREE.BoxGeometry(0.84, 1.08, 1.3)), paintMat);
  cab.position.set(1.14, 0.9, 0);
  root.add(cab);

  const hood = new THREE.Mesh(g(new THREE.BoxGeometry(0.46, 0.56, 1.28)), paintMat);
  hood.position.set(1.56, 0.68, 0);
  hood.rotation.z = -0.14;
  root.add(hood);

  // Front grille & Agni badge trim
  const grille = new THREE.Mesh(g(new THREE.BoxGeometry(0.08, 0.28, 0.92)), darkMetal);
  grille.position.set(1.78, 0.62, 0);
  root.add(grille);

  const frontAccent = new THREE.Mesh(g(new THREE.BoxGeometry(0.09, 0.06, 0.94)), accentMat);
  frontAccent.position.set(1.78, 0.78, 0);
  root.add(frontAccent);

  // Raked windshield & cab side windows
  const windshield = new THREE.Mesh(g(new THREE.BoxGeometry(0.24, 0.48, 1.18)), glassMat);
  windshield.position.set(1.48, 1.16, 0);
  windshield.rotation.z = 0.28;
  root.add(windshield);

  const sideWinGeo = g(new THREE.BoxGeometry(0.56, 0.4, 0.04));
  [-0.65, 0.65].forEach((wz) => {
    const win = new THREE.Mesh(sideWinGeo, glassMat);
    win.position.set(1.18, 1.16, wz);
    root.add(win);

    // Side wing mirrors
    const mirror = new THREE.Mesh(g(new THREE.BoxGeometry(0.1, 0.18, 0.08)), darkMetal);
    mirror.position.set(1.42, 1.06, wz * 1.16);
    root.add(mirror);
  });

  // LED Headlights & Rear Brake Lights
  const lampGeo = g(new THREE.BoxGeometry(0.08, 0.14, 0.22));
  [-0.48, 0.48].forEach((lz) => {
    const hl = new THREE.Mesh(lampGeo, headlightMat);
    hl.position.set(1.77, 0.62, lz);
    root.add(hl);

    const tl = new THREE.Mesh(lampGeo, taillightMat);
    tl.position.set(-1.55, 0.56, lz * 1.15);
    root.add(tl);
  });

  // Heavy-duty chassis rail & front/rear bumpers
  const bumper = new THREE.Mesh(g(new THREE.BoxGeometry(3.46, 0.19, 1.42)), darkMetal);
  bumper.position.set(0.14, 0.34, 0);
  root.add(bumper);

  // 4 realistic wheels with recessed alloy rims & lug center caps
  const wheelGeo = g(new THREE.CylinderGeometry(0.34, 0.34, 0.21, 24));
  wheelGeo.rotateX(Math.PI / 2);
  const rimGeo = g(new THREE.CylinderGeometry(0.2, 0.2, 0.225, 16));
  rimGeo.rotateX(Math.PI / 2);
  const capGeo = g(new THREE.CylinderGeometry(0.075, 0.075, 0.24, 10));
  capGeo.rotateX(Math.PI / 2);

  const makeWheel = (name: string, x: number, z: number) => {
    const w = new THREE.Mesh(wheelGeo, tireMat);
    w.name = name;
    w.position.set(x, 0.34, z);
    w.add(new THREE.Mesh(rimGeo, hubcapMat));
    w.add(new THREE.Mesh(capGeo, darkMetal));
    root.add(w);
    return w;
  };

  const Wheel_FL = makeWheel('Wheel_FL', 1.16, 0.66);
  const Wheel_FR = makeWheel('Wheel_FR', 1.16, -0.66);
  const Wheel_RL = makeWheel('Wheel_RL', -0.96, 0.66);
  const Wheel_RR = makeWheel('Wheel_RR', -0.96, -0.66);

  // Articulated rear doors at x = -1.54 with chrome latches
  const latchGeo = g(new THREE.BoxGeometry(0.08, 0.22, 0.04));

  const Door_Rear_L = new THREE.Group();
  Door_Rear_L.name = 'Door_Rear_L';
  Door_Rear_L.position.set(-1.54, 1.07, 0.66);
  const doorMeshL = new THREE.Mesh(g(new THREE.BoxGeometry(0.06, 1.28, 0.64)), paintMat);
  doorMeshL.position.set(0, 0, -0.32);
  const doorStripeL = new THREE.Mesh(g(new THREE.BoxGeometry(0.07, 0.22, 0.62)), accentMat);
  doorStripeL.position.set(0, -0.22, -0.32);
  const latchL = new THREE.Mesh(latchGeo, hubcapMat);
  latchL.position.set(-0.02, -0.05, -0.56);
  Door_Rear_L.add(doorMeshL, doorStripeL, latchL);
  root.add(Door_Rear_L);

  const Door_Rear_R = new THREE.Group();
  Door_Rear_R.name = 'Door_Rear_R';
  Door_Rear_R.position.set(-1.54, 1.07, -0.66);
  const doorMeshR = new THREE.Mesh(g(new THREE.BoxGeometry(0.06, 1.28, 0.64)), paintMat);
  doorMeshR.position.set(0, 0, 0.32);
  const doorStripeR = new THREE.Mesh(g(new THREE.BoxGeometry(0.07, 0.22, 0.62)), accentMat);
  doorStripeR.position.set(0, -0.22, 0.32);
  const latchR = new THREE.Mesh(latchGeo, hubcapMat);
  latchR.position.set(-0.02, -0.05, 0.56);
  Door_Rear_R.add(doorMeshR, doorStripeR, latchR);
  root.add(Door_Rear_R);

  return {
    root,
    nodes: { Wheel_FL, Wheel_FR, Wheel_RL, Wheel_RR, Door_Rear_L, Door_Rear_R },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
      texs.forEach((x) => x.dispose());
    },
  };
}

export interface ProceduralWarehouseRig {
  root: THREE.Group;
  nodes: {
    Shell: THREE.Group;
    Roof: THREE.Group;
  };
  dispose: () => void;
}

export function buildProceduralWarehouse(
  accentColor: string = COLORS.flame,
  hubLabel = 'Agni Express Hub',
  anisotropy = 4,
): ProceduralWarehouseRig {
  const root = new THREE.Group();
  root.name = 'warehouse';

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const g = <T extends THREE.BufferGeometry>(geo: T) => {
    geos.push(geo);
    return geo;
  };
  const m = <T extends THREE.Material>(mat: T) => {
    mats.push(mat);
    return mat;
  };

  const corrugated = createCorrugatedWallTextures(anisotropy);
  const concreteTex = createConcreteDockTexture(anisotropy);
  const signTex = createHubSignTexture(hubLabel, accentColor, anisotropy);
  texs.push(corrugated.map, corrugated.bumpMap, concreteTex, signTex);

  const wallMat = m(
    new THREE.MeshStandardMaterial({
      map: corrugated.map,
      bumpMap: corrugated.bumpMap,
      bumpScale: 0.045,
      roughness: 0.62,
      metalness: 0.38,
    }),
  );
  const floorTopMat = m(
    new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.86,
      metalness: 0.06,
    }),
  );
  const floorEdgeMat = m(new THREE.MeshStandardMaterial({ color: '#1A2029', roughness: 0.85, metalness: 0.1 }));
  const roofMat = m(new THREE.MeshStandardMaterial({ color: '#242D3A', roughness: 0.56, metalness: 0.42 }));
  const steelMat = m(new THREE.MeshStandardMaterial({ color: '#3F4B5E', roughness: 0.42, metalness: 0.72 }));
  const accentMat = m(
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.28,
    }),
  );
  const signMat = m(
    new THREE.MeshStandardMaterial({
      map: signTex,
      emissiveMap: signTex,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveIntensity: 0.52,
      roughness: 0.25,
      metalness: 0.15,
    }),
  );
  const cartonMat = m(new THREE.MeshStandardMaterial({ color: '#B6895B', roughness: 0.85, metalness: 0.02 }));
  const bumperMat = m(new THREE.MeshStandardMaterial({ color: '#111419', roughness: 0.9, metalness: 0.08 }));

  const Shell = new THREE.Group();
  Shell.name = 'Shell';

  // Concrete dock slab with hazard safety trim along front lip (+Z)
  const slab = new THREE.Mesh(g(new THREE.BoxGeometry(5.6, 0.14, 4.4)), [
    floorEdgeMat,
    floorEdgeMat,
    floorTopMat,
    floorEdgeMat,
    floorEdgeMat,
    floorEdgeMat,
  ]);
  slab.position.set(0, 0.07, 0);
  Shell.add(slab);

  // Rubber dock bumpers on front lip
  const bumperGeo = g(new THREE.BoxGeometry(0.18, 0.16, 0.14));
  [-2.1, -0.8, 0.8, 2.1].forEach((bx) => {
    const b = new THREE.Mesh(bumperGeo, bumperMat);
    b.position.set(bx, 0.08, 2.24);
    Shell.add(b);
  });

  // Corrugated steel back & side walls
  const backWall = new THREE.Mesh(g(new THREE.BoxGeometry(5.6, 2.26, 0.16)), wallMat);
  backWall.position.set(0, 1.2, -2.12);
  Shell.add(backWall);

  const leftWall = new THREE.Mesh(g(new THREE.BoxGeometry(0.16, 2.26, 1.65)), wallMat);
  leftWall.position.set(-2.72, 1.2, -1.32);
  Shell.add(leftWall);

  const rightWall = new THREE.Mesh(g(new THREE.BoxGeometry(0.16, 2.26, 1.65)), wallMat);
  rightWall.position.set(2.72, 1.2, -1.32);
  Shell.add(rightWall);

  // Structural steel corner & bay columns
  const colGeo = g(new THREE.BoxGeometry(0.14, 2.32, 0.14));
  [
    [-2.74, -2.14],
    [2.74, -2.14],
    [-2.74, 2.12],
    [2.74, 2.12],
    [0, -2.14],
  ].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(colGeo, steelMat);
    col.position.set(cx, 1.22, cz);
    Shell.add(col);
  });

  // Multi-tier industrial pallet racks with stacked miniature parcels along back wall
  const postGeo = g(new THREE.BoxGeometry(0.06, 1.64, 0.06));
  const shelfGeo = g(new THREE.BoxGeometry(1.36, 0.05, 0.5));
  const boxSmallGeo = g(new THREE.BoxGeometry(0.32, 0.24, 0.3));
  for (let i = -1; i <= 1; i++) {
    const rx = i * 1.68;
    const rackGrp = new THREE.Group();
    rackGrp.position.set(rx, 0.14, -1.68);
    [-0.64, 0.64].forEach((px) => {
      [-0.22, 0.22].forEach((pz) => {
        const post = new THREE.Mesh(postGeo, steelMat);
        post.position.set(px, 0.82, pz);
        rackGrp.add(post);
      });
    });
    [0.46, 1.02, 1.56].forEach((sy, sIdx) => {
      const shelf = new THREE.Mesh(shelfGeo, steelMat);
      shelf.position.set(0, sy, 0);
      rackGrp.add(shelf);
      if (sIdx < 2) {
        [-0.36, 0.04, 0.4].forEach((bx, bIdx) => {
          const carton = new THREE.Mesh(boxSmallGeo, cartonMat);
          carton.position.set(bx, sy + 0.14, (bIdx % 2 === 0 ? 1 : -1) * 0.03);
          carton.rotation.y = (bIdx - 1) * 0.08;
          rackGrp.add(carton);
        });
      }
    });
    Shell.add(rackGrp);
  }

  root.add(Shell);

  // Separate liftable Roof node with rooftop HVAC units + illuminated hub fascia sign
  const Roof = new THREE.Group();
  Roof.name = 'Roof';

  const roofDeck = new THREE.Mesh(g(new THREE.BoxGeometry(5.88, 0.22, 4.68)), roofMat);
  roofDeck.position.set(0, 2.42, 0);
  Roof.add(roofDeck);

  // Rooftop skylights & HVAC louver boxes
  const hvacGeo = g(new THREE.BoxGeometry(0.86, 0.28, 0.64));
  [-1.7, 1.7].forEach((hx) => {
    const unit = new THREE.Mesh(hvacGeo, steelMat);
    unit.position.set(hx, 2.66, -0.7);
    Roof.add(unit);
  });

  // Illuminated front fascia signage board facing +Z
  const signHousing = new THREE.Mesh(g(new THREE.BoxGeometry(5.6, 0.56, 0.14)), steelMat);
  signHousing.position.set(0, 2.58, 2.34);
  Roof.add(signHousing);

  const signFace = new THREE.Mesh(g(new THREE.PlaneGeometry(5.48, 0.5)), signMat);
  signFace.position.set(0, 2.58, 2.415);
  Roof.add(signFace);

  const trimStrip = new THREE.Mesh(g(new THREE.BoxGeometry(5.9, 0.07, 4.72)), accentMat);
  trimStrip.position.set(0, 2.3, 0);
  Roof.add(trimStrip);

  root.add(Roof);

  return {
    root,
    nodes: { Shell, Roof },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
      texs.forEach((x) => x.dispose());
    },
  };
}

export interface ProceduralConveyorRig {
  root: THREE.Group;
  nodes: {
    Belt: THREE.Mesh;
    Diverter: THREE.Group;
    ScannerBeam: THREE.Mesh;
  };
  materials: {
    beamMat: THREE.MeshBasicMaterial;
  };
  dispose: () => void;
}

export function buildProceduralConveyor(): ProceduralConveyorRig {
  const root = new THREE.Group();
  root.name = 'conveyor';

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const g = <T extends THREE.BufferGeometry>(geo: T) => {
    geos.push(geo);
    return geo;
  };
  const m = <T extends THREE.Material>(mat: T) => {
    mats.push(mat);
    return mat;
  };

  const frameMat = m(new THREE.MeshStandardMaterial({ color: '#394557', roughness: 0.36, metalness: 0.74 }));
  const rollerMat = m(new THREE.MeshStandardMaterial({ color: '#9BA6B6', roughness: 0.24, metalness: 0.85 }));
  const beltMat = m(new THREE.MeshStandardMaterial({ color: '#181D25', roughness: 0.86, metalness: 0.08 }));
  const diverterMat = m(new THREE.MeshStandardMaterial({ color: COLORS.ember, roughness: 0.32, metalness: 0.45 }));
  const ledBarMat = m(
    new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      emissive: COLORS.flame,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    }),
  );
  const beamMat = m(
    new THREE.MeshBasicMaterial({
      color: COLORS.flame,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );

  // Main belt + Coimbatore spur lane
  const Belt = new THREE.Mesh(g(new THREE.BoxGeometry(4.4, 0.1, 0.86)), beltMat);
  Belt.name = 'Belt';
  Belt.position.set(0, 0.42, 0);
  root.add(Belt);

  const spurBelt = new THREE.Mesh(g(new THREE.BoxGeometry(1.36, 0.1, 1.25)), beltMat);
  spurBelt.position.set(1.1, 0.42, 0.96);
  root.add(spurBelt);

  // Side guide rails & support legs
  const railGeo = g(new THREE.BoxGeometry(4.5, 0.14, 0.06));
  [-0.46, 0.46].forEach((rz) => {
    const rail = new THREE.Mesh(railGeo, frameMat);
    rail.position.set(0, 0.46, rz);
    root.add(rail);
  });

  const legGeo = g(new THREE.BoxGeometry(0.08, 0.42, 0.08));
  [-2.0, -0.7, 0.7, 2.0].forEach((lx) => {
    [-0.42, 0.42].forEach((lz) => {
      const leg = new THREE.Mesh(legGeo, frameMat);
      leg.position.set(lx, 0.21, lz);
      root.add(leg);
    });
  });

  // Metallic intake rollers along belt
  const rollerGeo = g(new THREE.CylinderGeometry(0.032, 0.032, 0.84, 10));
  rollerGeo.rotateX(Math.PI / 2);
  for (let rx = -2.1; rx <= 2.1; rx += 0.42) {
    const roller = new THREE.Mesh(rollerGeo, rollerMat);
    roller.position.set(rx, 0.465, 0);
    root.add(roller);
  }

  // Industrial overhead barcode scanner gantry arch + LED sensor bar + Beam plane
  const archL = new THREE.Mesh(g(new THREE.BoxGeometry(0.16, 1.38, 0.14)), frameMat);
  archL.position.set(0.2, 0.82, 0.56);
  root.add(archL);
  const archR = new THREE.Mesh(g(new THREE.BoxGeometry(0.16, 1.38, 0.14)), frameMat);
  archR.position.set(0.2, 0.82, -0.56);
  root.add(archR);
  const archTop = new THREE.Mesh(g(new THREE.BoxGeometry(0.3, 0.22, 1.32)), frameMat);
  archTop.position.set(0.2, 1.5, 0);
  root.add(archTop);

  const ledBar = new THREE.Mesh(g(new THREE.BoxGeometry(0.12, 0.05, 0.94)), ledBarMat);
  ledBar.position.set(0.2, 1.38, 0);
  root.add(ledBar);

  const ScannerBeam = new THREE.Mesh(g(new THREE.PlaneGeometry(0.95, 0.92)), beamMat);
  ScannerBeam.name = 'Beam';
  ScannerBeam.position.set(0.2, 0.92, 0);
  ScannerBeam.rotation.y = Math.PI / 2;
  root.add(ScannerBeam);

  // Pneumatic diverter pusher arm
  const Diverter = new THREE.Group();
  Diverter.name = 'Diverter';
  Diverter.position.set(1.1, 0.56, -0.58);
  const arm = new THREE.Mesh(g(new THREE.BoxGeometry(0.58, 0.15, 0.12)), diverterMat);
  const piston = new THREE.Mesh(g(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 10)), rollerMat);
  piston.rotation.x = Math.PI / 2;
  piston.position.set(0, 0, -0.18);
  Diverter.add(arm, piston);
  root.add(Diverter);

  return {
    root,
    nodes: { Belt, Diverter, ScannerBeam },
    materials: { beamMat },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
    },
  };
}

export interface ProceduralLaptopRig {
  root: THREE.Group;
  nodes: {
    Lid: THREE.Group;
    Screen: THREE.Mesh;
  };
  dispose: () => void;
}

export function buildProceduralLaptop(anisotropy = 4): ProceduralLaptopRig {
  const root = new THREE.Group();
  root.name = 'laptop';

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const g = <T extends THREE.BufferGeometry>(geo: T) => {
    geos.push(geo);
    return geo;
  };
  const m = <T extends THREE.Material>(mat: T) => {
    mats.push(mat);
    return mat;
  };

  const screenTex = createLaptopScreenTexture(anisotropy);
  const keyboardTex = createLaptopKeyboardTexture(anisotropy);
  texs.push(screenTex, keyboardTex);

  const chassisMat = m(
    new THREE.MeshPhysicalMaterial({
      color: '#2B3340',
      roughness: 0.24,
      metalness: 0.86,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    }),
  );
  const bezelMat = m(new THREE.MeshStandardMaterial({ color: '#0B0D10', roughness: 0.2, metalness: 0.35 }));
  const keyDeckMat = m(
    new THREE.MeshStandardMaterial({
      map: keyboardTex,
      roughness: 0.52,
      metalness: 0.22,
    }),
  );
  const screenMat = m(
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveIntensity: 0.62,
      roughness: 0.1,
      metalness: 0.08,
    }),
  );
  const rubberMat = m(new THREE.MeshStandardMaterial({ color: '#111419', roughness: 0.9, metalness: 0.05 }));

  // Unibody aluminum base deck + rubber feet
  const base = new THREE.Mesh(g(new THREE.BoxGeometry(1.44, 0.055, 0.98)), chassisMat);
  base.position.set(0, 0.032, 0);
  root.add(base);

  const footGeo = g(new THREE.CylinderGeometry(0.04, 0.04, 0.012, 10));
  [
    [-0.6, -0.38],
    [0.6, -0.38],
    [-0.6, 0.38],
    [0.6, 0.38],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeo, rubberMat);
    foot.position.set(fx, 0.006, fz);
    root.add(foot);
  });

  // Detailed backlit keyboard + glass trackpad surface
  const keyboard = new THREE.Mesh(g(new THREE.PlaneGeometry(1.32, 0.82)), keyDeckMat);
  keyboard.rotation.x = -Math.PI / 2;
  keyboard.position.set(0, 0.062, 0.02);
  root.add(keyboard);

  // Hinge barrel
  const hinge = new THREE.Mesh(g(new THREE.CylinderGeometry(0.026, 0.026, 1.04, 12)), bezelMat);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.062, -0.47);
  root.add(hinge);

  // Articulated slim-bezel display Lid
  const Lid = new THREE.Group();
  Lid.name = 'Lid';
  Lid.position.set(0, 0.062, -0.47);

  const lidBack = new THREE.Mesh(g(new THREE.BoxGeometry(1.44, 0.94, 0.034)), chassisMat);
  lidBack.position.set(0, 0.47, 0);
  Lid.add(lidBack);

  const lidBezel = new THREE.Mesh(g(new THREE.PlaneGeometry(1.4, 0.9)), bezelMat);
  lidBezel.position.set(0, 0.47, 0.018);
  Lid.add(lidBezel);

  const Screen = new THREE.Mesh(g(new THREE.PlaneGeometry(1.33, 0.83)), screenMat);
  Screen.name = 'Screen';
  Screen.position.set(0, 0.47, 0.021);
  Lid.add(Screen);

  root.add(Lid);

  return {
    root,
    nodes: { Lid, Screen },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
      texs.forEach((x) => x.dispose());
    },
  };
}

export interface ProceduralSmartphoneRig {
  root: THREE.Group;
  nodes: { Screen: THREE.Mesh };
  dispose: () => void;
}

export function buildProceduralSmartphone(
  accentHex: string = COLORS.flame,
  mode: 'customer' | 'rider' = 'customer',
  anisotropy = 4,
): ProceduralSmartphoneRig {
  const root = new THREE.Group();
  root.name = 'smartphone';

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const g = <T extends THREE.BufferGeometry>(geo: T) => {
    geos.push(geo);
    return geo;
  };
  const m = <T extends THREE.Material>(mat: T) => {
    mats.push(mat);
    return mat;
  };

  const screenTex = createPhoneScreenTexture(mode, anisotropy);
  texs.push(screenTex);

  const bodyMat = m(
    new THREE.MeshPhysicalMaterial({
      color: '#262D3A',
      roughness: 0.22,
      metalness: 0.88,
      clearcoat: 0.5,
      clearcoatRoughness: 0.18,
    }),
  );
  const bezelMat = m(new THREE.MeshStandardMaterial({ color: '#090B0E', roughness: 0.16, metalness: 0.4 }));
  const accentMat = m(
    new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.6,
    }),
  );
  const screenMat = m(
    new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveIntensity: 0.58,
      roughness: 0.09,
      metalness: 0.06,
    }),
  );

  // Titanium frame + slight upright stand base
  const body = new THREE.Mesh(g(new THREE.BoxGeometry(0.47, 0.97, 0.056)), bodyMat);
  body.position.set(0, 0.49, 0);
  root.add(body);

  // Side power/action button
  const sideBtn = new THREE.Mesh(g(new THREE.BoxGeometry(0.018, 0.11, 0.02)), accentMat);
  sideBtn.position.set(0.24, 0.62, 0);
  root.add(sideBtn);

  // Rear camera bump module
  const camModule = new THREE.Mesh(g(new THREE.BoxGeometry(0.18, 0.18, 0.024)), bezelMat);
  camModule.position.set(-0.11, 0.82, -0.036);
  root.add(camModule);

  // Front glass bezel & high-res live UI display
  const frontGlass = new THREE.Mesh(g(new THREE.PlaneGeometry(0.445, 0.94)), bezelMat);
  frontGlass.position.set(0, 0.49, 0.029);
  root.add(frontGlass);

  const Screen = new THREE.Mesh(g(new THREE.PlaneGeometry(0.42, 0.895)), screenMat);
  Screen.name = 'Screen';
  Screen.position.set(0, 0.49, 0.031);
  root.add(Screen);

  return {
    root,
    nodes: { Screen },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
      texs.forEach((x) => x.dispose());
    },
  };
}
