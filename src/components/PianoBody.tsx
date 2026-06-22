import {
  WHITE_KEYS,
  WHITE_KEY_WIDTH,
  WHITE_KEY_GAP,
  WHITE_KEY_DEPTH,
  WHITE_KEY_HEIGHT,
} from '@/utils/pianoKeys';

export const PIANO_BODY_HEIGHT = 0.2;
export const KEYBOARD_FRONT_Z = -0.335;

const TOTAL_WHITE_WIDTH = WHITE_KEYS.length * (WHITE_KEY_WIDTH + WHITE_KEY_GAP) - WHITE_KEY_GAP;

export function PianoBody() {
  const bodyDepth = 0.75;
  const bodyWidth = TOTAL_WHITE_WIDTH + 0.12;
  const bodyHeight = PIANO_BODY_HEIGHT;
  const tailWidth = bodyWidth * 0.5;

  const keyboardFrontZ = -bodyDepth / 2 + 0.04;
  const keyboardBackZ = keyboardFrontZ + WHITE_KEY_DEPTH;

  return (
    <group>
      <mesh position={[0, bodyHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[bodyWidth, bodyHeight, bodyDepth]} />
        <meshStandardMaterial color="#0c0c0f" roughness={0.4} metalness={0.5} />
      </mesh>

      <mesh position={[0, bodyHeight + 0.002, bodyDepth / 2 - 0.12]} castShadow>
        <boxGeometry args={[tailWidth, 0.008, 0.22]} />
        <meshStandardMaterial color="#0c0c0f" roughness={0.35} metalness={0.55} />
      </mesh>

      <mesh position={[0, bodyHeight + 0.002, 0.05]} castShadow>
        <boxGeometry args={[bodyWidth - 0.04, 0.006, bodyDepth * 0.6]} />
        <meshStandardMaterial color="#0f0f13" roughness={0.4} metalness={0.45} />
      </mesh>

      <mesh position={[0, bodyHeight - 0.006, keyboardBackZ - 0.02]} receiveShadow>
        <boxGeometry args={[TOTAL_WHITE_WIDTH + 0.04, 0.012, WHITE_KEY_DEPTH + 0.02]} />
        <meshStandardMaterial color="#050508" roughness={1} />
      </mesh>

      <mesh position={[0, bodyHeight + 0.002, keyboardBackZ - 0.02]} castShadow>
        <boxGeometry args={[TOTAL_WHITE_WIDTH + 0.06, 0.035, 0.2]} />
        <meshStandardMaterial color="#0a0a0f" roughness={0.45} metalness={0.45} />
      </mesh>

      <mesh position={[0, bodyHeight + 0.004, 0.2]} receiveShadow>
        <circleGeometry args={[0.32, 48]} />
        <meshStandardMaterial color="#3a1414" roughness={1} />
      </mesh>
      <mesh position={[0, bodyHeight + 0.012, 0.2]} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 0.008, 24]} />
        <meshStandardMaterial color="#c9a961" roughness={0.3} metalness={0.9} />
      </mesh>

      {[-0.15, 0, 0.15].map((offsetX, i) => (
        <group key={i} position={[offsetX * bodyWidth * 0.35, bodyHeight + 0.01, 0.22]}>
          <mesh position={[0, 0.045, 0]} castShadow>
            <boxGeometry args={[0.03, 0.09, 0.03]} />
            <meshStandardMaterial color="#251010" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.092, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.032, 0.004, 24]} />
            <meshStandardMaterial color="#d4af5a" roughness={0.25} metalness={0.95} />
          </mesh>
        </group>
      ))}

      <group position={[0, 0, 0]}>
        {[
          [-bodyWidth / 3, 0.22],
          [bodyWidth / 3, 0.22],
          [0, -0.18],
        ].map(([px, pz], i) => (
          <group key={i} position={[px, 0, pz]}>
            <mesh position={[0, -0.12, 0]} castShadow>
              <cylinderGeometry args={[0.02, 0.024, 0.24, 16]} />
              <meshStandardMaterial color="#111113" roughness={0.5} metalness={0.6} />
            </mesh>
            <mesh position={[0, -0.245, 0]} receiveShadow>
              <cylinderGeometry args={[0.038, 0.045, 0.01, 16]} />
              <meshStandardMaterial color="#c9a961" roughness={0.3} metalness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      <mesh position={[bodyWidth / 2 - 0.05, bodyHeight / 2 + 0.04, keyboardFrontZ + 0.02]} castShadow>
        <boxGeometry args={[0.008, 0.05, 0.045]} />
        <meshStandardMaterial color="#d4b060" roughness={0.2} metalness={1} />
      </mesh>

      <mesh
        position={[0, bodyHeight + 0.12, 0.18]}
        rotation={[-0.5, 0, 0]}
        castShadow
      >
        <boxGeometry args={[bodyWidth * 0.65, 0.008, 0.3]} />
        <meshStandardMaterial color="#0d0d11" roughness={0.35} metalness={0.55} side={2} />
      </mesh>
    </group>
  );
}
