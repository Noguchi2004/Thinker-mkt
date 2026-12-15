"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float } from "@react-three/drei";
import * as THREE from "three";
import { useCanvasActive, usePerformanceTier } from "@/lib/performance";
import { FpsWatchdog, ThrottledFrameDriver } from "./FpsWatchdog";

interface BlueprintBoxProps {
  position: [number, number, number];
  args: [number, number, number];
  color?: string;
  opacity?: number;
}

function BlueprintOutline({
  position,
  args,
  color = "#8FA6FF",
  opacity = 0.55,
}: BlueprintBoxProps) {
  const edges = useMemo(() => {
    const geom = new THREE.BoxGeometry(...args);
    const edgeGeom = new THREE.EdgesGeometry(geom);
    geom.dispose();
    return edgeGeom;
  }, [args]);

  useEffect(() => {
    return () => {
      edges.dispose();
    };
  }, [edges]);

  return (
    <lineSegments position={position} geometry={edges}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

function ArchitecturalParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cBlue = new THREE.Color("#8FA6FF");
    const cCyan = new THREE.Color("#5CC8FF");
    const cAmber = new THREE.Color("#FFB347");

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(i * 78.233 + 1.3) * 23421.631;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin(i * 39.425 + 4.7) * 19283.412;
      const r3 = s3 - Math.floor(s3);

      const radius = 2.8 + r1 * 4.2;
      const angle = r2 * Math.PI * 2;
      const height = (r3 - 0.45) * 4.2;

      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * radius;

      const pick = i % 7 === 0 ? cAmber : i % 3 === 0 ? cCyan : cBlue;
      col[i * 3] = pick.r;
      col[i * 3 + 1] = pick.g;
      col[i * 3 + 2] = pick.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function BlueprintGridFloor() {
  const gridGeom = useMemo(() => {
    const pts: number[] = [];
    const size = 4.6;
    const step = 0.575;
    for (let v = -size; v <= size + 0.001; v += step) {
      pts.push(-size, 0, v, size, 0, v);
      pts.push(v, 0, -size, v, 0, size);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  useEffect(() => {
    return () => {
      gridGeom.dispose();
    };
  }, [gridGeom]);

  return (
    <lineSegments position={[0, -0.92, 0]} geometry={gridGeom}>
      <lineBasicMaterial color="#8FA6FF" transparent opacity={0.14} />
    </lineSegments>
  );
}

function LuxuryHouseMaquette({
  mouseRef,
  scrollRef,
  highQuality,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  highQuality: boolean;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const pulseLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const t = state.clock.elapsedTime;
    const scrollProgress = scrollRef.current;

    const targetRotY =
      -0.56 + mouseRef.current.x * 0.24 + scrollProgress * 0.65 + Math.sin(t * 0.25) * 0.05;
    const targetRotX = 0.24 + mouseRef.current.y * 0.14 + scrollProgress * 0.15;
    const targetPosY = -0.15 + scrollProgress * 0.45;

    const lerpFactor = Math.min(1, delta * 3.8);
    rigRef.current.rotation.y += (targetRotY - rigRef.current.rotation.y) * lerpFactor;
    rigRef.current.rotation.x += (targetRotX - rigRef.current.rotation.x) * lerpFactor;
    rigRef.current.position.y += (targetPosY - rigRef.current.position.y) * lerpFactor;

    if (pulseLightRef.current) {
      pulseLightRef.current.intensity = 2.6 + Math.sin(t * 1.4) * 0.22;
    }
  });

  const louverPositions = useMemo(() => [-0.72, -0.52, -0.32, -0.12, 0.08], []);

  const villaBody = (
    <>
      {/* Ground Architectural Plinth */}
      <mesh position={[0, -0.68, 0]}>
        <boxGeometry args={[4.6, 0.24, 3.2]} />
        <meshStandardMaterial color="#0D1528" roughness={0.85} metalness={0.18} />
      </mesh>
      <BlueprintOutline position={[0, -0.68, 0]} args={[4.62, 0.25, 3.22]} opacity={0.35} />

      {/* Secondary Terrace Deck */}
      <mesh position={[0.25, -0.52, 0.28]}>
        <boxGeometry args={[3.8, 0.1, 2.4]} />
        <meshStandardMaterial color="#152038" roughness={0.78} metalness={0.15} />
      </mesh>

      {/* Reflective Infinity Pool */}
      <mesh position={[0.68, -0.5, 0.92]}>
        <boxGeometry args={[2.15, 0.09, 0.82]} />
        {highQuality ? (
          <meshPhysicalMaterial
            color="#153A66"
            roughness={0.08}
            metalness={0.35}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive="#1E6091"
            emissiveIntensity={0.45}
          />
        ) : (
          <meshStandardMaterial
            color="#153A66"
            roughness={0.18}
            metalness={0.4}
            emissive="#1E6091"
            emissiveIntensity={0.5}
          />
        )}
      </mesh>
      <BlueprintOutline
        position={[0.68, -0.45, 0.92]}
        args={[2.17, 0.02, 0.84]}
        color="#38BDF8"
        opacity={0.7}
      />

      {/* Ground Floor Structural Core */}
      <mesh position={[-0.78, -0.02, -0.25]}>
        <boxGeometry args={[2.15, 0.92, 1.65]} />
        <meshStandardMaterial color="#121C32" roughness={0.82} metalness={0.16} />
      </mesh>
      <BlueprintOutline position={[-0.78, -0.02, -0.25]} args={[2.17, 0.94, 1.67]} opacity={0.5} />

      {/* Warm Amber Illuminated Living Room */}
      <mesh position={[-0.55, -0.06, 0.52]}>
        <boxGeometry args={[1.52, 0.72, 0.06]} />
        <meshStandardMaterial
          color="#FFB347"
          emissive="#FF9F2E"
          emissiveIntensity={2.05}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[-0.55, -0.06, 0.59]}>
        <boxGeometry args={[1.66, 0.8, 0.04]} />
        {highQuality ? (
          <meshPhysicalMaterial
            color="#0C1730"
            roughness={0.06}
            metalness={0.25}
            transparent
            opacity={0.52}
            clearcoat={1}
          />
        ) : (
          <meshStandardMaterial
            color="#0C1730"
            roughness={0.15}
            metalness={0.25}
            transparent
            opacity={0.48}
          />
        )}
      </mesh>

      {/* Varanda Gourmet Wing */}
      <mesh position={[0.92, -0.02, -0.48]}>
        <boxGeometry args={[1.4, 0.92, 1.15]} />
        <meshStandardMaterial color="#10182B" roughness={0.85} metalness={0.15} />
      </mesh>
      <mesh position={[0.92, -0.1, 0.08]}>
        <boxGeometry args={[1.15, 0.65, 0.06]} />
        <meshStandardMaterial color="#FFC36B" emissive="#FFB347" emissiveIntensity={1.65} />
      </mesh>
      <mesh position={[0.92, -0.06, 0.13]}>
        <boxGeometry args={[1.26, 0.76, 0.04]} />
        <meshStandardMaterial
          color="#101F3E"
          roughness={0.15}
          metalness={0.2}
          transparent
          opacity={0.46}
        />
      </mesh>

      {/* Cantilever Mid Slab */}
      <mesh position={[0.14, 0.48, -0.08]}>
        <boxGeometry args={[4.15, 0.13, 2.2]} />
        <meshStandardMaterial color="#1B2846" roughness={0.65} metalness={0.25} />
      </mesh>
      <BlueprintOutline position={[0.14, 0.48, -0.08]} args={[4.18, 0.15, 2.23]} opacity={0.65} />

      {/* Upper Cantilevered Master Suite */}
      <mesh position={[0.38, 1.02, -0.12]}>
        <boxGeometry args={[3.25, 0.96, 1.72]} />
        <meshStandardMaterial color="#15223D" roughness={0.72} metalness={0.22} />
      </mesh>
      <BlueprintOutline position={[0.38, 1.02, -0.12]} args={[3.28, 0.99, 1.75]} opacity={0.75} />

      {/* Upper Panoramic Golden Window */}
      <mesh position={[0.74, 1.02, 0.71]}>
        <boxGeometry args={[2.08, 0.64, 0.05]} />
        <meshStandardMaterial color="#FFB347" emissive="#FFA733" emissiveIntensity={2.3} />
      </mesh>
      <mesh position={[0.74, 1.02, 0.76]}>
        <boxGeometry args={[2.18, 0.72, 0.04]} />
        {highQuality ? (
          <meshPhysicalMaterial
            color="#0B162D"
            roughness={0.05}
            metalness={0.3}
            transparent
            opacity={0.46}
            clearcoat={1}
          />
        ) : (
          <meshStandardMaterial
            color="#0B162D"
            roughness={0.14}
            metalness={0.3}
            transparent
            opacity={0.44}
          />
        )}
      </mesh>

      {/* Side Illuminated Window */}
      <mesh position={[1.99, 1.02, 0.12]}>
        <boxGeometry args={[0.05, 0.62, 1.05]} />
        <meshStandardMaterial color="#FFB347" emissive="#FF9E2C" emissiveIntensity={1.75} />
      </mesh>

      {/* Brise-Soleil Louvers */}
      {louverPositions.map((lx, idx) => (
        <mesh key={idx} position={[lx, 1.02, 0.76]}>
          <boxGeometry args={[0.045, 0.78, 0.08]} />
          <meshStandardMaterial color="#25365C" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}

      {/* Roof Crown */}
      <mesh position={[0.38, 1.56, -0.06]}>
        <boxGeometry args={[3.52, 0.11, 1.98]} />
        <meshStandardMaterial color="#1F2E50" roughness={0.55} metalness={0.3} />
      </mesh>
      <BlueprintOutline
        position={[0.38, 1.56, -0.06]}
        args={[3.55, 0.13, 2.01]}
        color="#5CC8FF"
        opacity={0.8}
      />

      {/* Structural Column */}
      <mesh position={[1.78, -0.04, 0.56]}>
        <boxGeometry args={[0.1, 0.92, 0.1]} />
        <meshStandardMaterial color="#24355A" roughness={0.45} metalness={0.45} />
      </mesh>

      <pointLight
        ref={pulseLightRef}
        position={[0.2, 0.45, 1.45]}
        color="#FFB347"
        intensity={2.6}
        distance={6.5}
        decay={2}
      />
      <pointLight position={[-2.2, 1.8, -1.6]} color="#7B95FF" intensity={2.2} distance={8} decay={2} />

      <BlueprintGridFloor />
    </>
  );

  return (
    <group ref={rigRef} position={[1.15, -0.15, 0]} scale={0.95}>
      {highQuality ? (
        <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.18}>
          {villaBody}
        </Float>
      ) : (
        villaBody
      )}
      <ArchitecturalParticles count={highQuality ? 130 : 48} />
    </group>
  );
}

/**
 * Zero-WebGL lightweight fallback for weak PCs / software WebGL / reduced motion.
 * Preserves the exact Thinker dusk luxury blueprint aesthetic at 0% GPU cost.
 */
function LightweightArchitecturalFallback() {
  return (
    <div className="w-full h-full flex items-center justify-end pr-4 sm:pr-12 lg:pr-20 pointer-events-none select-none">
      <svg
        viewBox="0 0 640 460"
        className="w-full max-w-[580px] h-auto opacity-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="amberFallback" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD28A" />
            <stop offset="100%" stopColor="#FF9F2E" />
          </linearGradient>
          <linearGradient id="poolFallback" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1D4D80" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Isometric Blueprint Grid Lines */}
        <g stroke="#8FA6FF" strokeOpacity="0.16" strokeWidth="1">
          <line x1="60" y1="352" x2="590" y2="352" />
          <line x1="90" y1="382" x2="560" y2="382" />
          <line x1="120" y1="412" x2="530" y2="412" />
          <line x1="170" y1="310" x2="100" y2="425" />
          <line x1="320" y1="310" x2="320" y2="425" />
          <line x1="470" y1="310" x2="540" y2="425" />
        </g>

        {/* Ground Plinth */}
        <polygon points="95,326 545,326 575,352 65,352" fill="#0D1528" stroke="#8FA6FF" strokeOpacity="0.45" />

        {/* Infinity Pool */}
        <polygon points="270,334 520,334 542,350 255,350" fill="url(#poolFallback)" stroke="#38BDF8" strokeOpacity="0.7" />

        {/* Ground Floor Structure */}
        <rect x="112" y="218" width="235" height="108" fill="#121C32" stroke="#8FA6FF" strokeOpacity="0.55" />
        <rect x="132" y="238" width="194" height="72" rx="2" fill="url(#amberFallback)" fillOpacity="0.88" />
        <rect x="355" y="224" width="150" height="102" fill="#10182B" stroke="#8FA6FF" strokeOpacity="0.45" />
        <rect x="372" y="242" width="114" height="66" rx="2" fill="url(#amberFallback)" fillOpacity="0.72" />

        {/* Mid Cantilever Slab */}
        <rect x="98" y="202" width="446" height="18" fill="#1B2846" stroke="#8FA6FF" strokeOpacity="0.75" />

        {/* Upper Master Volume */}
        <rect x="166" y="108" width="350" height="94" fill="#15223D" stroke="#8FA6FF" strokeOpacity="0.82" />
        <rect x="248" y="128" width="242" height="54" rx="2" fill="url(#amberFallback)" fillOpacity="0.92" />

        {/* Vertical Louvers */}
        <g fill="#25365C">
          <rect x="184" y="124" width="6" height="62" />
          <rect x="198" y="124" width="6" height="62" />
          <rect x="212" y="124" width="6" height="62" />
          <rect x="226" y="124" width="6" height="62" />
        </g>

        {/* Floating Roof Parapet */}
        <rect x="150" y="94" width="382" height="14" fill="#1F2E50" stroke="#5CC8FF" strokeOpacity="0.85" />

        {/* Blueprint Dimension Callouts */}
        <g stroke="#5CC8FF" strokeOpacity="0.45" strokeDasharray="4 4">
          <line x1="150" y1="68" x2="532" y2="68" />
          <line x1="150" y1="62" x2="150" y2="94" />
          <line x1="532" y1="62" x2="532" y2="94" />
        </g>
        <text x="341" y="60" textAnchor="middle" fill="#8FA6FF" fontSize="10" fontFamily="monospace" letterSpacing="3">
          BLUEPRINT // ALTO PADRÃO
        </text>
      </svg>
    </div>
  );
}

export default function ArchitecturalHeroScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const { tier } = usePerformanceTier();
  const isActive = useCanvasActive(wrapRef, "160px");

  useEffect(() => {
    if (tier === "low") return;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const h = window.innerHeight || 1;
      scrollRef.current = Math.min(1.5, window.scrollY / h);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [tier]);

  if (tier === "low") {
    return (
      <div ref={wrapRef} className="w-full h-full">
        <LightweightArchitecturalFallback />
      </div>
    );
  }

  const isHigh = tier === "high";

  return (
    <div ref={wrapRef} className="w-full h-full">
      <Canvas
        frameloop={!isActive ? "never" : isHigh ? "always" : "demand"}
        dpr={isHigh ? [1, 1.5] : 1}
        camera={{ position: [0.4, 1.15, 6.1], fov: 36 }}
        gl={{
          antialias: isHigh,
          alpha: true,
          powerPreference: isHigh ? "high-performance" : "low-power",
        }}
      >
        <FpsWatchdog tier={tier} active={isActive} />
        {!isHigh && <ThrottledFrameDriver active={isActive} fps={30} />}
        <ambientLight intensity={isHigh ? 0.42 : 0.65} color="#8FA6FF" />
        <directionalLight position={[5, 7, 5]} intensity={isHigh ? 1.15 : 1.35} color="#DCE6FF" />
        <directionalLight position={[-5, 2, -4]} intensity={0.85} color="#7B95FF" />

        {/* 100% Procedural Environment Lighting on high-tier GPUs only */}
        {isHigh && (
          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#8FA6FF"
              scale={[10, 4, 1]}
              position={[0, 6, -4]}
              rotation={[Math.PI / 2.5, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#38BDF8"
              scale={[6, 6, 1]}
              position={[-7, 2, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="circle"
              intensity={2.1}
              color="#FFB347"
              scale={3.5}
              position={[6, 1.5, 5]}
              rotation={[0, -Math.PI / 3, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.2}
              color="#7C5CFF"
              scale={8}
              position={[0, -5, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </Environment>
        )}

        <LuxuryHouseMaquette
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          highQuality={isHigh}
        />
      </Canvas>
    </div>
  );
}
