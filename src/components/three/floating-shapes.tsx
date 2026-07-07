"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Icosahedron, TorusKnot, Sphere } from "@react-three/drei";

export function FloatingShapes() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 5]} intensity={1.2} />
      <directionalLight position={[-4, -2, -3]} intensity={0.4} color="#38bdf8" />

      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <TorusKnot args={[0.34, 0.1, 128, 16]} position={[2.3, 1.7, -1.5]}>
          <meshStandardMaterial color="#f9640c" roughness={0.25} metalness={0.15} />
        </TorusKnot>
      </Float>

      <Float speed={1.1} rotationIntensity={0.5} floatIntensity={1}>
        <Icosahedron args={[0.26, 0]} position={[3.1, -1.6, -1]}>
          <meshStandardMaterial color="#181b5e" roughness={0.35} metalness={0.2} />
        </Icosahedron>
      </Float>

      <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.9}>
        <Sphere args={[0.16, 32, 32]} position={[1.7, -2.1, -0.5]}>
          <meshStandardMaterial color="#38bdf8" roughness={0.2} metalness={0.3} />
        </Sphere>
      </Float>
    </Canvas>
  );
}
