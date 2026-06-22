import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PIANO_BODY_HEIGHT } from './PianoBody';
import { WHITE_KEY_HEIGHT } from '@/utils/pianoKeys';

interface HammerProps {
  x: number;
  z: number;
  isPressed: boolean;
}

export function Hammer({ x, z, isPressed }: HammerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRot = isPressed ? -0.85 : 0.25;
  const baseY = PIANO_BODY_HEIGHT + WHITE_KEY_HEIGHT + 0.005;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const speed = isPressed ? 75 : 20;
    groupRef.current.rotation.x += (targetRot - groupRef.current.rotation.x) * Math.min(delta * speed, 1);
  });

  return (
    <group position={[x, baseY, z]}>
      <group ref={groupRef}>
        <mesh position={[0, 0.032, -0.006]} castShadow>
          <cylinderGeometry args={[0.0035, 0.0035, 0.07, 8]} />
          <meshStandardMaterial color="#8b5a2b" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.068, -0.01]} castShadow>
          <sphereGeometry args={[0.011, 12, 12]} />
          <meshStandardMaterial color="#f0e6d6" roughness={0.92} />
        </mesh>
      </group>
      <mesh>
        <cylinderGeometry args={[0.005, 0.005, 0.003, 8]} />
        <meshStandardMaterial color="#4a3020" metalness={0.3} roughness={0.6} />
      </mesh>
    </group>
  );
}
