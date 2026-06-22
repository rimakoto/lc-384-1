import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  WHITE_KEY_WIDTH,
  WHITE_KEY_HEIGHT,
  WHITE_KEY_DEPTH,
  BLACK_KEY_WIDTH,
  BLACK_KEY_HEIGHT,
  BLACK_KEY_DEPTH,
  type PianoKeyData,
} from '@/utils/pianoKeys';
import { PIANO_BODY_HEIGHT } from './PianoBody';

interface PianoKeyProps {
  data: PianoKeyData;
  x: number;
  isPressed: boolean;
  onPress: () => void;
  onRelease: () => void;
}

export function PianoKey({ data, x, isPressed, onPress, onRelease }: PianoKeyProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const isBlack = data.isBlack;
  const width = isBlack ? BLACK_KEY_WIDTH : WHITE_KEY_WIDTH;
  const height = isBlack ? BLACK_KEY_HEIGHT : WHITE_KEY_HEIGHT;
  const depth = isBlack ? BLACK_KEY_DEPTH : WHITE_KEY_DEPTH;

  const baseY = PIANO_BODY_HEIGHT + (isBlack ? WHITE_KEY_HEIGHT + BLACK_KEY_HEIGHT / 2 : WHITE_KEY_HEIGHT / 2);
  const pressedY = baseY - (isBlack ? 0.008 : 0.012);

  const targetY = isPressed ? pressedY : baseY;
  const targetRot = isPressed ? -0.025 : 0;

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const k = Math.min(delta * 35, 1);
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * k;
    meshRef.current.rotation.x += (targetRot - meshRef.current.rotation.x) * k;
  });

  const color = isBlack ? '#141414' : hovered ? '#fffdf5' : '#f5f1e8';
  const emissive = hovered && !isPressed ? (isBlack ? '#2a2a2a' : '#fff0a8') : '#000000';

  return (
    <mesh
      ref={meshRef}
      position={[x, baseY, isBlack ? -WHITE_KEY_DEPTH / 2 + BLACK_KEY_DEPTH / 2 + 0.01 : 0]}
      castShadow
      receiveShadow
      onPointerDown={(e) => {
        e.stopPropagation();
        onPress();
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        onRelease();
      }}
      onPointerLeave={() => {
        setHovered(false);
        onRelease();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
    >
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.35}
        roughness={isBlack ? 0.55 : 0.4}
        metalness={isBlack ? 0.05 : 0.02}
      />
    </mesh>
  );
}
