"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const COLORS = {
  blue: "#2b4cff",
  lime: "#c8ff2e",
  pink: "#ff4fa3",
  orange: "#ff7a1a",
  violet: "#7c5cff",
  ink: "#0a0a0a",
};

/** Glossy liquid blob in the middle of the scene. */
function Blob() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.25;
  });
  return (
    <mesh ref={ref} scale={1.55}>
      <icosahedronGeometry args={[1, 64]} />
      <MeshDistortMaterial
        color={COLORS.blue}
        roughness={0.05}
        metalness={0.35}
        distort={0.42}
        speed={2.2}
        envMapIntensity={1.4}
      />
    </mesh>
  );
}

/** Wireframe torus knot orbiting the blob. */
function Knot({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.35;
    ref.current.rotation.z += delta * 0.2;
  });
  return (
    <mesh ref={ref} scale={2.45}>
      <torusKnotGeometry args={[1, 0.018, 260, 12, 2, 3]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

function Ring() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.15;
    ref.current.rotation.y = t * 0.15;
  });
  return (
    <mesh ref={ref} scale={2.9}>
      <torusGeometry args={[1, 0.035, 32, 200]} />
      <meshStandardMaterial color={COLORS.lime} emissive={COLORS.lime} emissiveIntensity={0.35} roughness={0.3} />
    </mesh>
  );
}

type Floater = {
  pos: [number, number, number];
  color: string;
  shape: "box" | "sphere" | "cone" | "torus" | "octa";
  scale: number;
  speed: number;
};

function Glossy({ color }: { color: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.18} metalness={0.1} clearcoat={1} clearcoatRoughness={0.1} />;
}

function Floaters() {
  const items = useMemo<Floater[]>(
    () => [
      { pos: [-3.3, 1.6, -0.6], color: COLORS.pink, shape: "box", scale: 0.55, speed: 1.6 },
      { pos: [3.4, 1.9, -1], color: COLORS.orange, shape: "sphere", scale: 0.42, speed: 2 },
      { pos: [-2.9, -1.8, 0.4], color: COLORS.lime, shape: "octa", scale: 0.5, speed: 1.4 },
      { pos: [3.1, -1.6, 0.6], color: COLORS.violet, shape: "torus", scale: 0.45, speed: 1.8 },
      { pos: [0.4, 2.7, -1.6], color: COLORS.ink, shape: "cone", scale: 0.38, speed: 2.4 },
      { pos: [-0.8, -2.6, 1.2], color: COLORS.blue, shape: "box", scale: 0.3, speed: 2.2 },
      { pos: [1.9, 0.2, 2], color: COLORS.pink, shape: "sphere", scale: 0.22, speed: 3 },
    ],
    [],
  );

  return (
    <>
      {items.map((it, i) => (
        <Float key={i} position={it.pos} speed={it.speed} rotationIntensity={2.2} floatIntensity={1.6}>
          {it.shape === "box" ? (
            <RoundedBox args={[1.4, 1.4, 1.4]} radius={0.22} smoothness={4} scale={it.scale} castShadow>
              <Glossy color={it.color} />
            </RoundedBox>
          ) : (
            <mesh scale={it.scale} castShadow>
              {it.shape === "sphere" && <sphereGeometry args={[1, 48, 48]} />}
              {it.shape === "cone" && <coneGeometry args={[1, 1.8, 48]} />}
              {it.shape === "torus" && <torusGeometry args={[1, 0.38, 32, 64]} />}
              {it.shape === "octa" && <octahedronGeometry args={[1.1, 0]} />}
              <Glossy color={it.color} />
            </mesh>
          )}
        </Float>
      ))}
    </>
  );
}

/** Tilts the whole rig toward the pointer for a parallax feel. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.45, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.3, 3, delta);
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene({ compact = false }: { compact?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, compact ? 11.5 : 10.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      shadows
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 6, 4]} intensity={2.2} castShadow />
      <pointLight position={[-5, -3, 3]} intensity={40} color={COLORS.pink} />
      <pointLight position={[5, -2, -2]} intensity={30} color={COLORS.lime} />
      <Rig>
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
          <Blob />
        </Float>
        <Knot color={compact ? "#ffffff" : COLORS.ink} />
        <Ring />
        <Floaters />
        <Sparkles count={80} scale={[9, 6, 4]} size={3} speed={0.4} color={COLORS.violet} />
      </Rig>
      {!compact && <ContactShadows position={[0, -3.3, 0]} opacity={0.35} scale={14} blur={2.6} far={5} />}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -6]} scale={[10, 3, 1]} />
        <Lightformer form="circle" intensity={2} color={COLORS.pink} position={[-5, 1, -2]} scale={3} />
        <Lightformer form="circle" intensity={2} color={COLORS.lime} position={[5, -1, -2]} scale={3} />
        <Lightformer form="ring" intensity={2} color={COLORS.violet} position={[0, -4, 2]} scale={4} />
      </Environment>
    </Canvas>
  );
}
