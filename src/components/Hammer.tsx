import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PIANO_BODY_HEIGHT } from './PianoBody';

interface HammerProps {
  x: number;
  z: number;
  isPressed: boolean;
}

export function Hammer({ x, z, isPressed }: HammerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRot = isPressed ? -0.75 : 0.18;
  const baseY = PIANO_BODY_HEIGHT + 0.04;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const speed = isPressed ? 70 : 16;
    groupRef.current.rotation.x += (targetRot - groupRef.current.rotation.x) * Math.min(delta * speed, 1);
  });

  return (
    <group position={[x, baseY, z]}>
      <group ref={groupRef}>
        <mesh position={[0, 0.035, -0.01]} castShadow>
          <cylinderGeometry args={[0.004, 0.004, 0.08, 8]} />
          <meshStandardMaterial color="#8b5a2b" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.075, -0.015]} castShadow>
          <sphereGeometry args={[0.012, 12, 12]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.9} />
        </mesh>
      </group>
      <mesh>
        <cylinderGeometry args={[0.006, 0.006, 0.004, 8]} />
        <meshStandardMaterial color="#4a3020" metalness={0.3} roughness={0.6} />
      </mesh>
    </group>
  );
}
