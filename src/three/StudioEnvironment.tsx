import { useEffect } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { COLORS } from '../design/tokens';

interface StudioEnvironmentProps {
  castShadows: boolean;
}

export function StudioEnvironment({ castShadows }: StudioEnvironmentProps) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.background = new THREE.Color(COLORS.studioBg);
    scene.fog = new THREE.FogExp2(COLORS.studioBg, 0.055);

    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  return (
    <>
      {/* Cinematic obsidian studio hemisphere fill */}
      <hemisphereLight args={['#E6EBF5', '#10141C', 0.65]} />

      {/* Warm studio key light from front-left */}
      <directionalLight
        position={[-3.4, 5.2, 4.2]}
        intensity={2.4}
        color="#FFF5E8"
        castShadow={castShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={16}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />

      {/* Crisp cool-steel rim light from back-right */}
      <directionalLight position={[4.2, 3.2, -3.4]} intensity={1.35} color="#A6C8FF" />

      {/* Subtle Agni flame under-fill */}
      <pointLight position={[0, 0.7, 2.8]} intensity={0.75} distance={9} color="#FF7A45" />
    </>
  );
}
