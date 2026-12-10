import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { COLORS } from '../design/tokens';
import { useAsset } from '../assets/useAsset';
import { evaluateS17Finale } from '../scenes/choreographyFull';
import { scrollRuntime } from '../store/sceneStore';
import { buildProceduralParcelHero } from './proceduralAssets';
import {
  buildProceduralCourierVan,
  buildProceduralLaptop,
  buildProceduralSmartphone,
  buildProceduralWarehouse,
} from './proceduralLogisticsAssets';
import { createContactShadowTexture } from './textures';

const _target = new THREE.Vector3();

interface EcosystemFinale3DProps {
  isLite: boolean;
}

/**
 * S17 Ecosystem Finale 3D Platform (Section 5).
 * Laptop, two phones, hero parcel, courier van, and logistics hub stand on one platform
 * joined by glowing flame routes. Slow 20 deg orbit scrubbed cleanly by p.
 */
export function EcosystemFinale3D({ isLite }: EcosystemFinale3DProps) {
  const { gl, camera, invalidate } = useThree();

  useAsset('laptop');
  useAsset('smartphone');
  useAsset('parcel_hero');
  useAsset('courier_van');
  useAsset('logistics_hub');

  const maxAniso = useMemo(() => Math.min(8, gl.capabilities.getMaxAnisotropy()), [gl]);

  const parcel = useMemo(() => buildProceduralParcelHero(maxAniso), [maxAniso]);
  const laptop = useMemo(() => buildProceduralLaptop(maxAniso), [maxAniso]);
  const phoneCustomer = useMemo(() => buildProceduralSmartphone(COLORS.flame, 'customer', maxAniso), [maxAniso]);
  const phoneRider = useMemo(() => buildProceduralSmartphone(COLORS.success, 'rider', maxAniso), [maxAniso]);
  const van = useMemo(() => buildProceduralCourierVan(maxAniso), [maxAniso]);
  const hub = useMemo(() => buildProceduralWarehouse(COLORS.flame, 'Agni Express Hub', maxAniso), [maxAniso]);
  const contactShadowTex = useMemo(() => createContactShadowTexture(), []);

  // Connecting routes radiating from central hero parcel to all ecosystem touchpoints
  const routeCurves = useMemo(() => {
    const endpoints = [
      new THREE.Vector3(-1.9, 0.085, 0.7), // laptop
      new THREE.Vector3(-0.7, 0.085, 1.5), // customer phone
      new THREE.Vector3(0.85, 0.085, 1.4), // rider phone
      new THREE.Vector3(2.1, 0.085, 0.3), // van
      new THREE.Vector3(0.0, 0.085, -1.9), // hub
    ];
    return endpoints.map((end) => {
      const mid = end.clone().multiplyScalar(0.5);
      mid.y = 0.24;
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.085, 0), mid, end);
      return new THREE.TubeGeometry(curve, 32, 0.024, 8, false);
    });
  }, []);

  useEffect(() => {
    scrollRuntime.invalidateCanvas = invalidate;
    invalidate();
    return () => {
      if (scrollRuntime.invalidateCanvas === invalidate) {
        scrollRuntime.invalidateCanvas = null;
      }
      parcel.dispose();
      laptop.dispose();
      phoneCustomer.dispose();
      phoneRider.dispose();
      van.dispose();
      hub.dispose();
      contactShadowTex.dispose();
      routeCurves.forEach((g) => g.dispose());
    };
  }, [invalidate, parcel, laptop, phoneCustomer, phoneRider, van, hub, contactShadowTex, routeCurves]);

  useFrame(() => {
    const p = scrollRuntime.sceneProgress.s17 ?? 0;
    const state = evaluateS17Finale(p);

    camera.position.set(state.cameraPos.x, state.cameraPos.y, state.cameraPos.z);
    _target.set(state.cameraTarget.x, state.cameraTarget.y, state.cameraTarget.z);
    camera.lookAt(_target);
    if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - 35) > 0.1) {
      camera.fov = 35;
      camera.updateProjectionMatrix();
    }

    // Laptop lid starts poised open (-0.08 rad) so the dashboard screen is immediately visible, gliding wider to -0.24 rad
    laptop.nodes.Lid.rotation.x = THREE.MathUtils.lerp(-0.08, -0.24, state.laptopLidOpen);
  });

  const shadowSpots: [number, number, number][] = [
    [0, 0, 1.5], // Hero parcel
    [-1.9, 0.7, 1.55], // Laptop
    [-0.7, 1.5, 0.75], // Customer phone
    ...(isLite
      ? []
      : ([
          [0.85, 1.4, 0.75], // Rider phone
          [2.1, 0.2, 1.75], // Van
          [0, -1.9, 2.3], // Hub
        ] as [number, number, number][])),
  ];

  return (
    <group>
      {/* Matte obsidian studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[14, 48]} />
        <meshStandardMaterial color="#0D1016" roughness={0.92} metalness={0.05} envMapIntensity={0.3} />
      </mesh>

      {/* Circular architectural presentation plinth */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[3.4, 3.6, 0.08, 48]} />
        <meshStandardMaterial color="#181E27" roughness={0.48} metalness={0.28} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.085, 0]}>
        <ringGeometry args={[3.22, 3.3, 64]} />
        <meshBasicMaterial color={COLORS.flame} transparent opacity={0.65} />
      </mesh>

      {/* Soft radial contact shadows grounding each touchpoint on the plinth */}
      {shadowSpots.map(([sx, sz, size], idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[sx, 0.084, sz]}>
          <planeGeometry args={[size, size]} />
          <meshBasicMaterial map={contactShadowTex} transparent opacity={0.72} depthWrite={false} />
        </mesh>
      ))}

      {/* Connecting route conduits */}
      {routeCurves.map((geo, idx) => (
        <mesh key={idx} geometry={geo} visible={!isLite || idx < 2}>
          <meshStandardMaterial color={COLORS.flame} emissive={COLORS.flame} emissiveIntensity={0.65} roughness={0.3} />
        </mesh>
      ))}

      {/* Central Hero Parcel */}
      <primitive object={parcel.root} position={[0, 0.44, 0]} scale={0.92} rotation={[0, -0.35, 0]} />

      {/* Web Laptop with live Operations Control dashboard screen */}
      <primitive object={laptop.root} position={[-1.9, 0.08, 0.7]} rotation={[0, 0.48, 0]} />

      {/* Customer Mobile Phone (Material 3 Light UI) */}
      <primitive object={phoneCustomer.root} position={[-0.7, 0.08, 1.5]} rotation={[0, 0.25, 0]} />

      {/* Rider Mobile Phone, Branded Courier Van & Corrugated Hub (Full tier) */}
      {!isLite && (
        <>
          <primitive object={phoneRider.root} position={[0.85, 0.08, 1.4]} rotation={[0, -0.28, 0]} />
          <primitive object={van.root} position={[2.1, 0.08, 0.2]} scale={0.55} rotation={[0, -2.15, 0]} />
          <primitive object={hub.root} position={[0, 0.08, -1.9]} scale={0.42} />
        </>
      )}
    </group>
  );
}
