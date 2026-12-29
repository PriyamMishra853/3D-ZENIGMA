import React, { useMemo, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { SceneKey } from '../../data/sancharData';
import { SceneErrorBoundary } from './SceneErrorBoundary';

interface PhoneProps {
  activeScene: SceneKey;
  scrollProgress: number;
  zoomed?: boolean;
  onPhoneClick?: () => void;
}

const SCENE_COLORS: Record<SceneKey, string> = {
  hero: '#1457D9',
  banners: '#F59E0B',
  leadership: '#0B1F4D',
  'chakshu-fraud': '#B91C1C',
  'chakshu-spam': '#D97706',
  'ceir-block': '#1457D9',
  'tafcop-sim': '#0284C7',
  'imei-kym': '#15803D',
  'ricwin-intl': '#B91C1C',
  'wireline-isp': '#0F766E',
  'trusted-contacts': '#15803D',
  'ai-helper': '#1457D9',
  impact: '#F59E0B',
  'mobile-app': '#15803D',
  awareness: '#F59E0B',
  'about-faq': '#0B1F4D',
  'gallery-footer': '#1457D9',
};

const TARGET_ROTATION: Record<SceneKey, [number, number, number]> = {
  hero: [-0.08, -0.32, 0.04],
  banners: [0.05, 0.25, -0.05],
  leadership: [0, 0, 0],
  'chakshu-fraud': [0.16, -0.45, 0.08],
  'chakshu-spam': [-0.06, 0.44, -0.06],
  'ceir-block': [0.08, -0.22, 0.08],
  'tafcop-sim': [0.05, 0.56, -0.04],
  'imei-kym': [0.06, Math.PI - 0.24, 0.03],
  'ricwin-intl': [-0.1, -0.48, 0.05],
  'wireline-isp': [0.18, 0.3, -0.06],
  'trusted-contacts': [-0.04, 0.16, 0.02],
  'ai-helper': [0.02, -0.26, 0.04],
  impact: [0.1, 0.32, 0.02],
  'mobile-app': [0, -0.15, 0],
  awareness: [0.05, 0.2, -0.04],
  'about-faq': [0, -0.25, 0],
  'gallery-footer': [0.04, 0.32, 0],
};

function HeroPhoneMesh({ activeScene, scrollProgress, zoomed = false, onPhoneClick }: PhoneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const waveRef = useRef<THREE.Group>(null);
  const simRef = useRef<THREE.Group>(null);
  const globeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Mesh>(null);

  const screenColor = useMemo(() => new THREE.Color(SCENE_COLORS[activeScene]), [activeScene]);
  const orbitAngles = useMemo(() => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const lerpSpeed = Math.min(1, delta * 4.2);

    if (groupRef.current) {
      const [rx, ry, rz] = TARGET_ROTATION[activeScene];
      const wobbleY = Math.sin(t * 0.65) * 0.055;
      const wobbleX = Math.cos(t * 0.5) * 0.025;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, rx + wobbleX, lerpSpeed);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, ry + wobbleY, lerpSpeed);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, rz, lerpSpeed);

      const baseScale =
        zoomed || activeScene === 'chakshu-fraud' || activeScene === 'imei-kym'
          ? 1.12
          : 0.98;
      groupRef.current.scale.lerp(new THREE.Vector3(baseScale, baseScale, baseScale), lerpSpeed);
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.07 - scrollProgress * 0.04;
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.y = t * 0.4;
      orbitRef.current.rotation.z = Math.sin(t * 0.25) * 0.1;
    }

    if (waveRef.current) {
      waveRef.current.children.forEach((child, idx) => {
        const pulse = (Math.sin(t * 3.8 - idx * 0.7) + 1) * 0.5;
        const s = 0.78 + pulse * 0.62;
        child.scale.set(s, s, 1);
      });
    }

    if (simRef.current) {
      simRef.current.children.forEach((sim, idx) => {
        const spread = activeScene === 'tafcop-sim' ? 1 : 0.1;
        sim.position.x = THREE.MathUtils.lerp(sim.position.x, 1.32 + idx * 0.36 * spread, lerpSpeed);
        sim.position.y = THREE.MathUtils.lerp(sim.position.y, (idx - 1) * 0.32 * spread, lerpSpeed);
        sim.rotation.z = THREE.MathUtils.lerp(sim.rotation.z, (idx - 1) * -0.18 * spread, lerpSpeed);
      });
    }

    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.5;
      globeRef.current.rotation.x = 0.22;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.65;
    }

    if (shieldRef.current) {
      shieldRef.current.rotation.y = t * 0.45;
    }
  });

  const showOrbits = activeScene === 'hero' || activeScene === 'banners' || activeScene === 'mobile-app';
  const showWave = activeScene === 'chakshu-fraud';
  const showSpamRing = activeScene === 'chakshu-spam';
  const showShield = activeScene === 'ceir-block' || activeScene === 'trusted-contacts';
  const showSims = activeScene === 'tafcop-sim';
  const showImeiXray = activeScene === 'imei-kym';
  const showGlobe = activeScene === 'ricwin-intl' || activeScene === 'wireline-isp';

  return (
    <Float speed={1.35} rotationIntensity={0.07} floatIntensity={0.16}>
      <group
        ref={groupRef}
        onClick={(e) => {
          if (onPhoneClick) {
            e.stopPropagation();
            onPhoneClick();
          }
        }}
        onPointerOver={() => {
          if (onPhoneClick) document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          if (onPhoneClick) document.body.style.cursor = 'auto';
        }}
      >
        {/* Main Phone Chassis */}
        <RoundedBox args={[1.95, 3.85, 0.24]} radius={0.28} smoothness={6} castShadow receiveShadow>
          <meshStandardMaterial color="#0B1F4D" roughness={0.32} metalness={0.3} />
        </RoundedBox>

        {/* Gold/Saffron Precision Rim */}
        <RoundedBox args={[2.0, 3.9, 0.08]} radius={0.29} smoothness={4} position={[0, 0, -0.02]}>
          <meshStandardMaterial color="#F59E0B" roughness={0.35} metalness={0.55} opacity={0.85} transparent />
        </RoundedBox>

        {/* Screen */}
        <RoundedBox args={[1.72, 3.55, 0.05]} radius={0.2} smoothness={4} position={[0, 0, 0.12]}>
          <meshStandardMaterial
            color={screenColor}
            emissive={screenColor}
            emissiveIntensity={0.28}
            roughness={0.18}
            metalness={0.12}
          />
        </RoundedBox>

        {/* Clean Minimal UI Layer */}
        <RoundedBox args={[1.38, 0.42, 0.03]} radius={0.08} smoothness={2} position={[0, 1.05, 0.16]}>
          <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[1.38, 0.78, 0.03]} radius={0.08} smoothness={2} position={[0, 0.22, 0.16]}>
          <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[1.15, 0.42, 0.03]} radius={0.1} smoothness={2} position={[0, -0.78, 0.16]}>
          <meshStandardMaterial color="#F59E0B" roughness={0.35} />
        </RoundedBox>

        {/* Dynamic Island */}
        <RoundedBox args={[0.58, 0.12, 0.04]} radius={0.06} smoothness={3} position={[0, 1.56, 0.16]}>
          <meshStandardMaterial color="#071533" roughness={0.2} />
        </RoundedBox>

        {/* Rear Camera Island */}
        <group position={[-0.45, 1.2, -0.14]}>
          <RoundedBox args={[0.72, 0.72, 0.08]} radius={0.14} smoothness={4}>
            <meshStandardMaterial color="#102A63" roughness={0.25} metalness={0.42} />
          </RoundedBox>
          <mesh position={[-0.16, 0.16, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.06, 24]} />
            <meshStandardMaterial color="#071533" metalness={0.8} roughness={0.1} />
          </mesh>
          <mesh position={[0.16, -0.16, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.06, 24]} />
            <meshStandardMaterial color="#071533" metalness={0.8} roughness={0.1} />
          </mesh>
        </group>

        {/* IMEI X-Ray Back Plate */}
        {showImeiXray && (
          <group position={[0, -0.25, -0.17]} rotation={[0, Math.PI, 0]}>
            <RoundedBox args={[1.45, 1.15, 0.04]} radius={0.1} smoothness={3}>
              <meshStandardMaterial color="#15803D" emissive="#15803D" emissiveIntensity={0.65} roughness={0.2} />
            </RoundedBox>
            {[0.25, 0, -0.25].map((y, idx) => (
              <RoundedBox key={idx} args={[1.05, 0.12, 0.03]} radius={0.04} position={[0, y, 0.04]}>
                <meshStandardMaterial color="#DCFCE7" emissive="#DCFCE7" emissiveIntensity={0.4} />
              </RoundedBox>
            ))}
          </group>
        )}

        {/* 8 Orbiting Service Nodes (Hero) */}
        {showOrbits && (
          <group ref={orbitRef}>
            {orbitAngles.map((angle, idx) => {
              const colors = ['#B91C1C', '#F59E0B', '#1457D9', '#0284C7', '#15803D', '#B91C1C', '#0F766E', '#15803D'];
              return (
                <mesh
                  key={idx}
                  position={[Math.cos(angle) * 2.15, Math.sin(angle * 2) * 0.42, Math.sin(angle) * 1.4]}
                  castShadow
                >
                  <sphereGeometry args={[0.16, 20, 20]} />
                  <meshStandardMaterial
                    color={colors[idx]}
                    roughness={0.25}
                    metalness={0.2}
                    emissive={colors[idx]}
                    emissiveIntensity={0.3}
                  />
                </mesh>
              );
            })}
          </group>
        )}

        {/* Chakshu Red Waveform + Lens */}
        {showWave && (
          <group ref={waveRef} position={[0, 1.5, 0.35]}>
            {[0.38, 0.68, 0.98].map((r, idx) => (
              <mesh key={idx}>
                <torusGeometry args={[r, 0.035, 16, 48]} />
                <meshStandardMaterial color="#B91C1C" emissive="#B91C1C" emissiveIntensity={0.75} />
              </mesh>
            ))}
            <mesh position={[0.92, -0.25, 0.35]} rotation={[0.2, -0.3, 0]}>
              <torusGeometry args={[0.48, 0.065, 20, 48]} />
              <meshStandardMaterial color="#F59E0B" roughness={0.3} metalness={0.5} />
            </mesh>
          </group>
        )}

        {/* Spam 7-Day Countdown Ring */}
        {showSpamRing && (
          <group>
            <mesh ref={ringRef} position={[0, 0, 0.3]}>
              <torusGeometry args={[2.05, 0.075, 20, 64, Math.PI * 1.65]} />
              <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.4} roughness={0.3} />
            </mesh>
            {[-1.5, 1.5, -1.42, 1.55].map((x, idx) => (
              <RoundedBox
                key={idx}
                args={[0.66, 0.3, 0.14]}
                radius={0.1}
                position={[x, (idx % 2 === 0 ? 0.58 : -0.45) + idx * 0.14, 0.42]}
              >
                <meshStandardMaterial color={idx % 2 === 0 ? '#FEE2E2' : '#FEF3C7'} roughness={0.4} />
              </RoundedBox>
            ))}
          </group>
        )}

        {/* Translucent Protective Shield */}
        {showShield && (
          <mesh ref={shieldRef} position={[0, 0, 0.2]}>
            <octahedronGeometry args={[1.65, 1]} />
            <meshPhysicalMaterial
              color={activeScene === 'trusted-contacts' ? '#15803D' : '#1457D9'}
              transparent
              opacity={0.28}
              roughness={0.15}
              metalness={0.1}
              wireframe={false}
            />
          </mesh>
        )}

        {/* Fanned-out SIM Cards */}
        <group ref={simRef} visible={showSims}>
          {[
            { color: '#15803D', label: 'ok-1' },
            { color: '#0284C7', label: 'ok-2' },
            { color: '#B91C1C', label: 'unknown' },
          ].map((sim, idx) => (
            <RoundedBox
              key={sim.label}
              args={[0.8, 1.1, 0.08]}
              radius={0.1}
              position={[1.32 + idx * 0.26, (idx - 1) * 0.26, 0.35 + idx * 0.12]}
              castShadow
            >
              <meshStandardMaterial color={sim.color} roughness={0.3} emissive={sim.color} emissiveIntensity={0.22} />
            </RoundedBox>
          ))}
        </group>

        {/* Globe / Network Node */}
        {showGlobe && (
          <mesh ref={globeRef} position={[1.9, 0.42, 0.1]}>
            <sphereGeometry args={[0.9, 24, 24]} />
            <meshStandardMaterial
              color={activeScene === 'wireline-isp' ? '#0F766E' : '#1457D9'}
              wireframe
              emissive={activeScene === 'wireline-isp' ? '#0F766E' : '#B91C1C'}
              emissiveIntensity={0.4}
            />
          </mesh>
        )}
      </group>
    </Float>
  );
}

