import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PIANO_BODY_HEIGHT } from './PianoBody';
import { WHITE_KEY_HEIGHT } from '@/utils/pianoKeys';

interface HammerProps {
  x: number;
  z: number;
  isPressed: boolean;
  isBlack?: boolean;
}

export function Hammer({ x, z, isPressed, isBlack = false }: HammerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetRot = isPressed ? -1.55 : 1.45;
  const baseY = PIANO_BODY_HEIGHT + WHITE_KEY_HEIGHT - 0.03;
  const scale = isBlack ? 0.85 : 1;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const speed = isPressed ? 90 : 25;
    groupRef.current.rotation.x += (targetRot - groupRef.current.rotation.x) * Math.min(delta * speed, 1);
  });

  return (
    <group position={[x, baseY, z]}>
      <group ref={groupRef} scale={scale}>
        <mesh position={[0, 0.03, -0.01]} castShadow>
          <cylinderGeometry args={[0.003, 0.003, 0.065, 8]} />
          <meshStandardMaterial color="#6b4423" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.062, -0.015]} castShadow>
          <sphereGeometry args={[0.01, 12, 12]} />
          <meshStandardMaterial color="#e8ddd0" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.0045, 0.0045, 0.0025, 8]} />
          <meshStandardMaterial color="#3a2515" metalness={0.25} roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}
