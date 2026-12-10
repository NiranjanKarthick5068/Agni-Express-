import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { COLORS } from '../design/tokens';
import { getEcosystemRoles } from '../data/demo';
import { useAsset } from '../assets/useAsset';
import {
  degToRad,
  evaluateS01State,
  evaluateS02State,
  lerp,
} from '../scenes/choreography';
import { scrollRuntime, useSceneStore } from '../store/sceneStore';
import {
  buildProceduralLocationMarker,
  buildProceduralParcelHero,
} from './proceduralAssets';
import {
  createContactShadowTexture,
  createFloorMapTexture,
  createRolePanelTexture,
} from './textures';

const _lookAtVec = new THREE.Vector3();

interface OpeningEcosystem3DProps {
  isLite: boolean;
  isSoftwareGl: boolean;
}

export function OpeningEcosystem3D({ isLite, isSoftwareGl }: OpeningEcosystem3DProps) {
  const { gl, camera, invalidate } = useThree();
  const selectedRoleId = useSceneStore((s) => s.selectedRoleId);
  const setSelectedRoleId = useSceneStore((s) => s.setSelectedRoleId);
  const setFps = useSceneStore((s) => s.setFps);
  const debugEnabled = useSceneStore((s) => s.debugEnabled);

  // Manifest-driven asset checks (zero GLBs resolves cleanly to procedural stand-ins)
  useAsset('parcel_hero');
  useAsset('route_path');
  useAsset('location_marker');

  const maxAniso = useMemo(() => Math.min(8, gl.capabilities.getMaxAnisotropy()), [gl]);

  // Procedural Hero Parcel Rig
  const parcelRig = useMemo(() => buildProceduralParcelHero(maxAniso), [maxAniso]);

  // Procedural Origin & Destination Markers
  const originMarker = useMemo(
    () => buildProceduralLocationMarker(COLORS.flame, 'OriginMarker_Chennai'),
    [],
  );
  const destMarker = useMemo(
    () => buildProceduralLocationMarker(COLORS.success, 'DestMarker_Coimbatore'),
    [],
  );

  // Floor map & radial contact shadow
  const floorMapTex = useMemo(() => createFloorMapTexture(maxAniso), [maxAniso]);
  const contactShadowTex = useMemo(() => createContactShadowTexture(), []);

  // Corridor route tube geometry (Chennai -> Coimbatore stylized floor arc)
  const { routeGeo, routeTotalIndices } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, 0.035, 0.42),
      new THREE.Vector3(-0.7, 0.06, -0.05),
      new THREE.Vector3(0.3, 0.08, -0.35),
      new THREE.Vector3(1.5, 0.035, -0.58),
    ]);
    const geo = new THREE.TubeGeometry(curve, 64, 0.024, 8, false);
    const total = geo.index ? geo.index.count : geo.attributes.position.count;
    geo.setDrawRange(0, 0);
    return { routeGeo: geo, routeTotalIndices: total };
  }, []);

  // Ecosystem roles & 6 procedural 3D device panel textures
  const roles = useMemo(() => getEcosystemRoles(), []);
  const panelTextures = useMemo(
    () =>
      roles.map((r) =>
        createRolePanelTexture(r.title, r.metricValue, r.accentColor, r.oneLiner, maxAniso),
      ),
    [roles, maxAniso],
  );

  // Subtle slow dust motes (max 160, Full GPU tier only)
  const dustGeo = useMemo(() => {
    const count = 160;
    const positions = new Float32Array(count * 3);
    let seed = 9187;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 9;
      positions[i * 3 + 1] = rand() * 3.6 - 0.5;
      positions[i * 3 + 2] = (rand() - 0.5) * 7;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  // Cleanup GPU allocations on unmount
  useEffect(() => {
    return () => {
      parcelRig.dispose();
      originMarker.dispose();
      destMarker.dispose();
      floorMapTex.dispose();
      contactShadowTex.dispose();
      routeGeo.dispose();
      dustGeo.dispose();
      panelTextures.forEach((t) => t.dispose());
    };
  }, [
    parcelRig,
    originMarker,
    destMarker,
    floorMapTex,
    contactShadowTex,
    routeGeo,
    dustGeo,
    panelTextures,
  ]);

  // Register on-demand canvas invalidator
  useEffect(() => {
    scrollRuntime.invalidateCanvas = invalidate;
    invalidate();
    return () => {
      if (scrollRuntime.invalidateCanvas === invalidate) {
        scrollRuntime.invalidateCanvas = null;
      }
    };
  }, [invalidate]);

  // Trigger redraw when selected role changes
  useEffect(() => {
    invalidate();
  }, [selectedRoleId, invalidate]);

  const floorMapMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const routeMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const contactShadowRef = useRef<THREE.Mesh>(null);
  const panelGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const panelScreenMatRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const panelBorderMatRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);

  const lastFrameTimeRef = useRef<number>(performance.now());
  const fpsAccumRef = useRef<{ frames: number; lastReport: number }>({
    frames: 0,
    lastReport: performance.now(),
  });

  useFrame(() => {
    const now = performance.now();
    if (debugEnabled) {
      fpsAccumRef.current.frames += 1;
      const elapsed = now - fpsAccumRef.current.lastReport;
      if (elapsed >= 500) {
        const computed = Math.min(120, Math.round((fpsAccumRef.current.frames * 1000) / Math.max(16, now - lastFrameTimeRef.current)));
        setFps(computed);
        fpsAccumRef.current.frames = 0;
        fpsAccumRef.current.lastReport = now;
      }
    }
    lastFrameTimeRef.current = now;

    const activeScene = scrollRuntime.activeSceneId;
    const p1 = scrollRuntime.sceneProgress.s01 ?? 0;
    const p2 = scrollRuntime.sceneProgress.s02 ?? 0;
    const inS02 = activeScene === 's02' || p2 > 0.001;

    const s01 = evaluateS01State(inS02 ? 1 : p1, isLite);
    const s02 = evaluateS02State(inS02 ? p2 : 0);

    // Camera placement (pure function of scroll; gentle Y target lift keeps parcel below headline)
    const camPos = inS02 ? s02.cameraPos : s01.cameraPos;
    const camTarget = inS02 ? s02.cameraTarget : s01.cameraTarget;

    camera.position.set(camPos.x, camPos.y + (inS02 ? 0 : 0.18), camPos.z);
    _lookAtVec.set(camTarget.x, camTarget.y + (inS02 ? 0 : 0.44), camTarget.z);
    camera.lookAt(_lookAtVec);
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = inS02 ? s02.cameraFov : s01.cameraFov;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }

    // Hero parcel transform & articulated flaps
    const parcelBaseY = 0.36; // sits cleanly above floor y=0 with subtle lift
    const parcelScale = inS02 ? lerp(1, 0.86, Math.min(1, p2 * 3)) : 1;
    parcelRig.root.position.set(
      s01.parcelPos.x,
      parcelBaseY + s01.parcelPos.y,
      s01.parcelPos.z,
    );
    parcelRig.root.rotation.set(
      degToRad(s01.parcelRotDeg.x),
      degToRad(s01.parcelRotDeg.y),
      degToRad(s01.parcelRotDeg.z),
    );
    parcelRig.root.scale.setScalar(parcelScale);

    // Contact shadow tracks parcel XZ
    if (contactShadowRef.current) {
      contactShadowRef.current.position.set(s01.parcelPos.x, 0.006, s01.parcelPos.z);
      const shadowScale = 1.65 * parcelScale;
      contactShadowRef.current.scale.set(shadowScale, shadowScale, 1);
    }

    // Articulated flaps (front first: Flap_FL/Flap_FR open outward +X rotation, back flaps open -X rotation)
    const frontAngle = s01.flapFrontOpen * degToRad(128);
    const backAngle = s01.flapBackOpen * degToRad(122);
    parcelRig.nodes.Flap_FL.rotation.x = frontAngle;
    parcelRig.nodes.Flap_FR.rotation.x = frontAngle;
    parcelRig.nodes.Flap_BL.rotation.x = -backAngle;
    parcelRig.nodes.Flap_BR.rotation.x = -backAngle;

    // Packing tape fades before flaps separate
    parcelRig.materials.tapeMat.opacity = s01.tapeOpacity;
    parcelRig.nodes.Tape.visible = s01.tapeOpacity > 0.02;

    // Barcode laser sweep across shipping label
    parcelRig.nodes.ScanLine.visible = !inS02 && s01.scanLineVisible;
    if (parcelRig.nodes.ScanLine.visible) {
      parcelRig.nodes.ScanLine.position.y = lerp(-0.14, -0.02, s01.scanLineProgress);
    }

    // Floor map & flame corridor route
    const mapOpacity = inS02 ? 0 : s01.floorMapOpacity;
    if (floorMapMatRef.current) {
      floorMapMatRef.current.opacity = mapOpacity;
      floorMapMatRef.current.visible = mapOpacity > 0.01;
    }

    const drawCount = inS02 ? 0 : Math.floor(s01.routeDrawProgress * routeTotalIndices);
    routeGeo.setDrawRange(0, drawCount);
    if (routeMatRef.current) {
      routeMatRef.current.visible = drawCount > 0;
    }

    originMarker.root.visible = !inS02 && s01.originMarkerScale > 0.01;
    originMarker.root.scale.setScalar(Math.max(0.001, s01.originMarkerScale));

    destMarker.root.visible = !inS02 && s01.destMarkerScale > 0.01;
    destMarker.root.scale.setScalar(Math.max(0.001, s01.destMarkerScale));

    // 6 Ecosystem 3D device panels (rise out in S01 0.89..1.00, settle in S02 ring)
    const rise = inS02 ? 1 : s01.panelsRiseProgress;
    const showPanels = !isLite && rise > 0.01;

    for (let i = 0; i < 6; i++) {
      const grp = panelGroupRefs.current[i];
      if (!grp) continue;
      grp.visible = showPanels;
      if (!showPanels) continue;

      const targetPanel = s02.panels[i];
      const startX = s01.parcelPos.x;
      const startY = parcelBaseY + 0.1;
      const startZ = s01.parcelPos.z;

      const px = lerp(startX, targetPanel.position.x, rise);
      const py = lerp(startY, targetPanel.position.y, rise);
      const pz = lerp(startZ, targetPanel.position.z, rise);

      const isSelected = selectedRoleId === roles[i].id;
      const sc = lerp(0.18, targetPanel.scale * (isSelected ? 1.12 : 1), rise);

      grp.position.set(px, py + (isSelected ? 0.08 : 0), pz);
      grp.rotation.set(
        degToRad(lerp(0, targetPanel.tiltXDeg, rise)),
        degToRad(lerp(0, targetPanel.rotationYDeg, rise)),
        0,
      );
      grp.scale.setScalar(sc);

      const screenMat = panelScreenMatRefs.current[i];
      if (screenMat) {
        screenMat.opacity = rise * targetPanel.opacity;
      }
      const borderMat = panelBorderMatRefs.current[i];
      if (borderMat) {
        const active = isSelected || (inS02 && targetPanel.isHighlighted);
        borderMat.color.set(active ? COLORS.flame : '#2B3340');
        borderMat.emissive.set(active ? COLORS.flame : '#000000');
        borderMat.emissiveIntensity = active ? 0.35 : 0;
        borderMat.opacity = rise * targetPanel.opacity;
      }
    }
  });

  return (
    <group>
      {/* Deep matte studio floor fading seamlessly into ink horizon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow={!isSoftwareGl && !isLite}>
        <circleGeometry args={[12, 48]} />
        <meshStandardMaterial color="#0B0D10" roughness={0.98} metalness={0.0} envMapIntensity={0.1} />
      </mesh>

      {/* Soft radial contact shadow directly beneath hero parcel */}
      <mesh ref={contactShadowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={contactShadowTex}
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </mesh>

      {/* Stylized South India floor corridor map (revealed during S01 p 0.65..0.85) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -0.15]}>
        <planeGeometry args={[6.2, 4.4]} />
        <meshStandardMaterial
          ref={floorMapMatRef}
          map={floorMapTex}
          transparent
          opacity={0}
          roughness={0.85}
          metalness={0.05}
          depthWrite={false}
        />
      </mesh>

      {/* Flame corridor route tube (Chennai -> Coimbatore) */}
      <mesh geometry={routeGeo}>
        <meshStandardMaterial
          ref={routeMatRef}
          color={COLORS.flame}
          emissive={COLORS.flame}
          emissiveIntensity={0.65}
          roughness={0.35}
          metalness={0.2}
        />
      </mesh>

      {/* Origin & Destination Location Markers */}
      <primitive object={originMarker.root} position={[-1.55, 0.02, 0.42]} />
      <primitive object={destMarker.root} position={[1.5, 0.02, -0.58]} />

      {/* Hero Procedural Parcel */}
      <primitive object={parcelRig.root} />

      {/* 6 Ecosystem 3D Device Panels (Full tier, clickable in S02) */}
      {!isLite &&
        roles.map((role, i) => (
          <group
            key={role.id}
            ref={(el) => {
              panelGroupRefs.current[i] = el;
            }}
            visible={false}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedRoleId(selectedRoleId === role.id ? null : role.id);
            }}
          >
            {/* Chamfered metallic bezel frame */}
            <mesh>
              <boxGeometry args={[0.78, 0.52, 0.03]} />
              <meshStandardMaterial
                ref={(el) => {
                  panelBorderMatRefs.current[i] = el;
                }}
                color="#2B3340"
                roughness={0.3}
                metalness={0.78}
                transparent
              />
            </mesh>
            {/* Glassy screen surface displaying procedural role UI texture */}
            <mesh position={[0, 0, 0.017]}>
              <planeGeometry args={[0.72, 0.46]} />
              <meshStandardMaterial
                ref={(el) => {
                  panelScreenMatRefs.current[i] = el;
                }}
                map={panelTextures[i]}
                roughness={0.18}
                metalness={0.08}
                transparent
              />
            </mesh>
          </group>
        ))}

      {/* Subtle slow studio dust motes (Full GPU tier only, <= 200) */}
      {!isLite && !isSoftwareGl && (
        <points geometry={dustGeo}>
          <pointsMaterial
            color={COLORS.paper}
            size={0.022}
            transparent
            opacity={0.22}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      )}
    </group>
  );
}
