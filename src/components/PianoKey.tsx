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
  BLACK_KEY_Z_OFFSET,
} from '@/utils/pianoKeys';
import { PIANO_BODY_HEIGHT } from './PianoBody';
import { usePianoStore } from '@/store/pianoStore';

interface PianoKeyProps {
  note: string;
  isBlack?: boolean;
  x: number;
  z?: number;
  frontZ?: number;
  onPress?: () => void;
  onRelease?: () => void;
}

export function PianoKey({
  note,
  isBlack = false,
  x,
  frontZ = 0,
  onPress,
  onRelease,
}: PianoKeyProps) {
  const pivotRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const isPressed = usePianoStore((s) => s.pressedNotes.has(note));
  const markerEditMode = usePianoStore((s) => s.markerEditMode);
  const toggleMarker = usePianoStore((s) => s.toggleMarker);
  const pressNote = usePianoStore((s) => s.pressNote);
  const releaseNote = usePianoStore((s) => s.releaseNote);

  const width = isBlack ? BLACK_KEY_WIDTH : WHITE_KEY_WIDTH;
  const height = isBlack ? BLACK_KEY_HEIGHT : WHITE_KEY_HEIGHT;
  const depth = isBlack ? BLACK_KEY_DEPTH : WHITE_KEY_DEPTH;

  const keyBottomY = isBlack
    ? PIANO_BODY_HEIGHT + WHITE_KEY_HEIGHT + 0.006
    : PIANO_BODY_HEIGHT - 0.004;
  const keyBackZ = isBlack ? frontZ + BLACK_KEY_Z_OFFSET + depth : frontZ + depth;

  const pivotY = keyBottomY;
  const pivotZ = isBlack ? frontZ + BLACK_KEY_Z_OFFSET : frontZ;

  const meshOffsetY = height / 2;
  const meshOffsetZ = depth / 2;

  useFrame((_, delta) => {
    if (!pivotRef.current) return;
    const speed = isPressed ? 45 : 22;
    const target = isPressed ? -0.07 : 0;
    pivotRef.current.rotation.x += (target - pivotRef.current.rotation.x) * Math.min(delta * speed, 1);
  });

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    if (markerEditMode) {
      toggleMarker(note);
      return;
    }
    pressNote(note);
    onPress?.();
  };

  const handlePointerUp = (e: any) => {
    e.stopPropagation();
    if (markerEditMode) return;
    releaseNote(note);
    onRelease?.();
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    setHovered(false);
    if (markerEditMode) return;
    if (isPressed) {
      releaseNote(note);
      onRelease?.();
    }
  };

  if (isBlack) {
    return (
      <group position={[x, pivotY, pivotZ]}>
        <group ref={pivotRef}>
          <mesh
            position={[0, meshOffsetY, meshOffsetZ]}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
            }}
            onPointerOut={handlePointerOut}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial
              color={hovered ? '#1f1f1f' : '#0a0a0a'}
              emissive={hovered ? '#333333' : '#000000'}
              emissiveIntensity={hovered ? 0.5 : 0}
              roughness={0.25}
              metalness={0.2}
            />
          </mesh>
          <mesh
            position={[0, meshOffsetY + height / 2 - 0.001, meshOffsetZ]}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
            }}
            onPointerOut={handlePointerOut}
          >
            <boxGeometry args={[width - 0.004, 0.002, depth - 0.004]} />
            <meshStandardMaterial
              color={hovered ? '#2a2a2a' : '#151515'}
              roughness={0.15}
              metalness={0.3}
            />
          </mesh>
          <mesh
            position={[-width / 2 + 0.0015, meshOffsetY, meshOffsetZ]}
          >
            <boxGeometry args={[0.003, height, depth]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
          </mesh>
          <mesh
            position={[width / 2 - 0.0015, meshOffsetY, meshOffsetZ]}
          >
            <boxGeometry args={[0.003, height, depth]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
          </mesh>
        </group>
      </group>
    );
  }

  return (
    <group position={[x, pivotY, pivotZ]}>
      <group ref={pivotRef}>
        <mesh
          position={[0, meshOffsetY, meshOffsetZ]}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={handlePointerOut}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[width, height, depth]} />
          <meshStandardMaterial
            color={hovered ? '#fffef7' : '#f5f1e6'}
            emissive={hovered ? '#fff8e1' : '#000000'}
            emissiveIntensity={hovered ? 0.15 : 0}
            roughness={0.65}
            metalness={0.05}
          />
          <mesh position={[0, height / 2 - 0.001, 0]}>
            <boxGeometry args={[width - 0.003, 0.002, depth - 0.003]} />
            <meshStandardMaterial color="#ffffff" roughness={0.35} />
          </mesh>
          <mesh position={[-width / 2 + 0.001, 0, 0]}>
            <boxGeometry args={[0.002, height, depth]} />
            <meshStandardMaterial color="#8a8470" roughness={0.95} />
          </mesh>
          <mesh position={[width / 2 - 0.001, 0, 0]}>
            <boxGeometry args={[0.002, height, depth]} />
            <meshStandardMaterial color="#8a8470" roughness={0.95} />
          </mesh>
          <mesh position={[0, 0, depth / 2 - 0.006]}>
            <boxGeometry args={[width - 0.003, height, 0.012]} />
            <meshStandardMaterial color="#c0b8a5" roughness={0.85} />
          </mesh>
        </mesh>
      </group>
    </group>
  );
}
