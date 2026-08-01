import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface WatchModelProps {
  explode: number; // 0..1 scroll-driven
  colorway?: { body: string; face: string; accent: string; strap: string };
}

const DEFAULT_COLORWAY = {
  body: '#c8c9cc',
  face: '#0a0a0a',
  accent: '#e63946',
  strap: '#1a1a1a',
};

export function WatchModel({ explode = 0, colorway = DEFAULT_COLORWAY }: WatchModelProps) {
  const group = useRef<THREE.Group>(null);
  const bodyMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: colorway.body,
    metalness: 0.95,
    roughness: 0.15,
  }), [colorway.body]);
  const faceMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: colorway.face,
    metalness: 0.3,
    roughness: 0.1,
  }), [colorway.face]);
  const accentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: colorway.accent,
    metalness: 0.6,
    roughness: 0.25,
    emissive: new THREE.Color(colorway.accent),
    emissiveIntensity: 0.3,
  }), [colorway.accent]);
  const strapMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: colorway.strap,
    metalness: 0.2,
    roughness: 0.7,
  }), [colorway.strap]);
  const chipMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1a1a2e',
    metalness: 0.8,
    roughness: 0.3,
  }), []);
  const batteryMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2a4a3a',
    metalness: 0.5,
    roughness: 0.4,
  }), []);
  const sensorMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#0d1117',
    metalness: 0.4,
    roughness: 0.5,
  }), []);
  const glassMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#0a0a0a',
    metalness: 0.1,
    roughness: 0.05,
    transparent: true,
    opacity: 0.85,
  }), []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.15 + explode * 0.3;
    group.current.position.y = Math.sin(t * 0.8) * 0.08;
  });

  const e = explode;
  // Explosion offsets — each part moves outward along a different axis
  const displayZ = e * 1.2;
  const backZ = -e * 1.2;
  const chipY = -e * 0.8;
  const batteryY = -e * 1.5;
  const sensorY = -e * 2.2;
  const strapTopY = e * 0.6;
  const strapBotY = -e * 0.6;

  return (
    <group ref={group} dispose={null}>
      {/* Main watch body — polished silver case */}
      <mesh material={bodyMat} castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 0.35, 64]} />
      </mesh>
      {/* Bezel ring */}
      <mesh material={bodyMat} position={[0, 0.18, 0]}>
        <torusGeometry args={[0.95, 0.04, 32, 64]} />
      </mesh>

      {/* Display panel — floats up on explode */}
      <group position={[0, 0, displayZ]}>
        <mesh material={glassMat} position={[0, 0.19, 0]}>
          <cylinderGeometry args={[0.88, 0.88, 0.02, 64]} />
        </mesh>
        <mesh material={faceMat} position={[0, 0.175, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.015, 64]} />
        </mesh>
        {/* Heart icon indicator */}
        <mesh material={accentMat} position={[0, 0.185, 0]} scale={0.08}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
      </group>

      {/* Red crown button — side */}
      <group position={[1.02, 0, 0]}>
        <mesh material={accentMat} castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.15, 32]} />
        </mesh>
        <mesh material={bodyMat} position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.06, 32]} />
        </mesh>
      </group>

      {/* Ceramic back — floats down on explode */}
      <group position={[0, 0, backZ]}>
        <mesh material={sensorMat} position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.92, 0.92, 0.06, 64]} />
        </mesh>
        {/* Sensor circles */}
        <mesh material={accentMat} position={[0, -0.21, 0.25]} scale={0.06}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
        <mesh material={accentMat} position={[0, -0.21, -0.25]} scale={0.06}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
        <mesh material={accentMat} position={[0.22, -0.21, 0]} scale={0.06}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
        <mesh material={accentMat} position={[-0.22, -0.21, 0]} scale={0.06}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
      </group>

      {/* Processor chip — floats further down */}
      <group position={[0, chipY, 0]}>
        <mesh material={chipMat} castShadow>
          <boxGeometry args={[0.4, 0.4, 0.06]} />
        </mesh>
        {/* Chip pins */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} material={bodyMat} position={[
            -0.2 + (i % 4) * 0.13,
            0,
            0.04,
          ]}>
            <boxGeometry args={[0.02, 0.02, 0.02]} />
          </mesh>
        ))}
      </group>

      {/* Battery module */}
      <group position={[0, batteryY, 0]}>
        <mesh material={batteryMat} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.08, 32]} />
        </mesh>
      </group>

      {/* Sensor array — floats furthest down */}
      <group position={[0, sensorY, 0]}>
        <mesh material={sensorMat} castShadow>
          <torusGeometry args={[0.3, 0.08, 16, 32]} />
        </mesh>
        <mesh material={accentMat} position={[0, 0, 0]} scale={0.1}>
          <sphereGeometry args={[1, 16, 16]} />
        </mesh>
      </group>

      {/* Strap top */}
      <group position={[0, strapTopY, 0]}>
        <mesh material={strapMat} position={[0, 0.8, 0]} castShadow>
          <boxGeometry args={[0.7, 1.2, 0.12]} />
        </mesh>
        {/* Strap lock */}
        <mesh material={bodyMat} position={[0, 0.3, 0]}>
          <boxGeometry args={[0.75, 0.08, 0.14]} />
        </mesh>
      </group>

      {/* Strap bottom */}
      <group position={[0, strapBotY, 0]}>
        <mesh material={strapMat} position={[0, -0.8, 0]} castShadow>
          <boxGeometry args={[0.7, 1.2, 0.12]} />
        </mesh>
        <mesh material={bodyMat} position={[0, -0.3, 0]}>
          <boxGeometry args={[0.75, 0.08, 0.14]} />
        </mesh>
      </group>
    </group>
  );
}
