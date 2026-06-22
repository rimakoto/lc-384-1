import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { Suspense, useRef, useCallback, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Piano } from '@/components/Piano';
import { ControlPanel } from '@/components/ControlPanel';

const CAMERA_DEFAULT = new THREE.Vector3(2.8, 2.3, 3.6);
const TARGET_DEFAULT = new THREE.Vector3(0, 0.35, 0);

interface CameraControllerProps {
  resetSignal: number;
}

function CameraController({ resetSignal }: CameraControllerProps) {
  const { camera } = useThree();
  const controlsRef = useRef<{ target: THREE.Vector3 } | null>(null);

  useEffect(() => {
    if (resetSignal === 0) return;
    camera.position.copy(CAMERA_DEFAULT);
    camera.lookAt(TARGET_DEFAULT);
    if (controlsRef.current) {
      controlsRef.current.target.copy(TARGET_DEFAULT);
    }
  }, [resetSignal, camera]);

  return (
    <OrbitControls
      ref={(el) => {
        if (el) controlsRef.current = el;
      }}
      enableDamping
      dampingFactor={0.08}
      minDistance={1.5}
      maxDistance={9}
      maxPolarAngle={Math.PI / 2 - 0.05}
      minPolarAngle={0.2}
      target={[0, 0.35, 0]}
    />
  );
}

interface SceneProps {
  resetSignal: number;
}

function Scene({ resetSignal }: SceneProps) {
  return (
    <>
      <color attach="background" args={['#0b0b10']} />
      <fog attach="fog" args={['#0b0b10', 6, 14]} />

      <ambientLight intensity={0.35} color="#8a8aaa" />

      <directionalLight
        position={[4, 6, 3]}
        intensity={1.1}
        color="#fff6e4"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={15}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />

      <spotLight
        position={[0, 5, 0.5]}
        angle={0.5}
        penumbra={0.8}
        intensity={0.9}
        color="#ffeac0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <spotLight
        position={[-2, 3, -1]}
        angle={0.6}
        penumbra={1}
        intensity={0.3}
        color="#6e8cff"
      />

      <hemisphereLight args={['#3a3a5c', '#0a0a0f', 0.3]} />

      <Suspense fallback={null}>
        <Piano />
      </Suspense>

      <ContactShadows
        position={[0, -0.35, 0]}
        opacity={0.7}
        scale={12}
        blur={2.4}
        far={2.5}
        color="#000000"
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#111116" roughness={0.9} metalness={0.1} />
      </mesh>

      <CameraController resetSignal={resetSignal} />

      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.35} luminanceSmoothing={0.9} mipmapBlur intensity={0.45} />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </>
  );
}

export default function Home() {
  const [resetSignal, setResetSignal] = useState(0);

  const handleResetCamera = useCallback(() => {
    setResetSignal((s) => s + 1);
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#0b0b10]">
      <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />

      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <h1
          className="text-2xl text-white/85 tracking-[0.3em] font-light"
          style={{ fontFamily: 'Georgia, "Playfair Display", serif' }}
        >
          VIRTUOSO
        </h1>
        <p className="text-xs text-white/40 tracking-widest mt-1 ml-1">3D GRAND PIANO</p>
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [2.8, 2.3, 3.6], fov: 45, near: 0.1, far: 100 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      >
        <Scene resetSignal={resetSignal} />
      </Canvas>

      <ControlPanel onResetCamera={handleResetCamera} />
    </div>
  );
}
