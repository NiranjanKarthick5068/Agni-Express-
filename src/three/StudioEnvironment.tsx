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
    scene.background = new THREE.Color(COLORS.ink);
    scene.fog = new THREE.FogExp2(COLORS.ink, 0.145);

    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  return (
    <>
      {/* Cool sky / dark studio ground hemisphere fill */}
      <hemisphereLight args={['#B8D0F0', '#161412', 0.55]} />

      {/* Warm key light from front-left */}
      <directionalLight
        position={[-3.4, 4.6, 3.8]}
        intensity={2.15}
        color="#FFE7CC"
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

      {/* Cool rim light from back-right */}
      <directionalLight position={[3.8, 2.8, -3.6]} intensity={1.15} color="#8CB8FF" />

      {/* Subtle warm bounce under-fill so shipping label & interior remain legible */}
      <pointLight position={[0, -0.8, 2.2]} intensity={0.45} distance={7} color="#FF9B6B" />
    </>
  );
}
