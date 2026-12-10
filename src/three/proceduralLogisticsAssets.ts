import * as THREE from 'three';
import { COLORS } from '../design/tokens';

/**
 * Multi-part procedural 3D stand-ins for S14 (Logistics Journey) and S17 (Ecosystem Finale).
 * Every stand-in uses composed silhouettes and exposes the exact Blender manifest node names
 * listed in Section 6 (Wheel_F, Wheel_R, Handlebar, CargoBox, Wheel_FL..RR, Door_Rear_L/R,
 * Shell, Roof, Belt, Diverter, Beam, Lid, Screen).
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

  const tireMat = m(new THREE.MeshStandardMaterial({ color: '#1A1D22', roughness: 0.88, metalness: 0.05 }));
  const bodyMat = m(new THREE.MeshStandardMaterial({ color: COLORS.flame, roughness: 0.35, metalness: 0.35 }));
  const frameMat = m(new THREE.MeshStandardMaterial({ color: '#2E3642', roughness: 0.42, metalness: 0.65 }));
  const cargoMat = m(new THREE.MeshStandardMaterial({ color: '#14181E', roughness: 0.5, metalness: 0.2 }));
  const riderMat = m(new THREE.MeshStandardMaterial({ color: '#242C37', roughness: 0.72, metalness: 0.08 }));
  const helmetMat = m(new THREE.MeshStandardMaterial({ color: COLORS.paper, roughness: 0.25, metalness: 0.2 }));

  const wheelGeo = g(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 18));
  wheelGeo.rotateX(Math.PI / 2);

  const Wheel_F = new THREE.Mesh(wheelGeo, tireMat);
  Wheel_F.name = 'Wheel_F';
  Wheel_F.position.set(0.62, 0.28, 0);
  root.add(Wheel_F);

  const Wheel_R = new THREE.Mesh(wheelGeo, tireMat);
  Wheel_R.name = 'Wheel_R';
  Wheel_R.position.set(-0.56, 0.28, 0);
  root.add(Wheel_R);

  const chassis = new THREE.Mesh(g(new THREE.BoxGeometry(1.15, 0.26, 0.28)), bodyMat);
  chassis.position.set(0.04, 0.52, 0);
  root.add(chassis);

  const fork = new THREE.Mesh(g(new THREE.CylinderGeometry(0.04, 0.04, 0.68, 10)), frameMat);
  fork.position.set(0.46, 0.62, 0);
  fork.rotation.z = 0.38;
  root.add(fork);

  const Handlebar = new THREE.Group();
  Handlebar.name = 'Handlebar';
  Handlebar.position.set(0.36, 0.92, 0);
  const bar = new THREE.Mesh(g(new THREE.CylinderGeometry(0.025, 0.025, 0.58, 10)), frameMat);
  bar.rotation.x = Math.PI / 2;
  Handlebar.add(bar);
  const headlight = new THREE.Mesh(
    g(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12)),
    m(new THREE.MeshStandardMaterial({ color: '#FFF7E0', emissive: COLORS.ember, emissiveIntensity: 0.6, roughness: 0.2 })),
  );
  headlight.rotation.z = Math.PI / 2;
  headlight.position.set(0.12, -0.05, 0);
  Handlebar.add(headlight);
  root.add(Handlebar);

  const CargoBox = new THREE.Mesh(g(new THREE.BoxGeometry(0.54, 0.46, 0.5)), cargoMat);
  CargoBox.name = 'CargoBox';
  CargoBox.position.set(-0.55, 0.86, 0);
  const cargoStripe = new THREE.Mesh(g(new THREE.BoxGeometry(0.55, 0.08, 0.51)), bodyMat);
  cargoStripe.position.set(0, 0.04, 0);
  CargoBox.add(cargoStripe);
  root.add(CargoBox);

  // Stylized rider silhouette
  const torso = new THREE.Mesh(g(new THREE.CapsuleGeometry(0.16, 0.34, 6, 12)), riderMat);
  torso.position.set(-0.04, 1.0, 0);
  torso.rotation.z = -0.18;
  root.add(torso);

  const helmet = new THREE.Mesh(g(new THREE.SphereGeometry(0.15, 14, 12)), helmetMat);
  helmet.position.set(0.05, 1.38, 0);
  root.add(helmet);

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

export function buildProceduralCourierVan(): ProceduralCourierVanRig {
  const root = new THREE.Group();
  root.name = 'courier_van';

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

  const paintMat = m(new THREE.MeshStandardMaterial({ color: COLORS.paper, roughness: 0.35, metalness: 0.18 }));
  const accentMat = m(new THREE.MeshStandardMaterial({ color: COLORS.flame, roughness: 0.35, metalness: 0.25 }));
  const glassMat = m(new THREE.MeshStandardMaterial({ color: '#1B2532', roughness: 0.12, metalness: 0.65 }));
  const tireMat = m(new THREE.MeshStandardMaterial({ color: '#15181E', roughness: 0.9, metalness: 0.05 }));
  const hubcapMat = m(new THREE.MeshStandardMaterial({ color: '#9BA3B0', roughness: 0.3, metalness: 0.75 }));
  const darkMetal = m(new THREE.MeshStandardMaterial({ color: '#252B36', roughness: 0.55, metalness: 0.5 }));

  // Cargo box body (+X is forward along highway)
  const cargoShell = new THREE.Mesh(g(new THREE.BoxGeometry(2.3, 1.38, 1.36)), paintMat);
  cargoShell.position.set(-0.35, 1.04, 0);
  root.add(cargoShell);

  // Flame brand stripe along both flanks
  const brandStripe = new THREE.Mesh(g(new THREE.BoxGeometry(2.32, 0.24, 1.38)), accentMat);
  brandStripe.position.set(-0.35, 0.84, 0);
  root.add(brandStripe);

  // Cab front
  const cab = new THREE.Mesh(g(new THREE.BoxGeometry(0.92, 1.06, 1.28)), paintMat);
  cab.position.set(1.18, 0.88, 0);
  root.add(cab);

  const windshield = new THREE.Mesh(g(new THREE.BoxGeometry(0.28, 0.46, 1.16)), glassMat);
  windshield.position.set(1.52, 1.12, 0);
  windshield.rotation.z = 0.24;
  root.add(windshield);

  const bumper = new THREE.Mesh(g(new THREE.BoxGeometry(3.4, 0.18, 1.38)), darkMetal);
  bumper.position.set(0.05, 0.34, 0);
  root.add(bumper);

  // 4 wheels
  const wheelGeo = g(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 20));
  wheelGeo.rotateX(Math.PI / 2);
  const rimGeo = g(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 12));
  rimGeo.rotateX(Math.PI / 2);

  const makeWheel = (name: string, x: number, z: number) => {
    const w = new THREE.Mesh(wheelGeo, tireMat);
    w.name = name;
    w.position.set(x, 0.34, z);
    const rim = new THREE.Mesh(rimGeo, hubcapMat);
    w.add(rim);
    root.add(w);
    return w;
  };

  const Wheel_FL = makeWheel('Wheel_FL', 1.1, 0.66);
  const Wheel_FR = makeWheel('Wheel_FR', 1.1, -0.66);
  const Wheel_RL = makeWheel('Wheel_RL', -0.95, 0.66);
  const Wheel_RR = makeWheel('Wheel_RR', -0.95, -0.66);

  // Articulated rear doors at x = -1.50
  const Door_Rear_L = new THREE.Group();
  Door_Rear_L.name = 'Door_Rear_L';
  Door_Rear_L.position.set(-1.5, 1.04, 0.65);
  const doorMeshL = new THREE.Mesh(g(new THREE.BoxGeometry(0.06, 1.24, 0.64)), accentMat);
  doorMeshL.position.set(0, 0, -0.32);
  Door_Rear_L.add(doorMeshL);
  root.add(Door_Rear_L);

  const Door_Rear_R = new THREE.Group();
  Door_Rear_R.name = 'Door_Rear_R';
  Door_Rear_R.position.set(-1.5, 1.04, -0.65);
  const doorMeshR = new THREE.Mesh(g(new THREE.BoxGeometry(0.06, 1.24, 0.64)), accentMat);
  doorMeshR.position.set(0, 0, 0.32);
  Door_Rear_R.add(doorMeshR);
  root.add(Door_Rear_R);

  return {
    root,
    nodes: { Wheel_FL, Wheel_FR, Wheel_RL, Wheel_RR, Door_Rear_L, Door_Rear_R },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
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

export function buildProceduralWarehouse(accentColor: string = COLORS.flame): ProceduralWarehouseRig {
  const root = new THREE.Group();
  root.name = 'warehouse';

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

  const wallMat = m(new THREE.MeshStandardMaterial({ color: '#1F2630', roughness: 0.72, metalness: 0.25 }));
  const floorMat = m(new THREE.MeshStandardMaterial({ color: '#161B22', roughness: 0.85, metalness: 0.1 }));
  const roofMat = m(new THREE.MeshStandardMaterial({ color: '#27303D', roughness: 0.6, metalness: 0.35 }));
  const accentMat = m(new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.38, metalness: 0.3 }));
  const rackMat = m(new THREE.MeshStandardMaterial({ color: '#465264', roughness: 0.5, metalness: 0.55 }));

  const Shell = new THREE.Group();
  Shell.name = 'Shell';

  const slab = new THREE.Mesh(g(new THREE.BoxGeometry(5.6, 0.14, 4.4)), floorMat);
  slab.position.set(0, 0.07, 0);
  Shell.add(slab);

  // Back wall & side dock walls (front open/low for clean isometric sightline)
  const backWall = new THREE.Mesh(g(new THREE.BoxGeometry(5.6, 2.2, 0.16)), wallMat);
  backWall.position.set(0, 1.17, -2.12);
  Shell.add(backWall);

  const leftWall = new THREE.Mesh(g(new THREE.BoxGeometry(0.16, 2.2, 1.5)), wallMat);
  leftWall.position.set(-2.72, 1.17, -1.35);
  Shell.add(leftWall);

  const rightWall = new THREE.Mesh(g(new THREE.BoxGeometry(0.16, 2.2, 1.5)), wallMat);
  rightWall.position.set(2.72, 1.17, -1.35);
  Shell.add(rightWall);

  // Storage racks along interior back wall
  for (let i = -1; i <= 1; i++) {
    const rack = new THREE.Mesh(g(new THREE.BoxGeometry(1.3, 1.5, 0.48)), rackMat);
    rack.position.set(i * 1.65, 0.9, -1.68);
    Shell.add(rack);
  }

  root.add(Shell);

  // Separate liftable Roof node (lifts cleanly during ORIGIN_HUB / DESTINATION_HUB beats)
  const Roof = new THREE.Group();
  Roof.name = 'Roof';
  const roofDeck = new THREE.Mesh(g(new THREE.BoxGeometry(5.85, 0.22, 4.65)), roofMat);
  roofDeck.position.set(0, 2.38, 0);
  Roof.add(roofDeck);
  const fascia = new THREE.Mesh(g(new THREE.BoxGeometry(5.9, 0.18, 0.12)), accentMat);
  fascia.position.set(0, 2.38, 2.34);
  Roof.add(fascia);
  root.add(Roof);

  return {
    root,
    nodes: { Shell, Roof },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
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

  const frameMat = m(new THREE.MeshStandardMaterial({ color: '#394352', roughness: 0.45, metalness: 0.65 }));
  const beltMat = m(new THREE.MeshStandardMaterial({ color: '#1B2028', roughness: 0.85, metalness: 0.1 }));
  const diverterMat = m(new THREE.MeshStandardMaterial({ color: COLORS.ember, roughness: 0.35, metalness: 0.45 }));
  const beamMat = m(new THREE.MeshBasicMaterial({ color: COLORS.flame, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }));

  // Main belt + Coimbatore spur lane
  const Belt = new THREE.Mesh(g(new THREE.BoxGeometry(4.4, 0.12, 0.88)), beltMat);
  Belt.name = 'Belt';
  Belt.position.set(0, 0.42, 0);
  root.add(Belt);

  const spurBelt = new THREE.Mesh(g(new THREE.BoxGeometry(1.4, 0.12, 1.25)), beltMat);
  spurBelt.position.set(1.1, 0.42, 0.96);
  root.add(spurBelt);

  const frame = new THREE.Mesh(g(new THREE.BoxGeometry(4.5, 0.36, 0.96)), frameMat);
  frame.position.set(0, 0.2, 0);
  root.add(frame);

  // Scanner gantry arch + Beam emissive plane
  const archL = new THREE.Mesh(g(new THREE.BoxGeometry(0.14, 1.3, 0.14)), frameMat);
  archL.position.set(0.2, 0.8, 0.56);
  root.add(archL);
  const archR = new THREE.Mesh(g(new THREE.BoxGeometry(0.14, 1.3, 0.14)), frameMat);
  archR.position.set(0.2, 0.8, -0.56);
  root.add(archR);
  const archTop = new THREE.Mesh(g(new THREE.BoxGeometry(0.24, 0.18, 1.28)), frameMat);
  archTop.position.set(0.2, 1.48, 0);
  root.add(archTop);

  const ScannerBeam = new THREE.Mesh(g(new THREE.PlaneGeometry(0.95, 0.92)), beamMat);
  ScannerBeam.name = 'Beam';
  ScannerBeam.position.set(0.2, 0.92, 0);
  ScannerBeam.rotation.y = Math.PI / 2;
  root.add(ScannerBeam);

  // Diverter pusher arm
  const Diverter = new THREE.Group();
  Diverter.name = 'Diverter';
  Diverter.position.set(1.1, 0.56, -0.58);
  const arm = new THREE.Mesh(g(new THREE.BoxGeometry(0.55, 0.16, 0.14)), diverterMat);
  Diverter.add(arm);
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

export function buildProceduralLaptop(): ProceduralLaptopRig {
  const root = new THREE.Group();
  root.name = 'laptop';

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

  const chassisMat = m(new THREE.MeshStandardMaterial({ color: '#2B323F', roughness: 0.28, metalness: 0.78 }));
  const keyMat = m(new THREE.MeshStandardMaterial({ color: '#14181E', roughness: 0.72, metalness: 0.15 }));
  const screenMat = m(new THREE.MeshStandardMaterial({ color: '#182230', emissive: COLORS.flame, emissiveIntensity: 0.18, roughness: 0.14, metalness: 0.12 }));

  const base = new THREE.Mesh(g(new THREE.BoxGeometry(1.42, 0.06, 0.96)), chassisMat);
  base.position.set(0, 0.03, 0);
  root.add(base);

  const keyboard = new THREE.Mesh(g(new THREE.BoxGeometry(1.24, 0.012, 0.56)), keyMat);
  keyboard.position.set(0, 0.064, -0.06);
  root.add(keyboard);

  const Lid = new THREE.Group();
  Lid.name = 'Lid';
  Lid.position.set(0, 0.06, -0.46);
  const lidBack = new THREE.Mesh(g(new THREE.BoxGeometry(1.42, 0.92, 0.04)), chassisMat);
  lidBack.position.set(0, 0.46, 0);
  Lid.add(lidBack);

  const Screen = new THREE.Mesh(g(new THREE.PlaneGeometry(1.32, 0.82)), screenMat);
  Screen.name = 'Screen';
  Screen.position.set(0, 0.46, 0.022);
  Lid.add(Screen);
  root.add(Lid);

  return {
    root,
    nodes: { Lid, Screen },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
    },
  };
}

export interface ProceduralSmartphoneRig {
  root: THREE.Group;
  nodes: { Screen: THREE.Mesh };
  dispose: () => void;
}

export function buildProceduralSmartphone(accentHex: string = COLORS.flame): ProceduralSmartphoneRig {
  const root = new THREE.Group();
  root.name = 'smartphone';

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

  const bodyMat = m(new THREE.MeshStandardMaterial({ color: '#242A35', roughness: 0.25, metalness: 0.82 }));
  const screenMat = m(new THREE.MeshStandardMaterial({ color: '#141A24', emissive: accentHex, emissiveIntensity: 0.22, roughness: 0.1, metalness: 0.15 }));

  const body = new THREE.Mesh(g(new THREE.BoxGeometry(0.46, 0.96, 0.055)), bodyMat);
  body.position.set(0, 0.48, 0);
  root.add(body);

  const Screen = new THREE.Mesh(g(new THREE.PlaneGeometry(0.41, 0.88)), screenMat);
  Screen.name = 'Screen';
  Screen.position.set(0, 0.48, 0.029);
  root.add(Screen);

  return {
    root,
    nodes: { Screen },
    dispose: () => {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
    },
  };
}
