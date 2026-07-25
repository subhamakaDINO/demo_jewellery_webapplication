"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import {
  Environment,
  Float,
  ContactShadows,
  useGLTF,
  MeshRefractionMaterial,
} from "@react-three/drei";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import * as THREE from "three";

useGLTF.preload("/models/dflat.glb");

type DiamondNodes = {
  nodes: {
    Diamond_1_0: THREE.Mesh;
  };
};

function useDiamondEnv() {
  const envMap = useLoader(RGBELoader, "/hdr/workshop.hdr");
  return useMemo(() => {
    envMap.mapping = THREE.EquirectangularReflectionMapping;
    return envMap;
  }, [envMap]);
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

function RealDiamond({
  mouse,
}: {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  const { nodes } = useGLTF("/models/dflat.glb") as unknown as DiamondNodes;
  const envMap = useDiamondEnv();
  const isDesktop = useIsDesktop();

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.18 + mouse.current.x * 0.25;
    group.current.rotation.x =
      0.28 + Math.sin(t * 0.15) * 0.06 + mouse.current.y * 0.12;
  });

  return (
    <Float speed={0.9} rotationIntensity={0.06} floatIntensity={0.25}>
      <group
        ref={group}
        position={isDesktop ? [0.2, 0.1, 0] : [0.1, 0.05, 0]}
        scale={isDesktop ? 0.92 : 1.2}
      >
        <mesh castShadow geometry={nodes.Diamond_1_0.geometry}>
          <MeshRefractionMaterial
            envMap={envMap}
            bounces={3}
            aberrationStrength={0.012}
            ior={2.6}
            fresnel={0.85}
            toneMapped={false}
            color="#f8fbff"
            fastChroma
          />
        </mesh>
      </group>
    </Float>
  );
}

function SoftRing() {
  const ref = useRef<THREE.Group>(null);
  const { nodes } = useGLTF("/models/dflat.glb") as unknown as DiamondNodes;
  const envMap = useDiamondEnv();
  const isDesktop = useIsDesktop();

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.2;
  });

  return (
    <group
      ref={ref}
      position={isDesktop ? [1.65, -0.45, -0.7] : [2.1, -0.55, -0.8]}
      scale={isDesktop ? 0.28 : 0.38}
      rotation={[0.1, 0, 0.15]}
    >
      <mesh rotation={[Math.PI / 2.05, 0, 0]} castShadow>
        <torusGeometry args={[1.15, 0.1, 32, 96]} />
        <meshStandardMaterial
          color="#c9a227"
          metalness={1}
          roughness={0.22}
          envMapIntensity={1.1}
        />
      </mesh>
      <group position={[0, 0.7, 0]} scale={0.3}>
        <mesh geometry={nodes.Diamond_1_0.geometry}>
          <MeshRefractionMaterial
            envMap={envMap}
            bounces={2}
            aberrationStrength={0.01}
            ior={2.6}
            fresnel={0.8}
            toneMapped={false}
            color="#ffffff"
          />
        </mesh>
      </group>
    </group>
  );
}

function Scene({
  mouse,
}: {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 3]} intensity={0.85} color="#fff5e6" />
      <spotLight
        position={[-3, 5, 4]}
        intensity={1.2}
        color="#ffe8b8"
        angle={0.4}
        penumbra={1}
      />
      <pointLight position={[2, 1, 2]} intensity={0.4} color="#ffffff" />

      <RealDiamond mouse={mouse} />
      <SoftRing />

      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.28}
        scale={12}
        blur={3.5}
        far={5}
        color="#000000"
      />

      <Environment files="/hdr/workshop.hdr" environmentIntensity={0.55} />
    </>
  );
}

export function JewelleryScene({ className }: { className?: string }) {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div
      className={className}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouse.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
        };
      }}
    >
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-16 w-16 animate-pulse rounded-full border border-gold/20" />
          </div>
        }
      >
        <Canvas
          camera={{ position: [0.15, 0.2, 5.2], fov: 32 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 0.95;
          }}
        >
          <Scene mouse={mouse} />
        </Canvas>
      </Suspense>
    </div>
  );
}
