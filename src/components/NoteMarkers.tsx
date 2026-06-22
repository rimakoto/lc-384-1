import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePianoStore } from '@/store/pianoStore';
import {
  PIANO_KEYS,
  WHITE_KEYS,
  getWhiteKeyX,
  WHITE_KEY_HEIGHT,
  WHITE_KEY_WIDTH,
  WHITE_KEY_GAP,
  type PianoKeyData,
} from '@/utils/pianoKeys';
import { PIANO_BODY_HEIGHT } from './PianoBody';

interface NoteMarkersProps {
  frontZ?: number;
}

function buildWhiteNoteIndexMap(): Map<string, number> {
  const map = new Map<string, number>();
  WHITE_KEYS.forEach((k) => map.set(k.note, k.whiteIndex));
  return map;
}

function getKeyPosition(key: PianoKeyData, whiteNoteMap: Map<string, number>, frontZ: number) {
  const pitch = WHITE_KEY_WIDTH + WHITE_KEY_GAP;
  if (!key.isBlack) {
    return {
      x: getWhiteKeyX(key.whiteIndex),
      z: frontZ - 0.05,
      baseY: PIANO_BODY_HEIGHT + WHITE_KEY_HEIGHT + 0.05,
    };
  }
  const baseNote = key.note.replace('#', '');
  const octaveStr = key.note.match(/\d+/)?.[0] ?? '4';
  const precedingWhiteNote = baseNote + octaveStr;
  const whiteIdx = whiteNoteMap.get(precedingWhiteNote) ?? 0;
  return {
    x: getWhiteKeyX(whiteIdx) + pitch / 2,
    z: frontZ - 0.11,
    baseY: PIANO_BODY_HEIGHT + WHITE_KEY_HEIGHT + 0.07,
  };
}

export function NoteMarkers({ frontZ = 0 }: NoteMarkersProps) {
  const markersVisible = usePianoStore((s) => s.markersVisible);
  const markerMap = usePianoStore((s) => s.markerMap);
  const refs = useRef<Map<string, THREE.Mesh>>(new Map());
  const whiteNoteMap = useMemo(buildWhiteNoteIndexMap, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((mesh) => {
      if (mesh) {
        const target = mesh.userData.baseY + Math.sin(t * 2 + mesh.position.x * 5) * 0.004;
        mesh.position.y += (target - mesh.position.y) * 0.12;
      }
    });
  });

  if (!markersVisible) return null;

  return (
    <group>
      {PIANO_KEYS.map((key) => {
        const color = markerMap[key.note];
        if (!color) return null;
        const pos = getKeyPosition(key, whiteNoteMap, frontZ);
        return (
          <mesh
            key={key.note}
            ref={(el) => {
              if (el) {
                el.userData.baseY = pos.baseY;
                refs.current.set(key.note, el);
              }
            }}
            position={[pos.x, pos.baseY, pos.z]}
          >
            <sphereGeometry args={[0.016, 20, 20]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.9}
              roughness={0.2}
              metalness={0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
}
