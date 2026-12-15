"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float } from "@react-three/drei";
import * as THREE from "three";
import { useCanvasActive, usePerformanceTier } from "@/lib/performance";
import { FpsWatchdog, ThrottledFrameDriver } from "./FpsWatchdog";

interface AiOrbRigProps {
  primaryColor: string;
  secondaryColor: string;
  highQuality: boolean;
}

function AiSculpture({ primaryColor, secondaryColor, highQuality }: AiOrbRigProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = highQuality ? 90 : 36;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996;
      const r = 1.45 + ((i * 19) % 100) * 0.015;
      const y = (((i * 37) % 100) / 100 - 0.5) * 3.2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, [highQuality]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.42;
      meshRef.current.rotation.x = Math.sin(t * 0.55) * 0.32;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.28;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.22;
      ring2Ref.current.rotation.y += delta * 0.18;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.12;
    }
  });

  const core = (
    <>
      <mesh ref={meshRef}>
        <torusKnotGeometry
          args={highQuality ? [0.72, 0.22, 112, 20] : [0.72, 0.22, 56, 12]}
        />
        {highQuality ? (
          <meshPhysicalMaterial
            color={primaryColor}
            emissive={secondaryColor}
            emissiveIntensity={0.48}
            roughness={0.14}
            metalness={0.55}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        ) : (
          <meshStandardMaterial
            color={primaryColor}
            emissive={secondaryColor}
            emissiveIntensity={0.52}
            roughness={0.24}
            metalness={0.5}
          />
        )}
      </mesh>

      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.42, 0.012, 10, highQuality ? 80 : 48]} />
        <meshBasicMaterial color={primaryColor} transparent opacity={0.65} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 2.6, -0.4, 0]}>
        <torusGeometry args={[1.68, 0.008, 10, highQuality ? 80 : 48]} />
        <meshBasicMaterial color={secondaryColor} transparent opacity={0.45} />
      </mesh>
    </>
  );

  return (
    <group>
      {highQuality ? (
        <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.35}>
          {core}
        </Float>
      ) : (
        core
      )}

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color={secondaryColor}
          transparent
          opacity={0.75}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/**
 * Lightweight zero-WebGL SVG/CSS generative core fallback for weak PCs.
 */
function LightweightAiVisual({
  primaryColor,
  secondaryColor,
}: {
  primaryColor: string;
  secondaryColor: string;
}) {
  return (
    <div
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 45%, ${primaryColor}38 0%, ${secondaryColor}18 40%, #080D1A 78%)`,
      }}
    >
      <svg viewBox="0 0 320 320" className="w-64 h-64 opacity-90" aria-hidden="true">
        <defs>
          <linearGradient id="aiOrbGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
        </defs>
        <ellipse
          cx="160"
          cy="160"
          rx="124"
          ry="46"
          fill="none"
          stroke={primaryColor}
          strokeOpacity="0.6"
          strokeWidth="1.4"
          transform="rotate(-24 160 160)"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="132"
          ry="52"
          fill="none"
          stroke={secondaryColor}
          strokeOpacity="0.45"
          strokeWidth="1.2"
          transform="rotate(32 160 160)"
        />
        <circle cx="160" cy="160" r="54" fill="url(#aiOrbGrad)" fillOpacity="0.24" stroke="url(#aiOrbGrad)" strokeWidth="2" />
        <circle cx="160" cy="160" r="28" fill="url(#aiOrbGrad)" fillOpacity="0.72" />
      </svg>
    </div>
  );
}

export default function AiShaderCanvas({
  primaryColor = "#7B95FF",
  secondaryColor = "#38BDF8",
}: {
  primaryColor?: string;
  secondaryColor?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { tier } = usePerformanceTier();
  const isActive = useCanvasActive(wrapRef, "120px");

  if (tier === "low") {
    return (
      <div ref={wrapRef} className="w-full h-full">
        <LightweightAiVisual
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />
      </div>
    );
  }

  const isHigh = tier === "high";

  return (
    <div ref={wrapRef} className="w-full h-full">
      <Canvas
        frameloop={!isActive ? "never" : isHigh ? "always" : "demand"}
        dpr={isHigh ? [1, 1.5] : 1}
        camera={{ position: [0, 0, 4.4], fov: 42 }}
        gl={{
          antialias: isHigh,
          alpha: true,
          powerPreference: isHigh ? "high-performance" : "low-power",
        }}
      >
        <FpsWatchdog tier={tier} active={isActive} />
        {!isHigh && <ThrottledFrameDriver active={isActive} fps={30} />}
        <ambientLight intensity={isHigh ? 0.45 : 0.72} color={primaryColor} />
        <directionalLight position={[4, 4, 4]} intensity={1.35} color="#FFFFFF" />
        <pointLight position={[-3, -2, 3]} intensity={2.2} color={secondaryColor} />
        {isHigh && (
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.5}
              color={primaryColor}
              scale={[6, 6, 1]}
              position={[0, 4, 3]}
            />
            <Lightformer
              form="circle"
              intensity={2.2}
              color={secondaryColor}
              scale={4}
              position={[-4, -2, 2]}
            />
          </Environment>
        )}
        <AiSculpture
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          highQuality={isHigh}
        />
      </Canvas>
    </div>
  );
}
