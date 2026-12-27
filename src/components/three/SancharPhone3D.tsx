import React, { useMemo, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, ContactShadows, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { SceneKey } from '../../data/sancharData';
import { SceneErrorBoundary } from './SceneErrorBoundary';

interface PhoneProps {
  activeScene: SceneKey;
  scrollProgress: number;
}

const SCENE_COLORS: Record<SceneKey, string> = {
  hero: '#1457D9',
  banners: '#F59E0B',
  leadership: '#0B1F4D',
  'chakshu-fraud': '#B91C1C',
  'chakshu-spam': '#F59E0B',
  'ceir-block': '#1457D9',
  'tafcop-sim': '#1457D9',
  'imei-kym': '#15803D',
  'ricwin-intl': '#B91C1C',
  'wireline-isp': '#15803D',
  'trusted-contacts': '#15803D',
  'ai-helper': '#1457D9',
  impact: '#F59E0B',
  'mobile-app': '#15803D',
  awareness: '#F59E0B',
  'about-faq': '#0B1F4D',
  'gallery-footer': '#1457D9',
};

const TARGET_ROTATION: Record<SceneKey, [number, number, number]> = {
  hero: [-0.08, -0.35, 0.04],
  banners: [0.05, 0.25, -0.05],
  leadership: [0, 0, 0],
  'chakshu-fraud': [0.16, -0.42, 0.08],
  'chakshu-spam': [-0.05, 0.42, -0.06],
  'ceir-block': [0.08, -0.22, 0.1],
  'tafcop-sim': [0.05, 0.58, -0.04],
  'imei-kym': [0.06, Math.PI - 0.25, 0.03], // Flipped to reveal X-ray IMEI back
  'ricwin-intl': [-0.1, -0.5, 0.05],
  'wireline-isp': [0.22, 0.28, -0.08],
  'trusted-contacts': [-0.04, 0.18, 0.02],
  'ai-helper': [0.02, -0.28, 0.05],
  impact: [0.12, 0.35, 0.02],
  'mobile-app': [0, -0.15, 0],
  awareness: [0.05, 0.2, -0.04],
  'about-faq': [0, -0.25, 0],
  'gallery-footer': [0.04, 0.32, 0],
};

function HeroPhoneMesh({ activeScene, scrollProgress }: PhoneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const waveRef = useRef<THREE.Group>(null);
  const simRef = useRef<THREE.Group>(null);
  const globeRef = useRef<THREE.Mesh>(null);
  const dotsRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const screenColor = useMemo(() => new THREE.Color(SCENE_COLORS[activeScene]), [activeScene]);

  const impactPoints = useMemo(() => {
    const pts: Array<[number, number, number, string]> = [];
    const palette = ['#1457D9', '#F59E0B', '#15803D', '#B91C1C'];
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const radius = 1.9 + (i % 3) * 0.28;
      const y = ((i % 7) - 3) * 0.34;
      pts.push([Math.cos(angle) * radius, y, Math.sin(angle) * radius * 0.65, palette[i % 4]]);
    }
    return pts;
  }, []);

  const orbitAngles = useMemo(() => Array.from({ length: 7 }, (_, i) => (i / 7) * Math.PI * 2), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const lerpSpeed = Math.min(1, delta * 3.8);

    if (groupRef.current) {
      const [rx, ry, rz] = TARGET_ROTATION[activeScene];
      const wobbleY = Math.sin(t * 0.65) * 0.06;
      const wobbleX = Math.cos(t * 0.5) * 0.03;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, rx + wobbleX, lerpSpeed);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, ry + wobbleY, lerpSpeed);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, rz, lerpSpeed);

      const targetScale = activeScene === 'chakshu-fraud' || activeScene === 'imei-kym' ? 1.08 : 1.0;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), lerpSpeed);
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.08 - scrollProgress * 0.05;
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.y = t * 0.45;
      orbitRef.current.rotation.z = Math.sin(t * 0.3) * 0.12;
    }

    if (waveRef.current) {
      waveRef.current.children.forEach((child, idx) => {
        const pulse = (Math.sin(t * 3.6 - idx * 0.7) + 1) * 0.5;
        const s = 0.8 + pulse * 0.65;
        child.scale.set(s, s, 1);
      });
    }

    if (simRef.current) {
      simRef.current.children.forEach((sim, idx) => {
        const spread = activeScene === 'tafcop-sim' ? 1 : 0.1;
        sim.position.x = THREE.MathUtils.lerp(sim.position.x, 1.35 + idx * 0.36 * spread, lerpSpeed);
        sim.position.y = THREE.MathUtils.lerp(sim.position.y, (idx - 1) * 0.32 * spread, lerpSpeed);
        sim.rotation.z = THREE.MathUtils.lerp(sim.rotation.z, (idx - 1) * -0.18 * spread, lerpSpeed);
      });
    }

    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.55;
      globeRef.current.rotation.x = 0.25;
    }

    if (dotsRef.current) {
      dotsRef.current.rotation.y = t * 0.25;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.6;
    }
  });

  const showOrbits = activeScene === 'hero' || activeScene === 'banners' || activeScene === 'mobile-app';
  const showWave = activeScene === 'chakshu-fraud';
  const showSpamRing = activeScene === 'chakshu-spam';
  const showShield = activeScene === 'ceir-block' || activeScene === 'trusted-contacts';
  const showSims = activeScene === 'tafcop-sim';
  const showImeiXray = activeScene === 'imei-kym';
  const showGlobe = activeScene === 'ricwin-intl' || activeScene === 'wireline-isp';
  const showImpact = activeScene === 'impact' || activeScene === 'ai-helper';

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={groupRef}>
        {/* Main Phone Chassis */}
        <RoundedBox args={[1.95, 3.85, 0.24]} radius={0.28} smoothness={6} castShadow receiveShadow>
          <meshStandardMaterial color="#0B1F4D" roughness={0.34} metalness={0.28} />
        </RoundedBox>

        {/* Subtle Saffron Side Accent Frame */}
        <RoundedBox args={[2.0, 3.9, 0.08]} radius={0.29} smoothness={4} position={[0, 0, -0.02]}>
          <meshStandardMaterial color="#F59E0B" roughness={0.4} metalness={0.5} opacity={0.85} transparent />
        </RoundedBox>

        {/* Front Glass Screen */}
        <RoundedBox args={[1.72, 3.55, 0.05]} radius={0.2} smoothness={4} position={[0, 0, 0.12]}>
          <meshStandardMaterial
            color={screenColor}
            emissive={screenColor}
            emissiveIntensity={0.28}
            roughness={0.18}
            metalness={0.15}
          />
        </RoundedBox>

        {/* Minimal UI Card Layers on Screen */}
        <RoundedBox args={[1.38, 0.42, 0.03]} radius={0.08} smoothness={2} position={[0, 1.05, 0.16]}>
          <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[1.38, 0.78, 0.03]} radius={0.08} smoothness={2} position={[0, 0.25, 0.16]}>
          <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[1.15, 0.42, 0.03]} radius={0.1} smoothness={2} position={[0, -0.78, 0.16]}>
          <meshStandardMaterial color="#F59E0B" roughness={0.35} />
        </RoundedBox>

        {/* Dynamic Island / Earpiece */}
        <RoundedBox args={[0.58, 0.12, 0.04]} radius={0.06} smoothness={3} position={[0, 1.56, 0.16]}>
          <meshStandardMaterial color="#071533" roughness={0.2} />
        </RoundedBox>

        {/* Back Camera Module */}
        <group position={[-0.45, 1.2, -0.14]}>
          <RoundedBox args={[0.72, 0.72, 0.08]} radius={0.14} smoothness={4}>
            <meshStandardMaterial color="#102A63" roughness={0.25} metalness={0.4} />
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

        {/* Back X-Ray IMEI Plate (Visible in Scene 8) */}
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

        {/* Scene 1: 7 Orbiting Service Spheres */}
        {showOrbits && (
          <group ref={orbitRef}>
            {orbitAngles.map((angle, idx) => {
              const colors = ['#1457D9', '#B91C1C', '#F59E0B', '#15803D', '#1457D9', '#F59E0B', '#15803D'];
              return (
                <mesh
                  key={idx}
                  position={[Math.cos(angle) * 2.15, Math.sin(angle * 2) * 0.45, Math.sin(angle) * 1.45]}
                  castShadow
                >
                  <sphereGeometry args={[0.19, 24, 24]} />
                  <meshStandardMaterial
                    color={colors[idx]}
                    roughness={0.25}
                    metalness={0.2}
                    emissive={colors[idx]}
                    emissiveIntensity={0.25}
                  />
                </mesh>
              );
            })}
          </group>
        )}

        {/* Scene 4: Chakshu Red Waveform + Magnifying Lens */}
        {showWave && (
          <group ref={waveRef} position={[0, 1.55, 0.35]}>
            {[0.4, 0.72, 1.04].map((r, idx) => (
              <mesh key={idx}>
                <torusGeometry args={[r, 0.035, 16, 48]} />
                <meshStandardMaterial color="#B91C1C" emissive="#B91C1C" emissiveIntensity={0.7} />
              </mesh>
            ))}
            <mesh position={[0.95, -0.3, 0.35]} rotation={[0.2, -0.3, 0]}>
              <torusGeometry args={[0.52, 0.07, 20, 48]} />
              <meshStandardMaterial color="#F59E0B" roughness={0.3} metalness={0.5} />
            </mesh>
          </group>
        )}

        {/* Scene 5: Spam 7-Day Ring & Floating Bubbles */}
        {showSpamRing && (
          <group>
            <mesh ref={ringRef} position={[0, 0, 0.3]}>
              <torusGeometry args={[2.1, 0.08, 20, 64, Math.PI * 1.65]} />
              <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.35} roughness={0.3} />
            </mesh>
            {[-1.55, 1.55, -1.45, 1.6].map((x, idx) => (
              <RoundedBox
                key={idx}
                args={[0.68, 0.32, 0.14]}
                radius={0.1}
                position={[x, (idx % 2 === 0 ? 0.6 : -0.45) + idx * 0.15, 0.45]}
              >
                <meshStandardMaterial color={idx % 2 === 0 ? '#FEE2E2' : '#FEF3C7'} roughness={0.4} />
              </RoundedBox>
            ))}
          </group>
        )}

        {/* Scene 6 & 11: Translucent Blue/Green Protective Shield */}
        {showShield && (
          <mesh position={[0, 0, 0.25]}>
            <octahedronGeometry args={[1.65, 1]} />
            <MeshTransmissionMaterial
              color={activeScene === 'trusted-contacts' ? '#15803D' : '#1457D9'}
              opacity={0.32}
              transparent
              roughness={0.15}
              thickness={0.6}
              ior={1.3}
              chromaticAberration={0.04}
            />
          </mesh>
        )}

        {/* Scene 7: Fanned-out SIM Cards (2 Valid Green + 1 Unknown Red) */}
        <group ref={simRef} visible={showSims}>
          {[
            { color: '#15803D', label: 'ok-1' },
            { color: '#1457D9', label: 'ok-2' },
            { color: '#B91C1C', label: 'unknown' },
          ].map((sim, idx) => (
            <RoundedBox
              key={sim.label}
              args={[0.82, 1.12, 0.08]}
              radius={0.1}
              position={[1.35 + idx * 0.28, (idx - 1) * 0.28, 0.35 + idx * 0.12]}
              castShadow
            >
              <meshStandardMaterial color={sim.color} roughness={0.3} emissive={sim.color} emissiveIntensity={0.22} />
            </RoundedBox>
          ))}
        </group>

        {/* Scene 9 & 10: Stylized Globe / Network Node */}
        {showGlobe && (
          <mesh ref={globeRef} position={[1.95, 0.45, 0.1]}>
            <sphereGeometry args={[0.92, 24, 24]} />
            <meshStandardMaterial
              color={activeScene === 'wireline-isp' ? '#15803D' : '#1457D9'}
              wireframe
              emissive={activeScene === 'wireline-isp' ? '#15803D' : '#B91C1C'}
              emissiveIntensity={0.35}
            />
          </mesh>
        )}

        {/* Scene 12 & 13: Impact Dots Constellation */}
        {showImpact && (
          <group ref={dotsRef}>
            {impactPoints.map(([x, y, z, col], i) => (
              <mesh key={i} position={[x, y, z]}>
                <sphereGeometry args={[0.085, 12, 12]} />
                <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.5} />
              </mesh>
            ))}
          </group>
        )}
      </group>
    </Float>
  );
}

interface StageProps {
  activeScene: SceneKey;
  scrollProgress: number;
  className?: string;
}

export const SancharPhone3D: React.FC<StageProps> = ({ activeScene, scrollProgress, className = '' }) => {
  const fallback = (
    <div className="w-full h-full flex items-center justify-center p-6">
      <img
        src="/images/banners/banner-hero.jpg"
        alt="Sanchar Saathi 3D phone visual"
        className="w-full max-w-md rounded-2xl shadow-lg object-cover border border-[#D8E0EE]"
      />
    </div>
  );

  return (
    <div className={`w-full h-full relative ${className}`} aria-hidden="true">
      <SceneErrorBoundary fallback={fallback}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.35, 6.2], fov: 38 }}
          fallback={fallback}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[5, 8, 6]} intensity={1.35} castShadow color="#FFF7ED" />
          <directionalLight position={[-5, 2, -4]} intensity={0.65} color="#DBEAFE" />
          <Suspense fallback={null}>
            <HeroPhoneMesh activeScene={activeScene} scrollProgress={scrollProgress} />
            <ContactShadows position={[0, -2.35, 0]} opacity={0.28} scale={8} blur={2.4} far={4} color="#0B1F4D" />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
};