interface StageProps {
  activeScene: SceneKey;
  scrollProgress: number;
  className?: string;
  zoomed?: boolean;
  onPhoneClick?: () => void;
}

export const SancharPhone3D: React.FC<StageProps> = ({
  activeScene,
  scrollProgress,
  className = '',
  zoomed = false,
  onPhoneClick,
}) => {
  const fallback = (
    <div className="w-full h-full flex items-center justify-center p-4">
      <img
        src="/images/banners/banner-hero.jpg"
        alt="Sanchar Saathi 3D phone visual"
        className="w-full max-w-md rounded-2xl shadow-lg object-cover border border-[#D4DEED]"
      />
    </div>
  );

  return (
    <div className={`w-full h-full relative ${className}`}>
      <SceneErrorBoundary fallback={fallback}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.32, zoomed ? 5.6 : 6.15], fov: 38 }}
          fallback={fallback}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 8, 6]} intensity={1.35} castShadow color="#FFF7ED" />
          <directionalLight position={[-5, 2, -4]} intensity={0.65} color="#DBEAFE" />
          <Suspense fallback={null}>
            <HeroPhoneMesh
              activeScene={activeScene}
              scrollProgress={scrollProgress}
              zoomed={zoomed}
              onPhoneClick={onPhoneClick}
            />
            <ContactShadows position={[0, -2.35, 0]} opacity={0.26} scale={8} blur={2.4} far={4} color="#0B1F4D" />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
};
