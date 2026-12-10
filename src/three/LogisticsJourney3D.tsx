import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { COLORS } from '../design/tokens';
import { useAsset } from '../assets/useAsset';
import { evaluateS14Journey } from '../scenes/choreographyFull';
import { scrollRuntime } from '../store/sceneStore';
import { buildProceduralLocationMarker, buildProceduralParcelHero } from './proceduralAssets';
import {
  buildProceduralConveyor,
  buildProceduralCourierVan,
  buildProceduralMotorcycle,
  buildProceduralWarehouse,
} from './proceduralLogisticsAssets';
import { createAsphaltRoadTextures, createConcreteDockTexture } from './realisticTextures';

const _lookTarget = new THREE.Vector3();

interface LogisticsJourney3DProps {
  isLite: boolean;
}

/**
 * S14 3D Logistics Journey diorama laid along the X axis:
 * Sender (0) -> Origin Hub (8) -> Highway (16..24) -> Destination Hub (32) -> Receiver (40).
 * Driven purely from scrollRuntime.sceneProgress.s14 with zero per-frame React state updates.
 */
export function LogisticsJourney3D({ isLite }: LogisticsJourney3DProps) {
  const { gl, camera, invalidate } = useThree();

  useAsset('parcel_hero');
  useAsset('motorcycle');
  useAsset('courier_van');
  useAsset('warehouse');
  useAsset('conveyor');
  useAsset('scanner');
  useAsset('location_marker');

  const maxAniso = useMemo(() => Math.min(8, gl.capabilities.getMaxAnisotropy()), [gl]);

  const parcel = useMemo(() => buildProceduralParcelHero(maxAniso), [maxAniso]);
  const pickupMoto = useMemo(() => buildProceduralMotorcycle(), []);
  const deliveryMoto = useMemo(() => buildProceduralMotorcycle(), []);
  const courierVan = useMemo(() => buildProceduralCourierVan(maxAniso), [maxAniso]);
  const originHub = useMemo(
    () => buildProceduralWarehouse(COLORS.flame, 'Chennai Origin Hub', maxAniso),
    [maxAniso],
  );
  const destHub = useMemo(
    () => buildProceduralWarehouse(COLORS.success, 'Coimbatore Hub', maxAniso),
    [maxAniso],
  );
  const conveyor = useMemo(() => buildProceduralConveyor(), []);
  const senderMarker = useMemo(() => buildProceduralLocationMarker(COLORS.flame, 'SenderMarker'), []);
  const receiverMarker = useMemo(() => buildProceduralLocationMarker(COLORS.success, 'ReceiverMarker'), []);

  const asphaltTex = useMemo(() => createAsphaltRoadTextures(maxAniso), [maxAniso]);
  const dockTex = useMemo(() => createConcreteDockTexture(maxAniso), [maxAniso]);

  // Corridor highway spline tube from x = 0 to x = 40
  const { corridorGeo, corridorTotal } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.045, 0),
      new THREE.Vector3(8, 0.045, 0),
      new THREE.Vector3(20, 0.045, 0),
      new THREE.Vector3(32, 0.045, 0),
      new THREE.Vector3(40, 0.045, 0),
    ]);
    const geo = new THREE.TubeGeometry(curve, 80, 0.08, 8, false);
    const total = geo.index ? geo.index.count : geo.attributes.position.count;
    return { corridorGeo: geo, corridorTotal: total };
  }, []);

  useEffect(() => {
    scrollRuntime.invalidateCanvas = invalidate;
    invalidate();
    return () => {
      if (scrollRuntime.invalidateCanvas === invalidate) {
        scrollRuntime.invalidateCanvas = null;
      }
      parcel.dispose();
      pickupMoto.dispose();
      deliveryMoto.dispose();
      courierVan.dispose();
      originHub.dispose();
      destHub.dispose();
      conveyor.dispose();
      senderMarker.dispose();
      receiverMarker.dispose();
      asphaltTex.map.dispose();
      asphaltTex.bumpMap.dispose();
      dockTex.dispose();
      corridorGeo.dispose();
    };
  }, [
    invalidate,
    parcel,
    pickupMoto,
    deliveryMoto,
    courierVan,
    originHub,
    destHub,
    conveyor,
    senderMarker,
    receiverMarker,
    asphaltTex,
    dockTex,
    corridorGeo,
  ]);

  const highwayMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const travelKeyRef = useRef<THREE.DirectionalLight>(null);
  const travelFillRef = useRef<THREE.PointLight>(null);
  const lightTargetObj = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    const p = scrollRuntime.sceneProgress.s14 ?? 0;
    const state = evaluateS14Journey(p);

    camera.position.set(state.cameraPos.x, state.cameraPos.y, state.cameraPos.z);
    _lookTarget.set(state.cameraTarget.x, state.cameraTarget.y, state.cameraTarget.z);
    camera.lookAt(_lookTarget);
    if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - 36) > 0.1) {
      camera.fov = 36;
      camera.updateProjectionMatrix();
    }

    // Keep studio lighting centered on the active diorama stage along X (0..40 m)
    lightTargetObj.position.set(state.cameraTarget.x, 0.5, 0);
    lightTargetObj.updateMatrixWorld();
    if (travelKeyRef.current) {
      travelKeyRef.current.position.set(state.cameraTarget.x - 4.5, 9.5, 7.5);
      travelKeyRef.current.target = lightTargetObj;
    }
    if (travelFillRef.current) {
      travelFillRef.current.position.set(state.cameraTarget.x + 4.0, 5.2, 5.5);
    }

    // Parcel position & scale (hides inside van during IN_TRANSIT)
    const insideVan = state.status === 'IN_TRANSIT';
    parcel.root.visible = !insideVan;
    parcel.root.scale.setScalar(0.55);
    const parcelY =
      state.status === 'SCANNED' || state.status === 'SORTED'
        ? 0.72
        : state.status === 'PICKED_UP' || state.status === 'OUT_FOR_DELIVERY'
          ? 1.12
          : 0.35;
    parcel.root.position.set(state.parcelX, parcelY, state.parcelZ);
    parcel.root.rotation.set(0, 0, 0);

    // Hub roofs lift cleanly during interior beats
    originHub.nodes.Roof.position.y = state.originRoofLift * 3.8;
    originHub.nodes.Roof.visible = !isLite && state.originRoofLift < 0.92;
    destHub.nodes.Roof.position.y = state.destRoofLift * 3.8;
    destHub.nodes.Roof.visible = !isLite && state.destRoofLift < 0.92;

    // Conveyor scanner beam & diverter arm
    conveyor.root.visible = !isLite;
    conveyor.nodes.ScannerBeam.visible = state.scannerBeamActive;
    conveyor.materials.beamMat.color.set(state.scannerMatched ? COLORS.success : COLORS.flame);
    conveyor.nodes.Diverter.position.z = -0.58 + state.diverterPush * 0.95;

    // Pickup motorcycle
    pickupMoto.root.position.set(state.motoPickupX, 0, 0);
    pickupMoto.nodes.Wheel_F.rotation.z = -state.motoWheelAngle;
    pickupMoto.nodes.Wheel_R.rotation.z = -state.motoWheelAngle;

    // Delivery motorcycle
    deliveryMoto.root.position.set(state.motoDeliveryX, 0, 0);
    deliveryMoto.nodes.Wheel_F.rotation.z = -state.motoWheelAngle;
    deliveryMoto.nodes.Wheel_R.rotation.z = -state.motoWheelAngle;

    // Courier van along highway with articulated rear doors & distance-locked wheels
    courierVan.root.position.set(state.vanX, 0, 0);
    const doorSwing = (1 - state.vanDoorClose) * (Math.PI * 0.58);
    courierVan.nodes.Door_Rear_L.rotation.y = doorSwing;
    courierVan.nodes.Door_Rear_R.rotation.y = -doorSwing;
    courierVan.nodes.Wheel_FL.rotation.z = -state.vanWheelAngle;
    courierVan.nodes.Wheel_FR.rotation.z = -state.vanWheelAngle;
    courierVan.nodes.Wheel_RL.rotation.z = -state.vanWheelAngle;
    courierVan.nodes.Wheel_RR.rotation.z = -state.vanWheelAngle;

    // Receiver proof marker drop at x = 40
    receiverMarker.root.scale.setScalar(Math.max(0.01, state.markerDropScale * 1.4));
    receiverMarker.root.visible = state.markerDropScale > 0.02;

    // Route progress drawRange
    corridorGeo.setDrawRange(0, Math.floor(state.routeProgress * corridorTotal));
  });

  return (
    <group>
      {/* Dedicated camera-tracking obsidian studio lighting across full 40 m logistics corridor */}
      <primitive object={lightTargetObj} />
      <hemisphereLight args={['#DCE7F7', '#0E1218', 0.9]} />
      <directionalLight ref={travelKeyRef} position={[4, 9.5, 7.5]} intensity={2.35} color="#FFF3E0" />
      <pointLight ref={travelFillRef} position={[8, 5.2, 5.5]} intensity={14} distance={28} decay={1.6} color="#9AC5FF" />

      {/* Ground plane stretching across full 40 m corridor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20, -0.02, 0]}>
        <planeGeometry args={[76, 30]} />
        <meshStandardMaterial color="#0D1117" roughness={0.94} metalness={0.05} />
      </mesh>

      {/* Realistic textured granular asphalt highway from x = -2 to x = 42 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20, 0.005, 0]}>
        <planeGeometry args={[46, 3.2]} />
        <meshStandardMaterial
          ref={highwayMatRef}
          map={asphaltTex.map}
          bumpMap={asphaltTex.bumpMap}
          bumpScale={0.03}
          roughness={0.88}
          metalness={0.04}
        />
      </mesh>

      {/* Roadside reflective safety bollards along the inter-city highway stretch */}
      {!isLite &&
        [14, 17, 20, 23, 26].map((bx) => (
          <group key={bx} position={[bx, 0, -1.85]}>
            <mesh position={[0, 0.34, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.68, 8]} />
              <meshStandardMaterial color="#252D3A" roughness={0.5} metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.56, 0]}>
              <cylinderGeometry args={[0.046, 0.046, 0.1, 8]} />
              <meshStandardMaterial color={COLORS.ember} emissive={COLORS.ember} emissiveIntensity={0.7} roughness={0.3} />
            </mesh>
          </group>
        ))}

      {/* Active progress route tube */}
      <mesh geometry={corridorGeo}>
        <meshStandardMaterial color={COLORS.flame} emissive={COLORS.flame} emissiveIntensity={0.65} roughness={0.3} />
      </mesh>

      {/* Sender concrete dock platform (x = 0) */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[2.8, 0.12, 2.8]} />
        <meshStandardMaterial map={dockTex} roughness={0.84} metalness={0.06} />
      </mesh>
      <primitive object={senderMarker.root} position={[-0.95, 0.12, -0.85]} scale={1.3} />

      {/* Chennai Origin Hub (x = 8.8) + internal conveyor & gantry scanner */}
      <primitive object={originHub.root} position={[8.8, 0, 0]} />
      <primitive object={conveyor.root} position={[8.4, 0.12, 0]} />

      {/* Coimbatore Destination Hub (x = 32) */}
      <primitive object={destHub.root} position={[32.0, 0, 0]} />

      {/* Receiver doorstep concrete platform (x = 40) */}
      <mesh position={[40, 0.06, 0]}>
        <boxGeometry args={[2.8, 0.12, 2.8]} />
        <meshStandardMaterial map={dockTex} roughness={0.84} metalness={0.06} />
      </mesh>
      <primitive object={receiverMarker.root} position={[40, 0.12, -0.75]} />

      {/* Vehicles & Hero Parcel */}
      <primitive object={pickupMoto.root} />
      <primitive object={courierVan.root} />
      <primitive object={deliveryMoto.root} />
      <primitive object={parcel.root} />
    </group>
  );
}
