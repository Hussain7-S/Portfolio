"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

function Orb() {
  const group = useRef<THREE.Group>(null);
  const cursor = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      cursor.current = { x: (event.clientX / window.innerWidth - 0.5) * 2, y: (event.clientY / window.innerHeight - 0.5) * -2 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, cursor.current.y * 0.32, 0.045);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, cursor.current.x * 0.2, 0.045);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, cursor.current.x * 0.22, 0.035);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, cursor.current.y * 0.18, 0.035);
  });

  return <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.45}>
    <group ref={group}>
      <mesh><icosahedronGeometry args={[1.1, 2]} /><meshStandardMaterial color="#e8734a" emissive="#5c2413" emissiveIntensity={0.8} roughness={0.35} metalness={0.55} wireframe /></mesh>
      <mesh rotation={[Math.PI / 3, 0, Math.PI / 5]}><torusGeometry args={[1.42, 0.012, 8, 72]} /><meshBasicMaterial color="#e8734a" transparent opacity={0.5} /></mesh>
      <mesh rotation={[-Math.PI / 5, Math.PI / 3, 0]}><torusGeometry args={[1.62, 0.008, 8, 72]} /><meshBasicMaterial color="#f5f5f5" transparent opacity={0.22} /></mesh>
    </group>
  </Float>;
}

export default function ThreeScene() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.4} />
    <pointLight position={[3, 2, 4]} intensity={12} color="#e8734a" />
    <pointLight position={[-3, -2, 3]} intensity={4} color="#f5f5f5" />
    <Orb />
  </Canvas>;
}
