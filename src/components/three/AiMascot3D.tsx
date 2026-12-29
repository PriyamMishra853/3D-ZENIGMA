import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { SceneErrorBoundary } from './SceneErrorBoundary';

export type MascotState = 'idle' | 'thinking' | 'replying';

function MascotMesh({ status }: { status: MascotState }) {
  const headRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const eyeLeftRef = useRef<THREE.Mesh>(null);
  const eyeRightRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const lerp = Math.min(1, delta * 5);

    if (headRef.current) {
      const targetScale = status === 'replying' ? 1.08 : status === 'thinking' ? 0.96 : 1.0;
      headRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), lerp);
      headRef.current.rotation.y =
        status === 'thinking' ? Math.sin(t * 4) * 0.35 : Math.sin(t * 1.1) * 0.18;
      headRef.current.rotation.x =
        status === 'replying' ? Math.sin(t * 6) * 0.08 : Math.cos(t * 0.8) * 0.06;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * (status === 'thinking' ? 2.6 : 0.6);
      ring1Ref.current.rotation.x = Math.PI * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * (status === 'thinking' ? 2.2 : 0.5);
      ring2Ref.current.rotation.z = Math.PI * 0.2;
    }

    const pulse = status === 'replying' ? 1 + Math.sin(t * 10) * 0.25 : 1;
    if (eyeLeftRef.current) eyeLeftRef.current.scale.y = pulse;
    if (eyeRightRef.current) eyeRightRef.current.scale.y = pulse;
  });

  const accent =
    status === 'thinking' ? '#F59E0B' : status === 'replying' ? '#15803D' : '#1457D9';

  return (
    <Float speed={status === 'thinking' ? 3 : 1.6} rotationIntensity={0.18} floatIntensity={0.28}>
      <group ref={headRef}>
        {/* Rounded Civic Bot Core */}
        <RoundedBox args={[1.6, 1.38, 1.25]} radius={0.38} smoothness={6} castShadow>
          <meshStandardMaterial color="#0B1F4D" roughness={0.28} metalness={0.38} />
        </RoundedBox>

        {/* Visor Face */}
        <RoundedBox args={[1.28, 0.72, 0.12]} radius={0.2} smoothness={4} position={[0, 0.05, 0.58]}>
          <meshStandardMaterial color="#071533" roughness={0.15} metalness={0.5} />
        </RoundedBox>

        {/* Expressive Eyes */}
        <mesh ref={eyeLeftRef} position={[-0.28, 0.08, 0.66]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.1} />
        </mesh>
        <mesh ref={eyeRightRef} position={[0.28, 0.08, 0.66]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.1} />
        </mesh>

        {/* Voice / Signal Bar */}
        <RoundedBox args={[0.42, 0.07, 0.06]} radius={0.03} position={[0, -0.15, 0.66]}>
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.7} />
        </RoundedBox>

        {/* Antenna */}
        <mesh position={[0, 0.88, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.36, 16]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.1, 0]}>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.9} />
        </mesh>

        {/* Orbital Telemetry Rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.42, 0.035, 16, 64]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.45} />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[1.68, 0.025, 16, 64]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

export const AiMascot3D: React.FC<{ status: MascotState; liteMode?: boolean }> = ({
  status,
  liteMode = false,
}) => {
  const ringColor =
    status === 'thinking' ? 'border-[#F59E0B]' : status === 'replying' ? 'border-[#15803D]' : 'border-[#1457D9]';

  const fallback = (
    <div className="w-full h-full flex items-center justify-center">
      <div className={`w-28 h-28 rounded-full bg-[#0B1F4D] border-4 ${ringColor} flex items-center justify-center shadow-xl transition-all`}>
        <div className="flex gap-3">
          <span className={`w-3.5 h-3.5 rounded-full ${status === 'thinking' ? 'bg-[#F59E0B] animate-pulse' : status === 'replying' ? 'bg-[#4ADE80]' : 'bg-[#60A5FA]'}`} />
          <span className={`w-3.5 h-3.5 rounded-full ${status === 'thinking' ? 'bg-[#F59E0B] animate-pulse' : status === 'replying' ? 'bg-[#4ADE80]' : 'bg-[#60A5FA]'}`} />
        </div>
      </div>
    </div>
  );

  if (liteMode) return fallback;

  return (
    <div className="w-full h-full">
      <SceneErrorBoundary fallback={fallback}>
        <Canvas camera={{ position: [0, 0.1, 4.4], fov: 40 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[4, 6, 5]} intensity={1.3} color="#FFF7ED" />
          <directionalLight position={[-4, -2, -3]} intensity={0.55} color="#BFDBFE" />
          <Suspense fallback={null}>
            <MascotMesh status={status} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
};
