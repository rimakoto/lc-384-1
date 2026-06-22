import {
  WHITE_KEYS,
  WHITE_KEY_WIDTH,
  WHITE_KEY_DEPTH,
  WHITE_KEY_HEIGHT,
} from '@/utils/pianoKeys';

export const PIANO_BODY_HEIGHT = 0.22;

const TOTAL_WHITE_WIDTH = WHITE_KEYS.length * WHITE_KEY_WIDTH;

export function PianoBody() {
  const bodyDepth = 0.7;
  const bodyWidth = TOTAL_WHITE_WIDTH + 0.1;
  const bodyHeight = PIANO_BODY_HEIGHT;
  const curveWidth = bodyWidth * 0.55;

  return (
    <group>
      <mesh position={[0, bodyHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[bodyWidth, bodyHeight, bodyDepth]} />
        <meshStandardMaterial color="#0c0c0f" roughness={0.35} metalness={0.55} />
      </mesh>

      <mesh position={[0, bodyHeight + 0.002, 0.18]} castShadow>
        <boxGeometry args={[curveWidth + 0.05, 0.006, bodyDepth * 0.55]} />
        <meshStandardMaterial color="#0c0c0f" roughness={0.3} metalness={0.6} />
      </mesh>

      <mesh position={[0, bodyHeight + 0.001, -0.02]} receiveShadow>
        <boxGeometry args={[TOTAL_WHITE_WIDTH, 0.003, WHITE_KEY_DEPTH + 0.02]} />
        <meshStandardMaterial color="#151518" roughness={0.95} />
      </mesh>

      <mesh position={[0, bodyHeight + 0.001, 0.15]} receiveShadow>
        <circleGeometry args={[0.35, 48]} />
        <meshStandardMaterial color="#3a1414" roughness={1} />
      </mesh>
      <mesh position={[0, bodyHeight + 0.008, 0.15]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.006, 24]} />
        <meshStandardMaterial color="#c9a961" roughness={0.3} metalness={0.9} />
      </mesh>

      {[-0.18, 0, 0.18].map((offsetX, i) => (
        <mesh key={i} position={[offsetX * bodyWidth * 0.4, bodyHeight + 0.05, 0.2]} castShadow>
          <boxGeometry args={[0.035, 0.1, 0.035]} />
          <meshStandardMaterial color="#2a1010" roughness={0.85} />
        </mesh>
      ))}
      {[-0.18, 0, 0.18].map((offsetX, i) => (
        <mesh key={`cap-${i}`} position={[offsetX * bodyWidth * 0.4, bodyHeight + 0.101, 0.2]} castShadow>
          <cylinderGeometry args={[0.038, 0.038, 0.004, 24]} />
          <meshStandardMaterial color="#c9a961" roughness={0.25} metalness={0.95} />
        </mesh>
      ))}

      <group position={[0, -0.001, 0]}>
        {[
          [-bodyWidth / 3, 0.2],
          [bodyWidth / 3, 0.2],
          [0, -0.18],
        ].map(([px, pz], i) => (
          <group key={i} position={[px, 0, pz]}>
            <mesh position={[0, -0.1, 0]} castShadow>
              <cylinderGeometry args={[0.018, 0.022, 0.2, 16]} />
              <meshStandardMaterial color="#111113" roughness={0.45} metalness={0.65} />
            </mesh>
            <mesh position={[0, -0.202, 0]} receiveShadow>
              <cylinderGeometry args={[0.036, 0.042, 0.008, 16]} />
              <meshStandardMaterial color="#c9a961" roughness={0.3} metalness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      <mesh position={[bodyWidth / 2 - 0.05, bodyHeight / 2 + 0.05, -bodyDepth / 2 + 0.05]} castShadow>
        <boxGeometry args={[0.008, 0.045, 0.05]} />
        <meshStandardMaterial color="#d4b060" roughness={0.2} metalness={1} />
      </mesh>
    </group>
  );
}
