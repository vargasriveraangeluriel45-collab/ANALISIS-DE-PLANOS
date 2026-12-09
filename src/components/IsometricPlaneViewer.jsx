import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Edges } from '@react-three/drei';
import * as THREE from 'three';

const COLORS = {
  plataforma: '#E5C19C', // Arena cálido
  muro: '#6BA4D9',       // Azul cobalto suave
  cubierta: '#76B5B0',   // Verde agua
};

/**
 * Plano individual con animación suave hacia su posición explosionada.
 */
function AnimatedPlane({
  active,
  basePosition,
  explodeOffset,
  rotation,
  color,
  exploded,
  size = 2,
}) {
  const meshRef = useRef();
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const factor = exploded ? 1 : 0;
    targetPos.set(
      basePosition[0] + explodeOffset[0] * factor,
      basePosition[1] + explodeOffset[1] * factor,
      basePosition[2] + explodeOffset[2] * factor
    );
    meshRef.current.position.lerp(targetPos, Math.min(1, delta * 8));
  });

  if (!active) return null;

  return (
    <mesh
      ref={meshRef}
      position={basePosition}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[size, size, 0.045]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.86}
        roughness={0.45}
        metalness={0.05}
        side={THREE.DoubleSide}
      />
      <Edges threshold={15} color="#1A1A1A" lineWidth={1.2} />
    </mesh>
  );
}

/**
 * Cubo envolvente con aristas punteadas (wireframe técnico de referencia).
 */
function DashedBoundingCube({ size = 2 }) {
  const half = size / 2;

  const segments = useMemo(() => {
    const p = [
      [-half, -half, -half],
      [half, -half, -half],
      [half, -half, half],
      [-half, -half, half],
      [-half, half, -half],
      [half, half, -half],
      [half, half, half],
      [-half, half, half],
    ];
    return [
      // Base
      [p[0], p[1]],
      [p[1], p[2]],
      [p[2], p[3]],
      [p[3], p[0]],
      // Techo
      [p[4], p[5]],
      [p[5], p[6]],
      [p[6], p[7]],
      [p[7], p[4]],
      // Verticales
      [p[0], p[4]],
      [p[1], p[5]],
      [p[2], p[6]],
      [p[3], p[7]],
    ];
  }, [half]);

  return (
    <group>
      {segments.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color="#6E6E6E"
          lineWidth={1}
          dashed
          dashSize={0.12}
          gapSize={0.08}
          transparent
          opacity={0.55}
        />
      ))}
    </group>
  );
}

function SceneContent({
  plataforma,
  cubierta,
  muroNorte,
  muroSur,
  muroEste,
  muroOeste,
  exploded,
  autoRotate,
}) {
  const explodeDist = 0.65;

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 9, 6]} intensity={0.95} />
      <directionalLight position={[-5, -3, -5]} intensity={0.35} />

      <group>
        <DashedBoundingCube size={2} />

        {/* Plataforma (suelo: Y = -1) */}
        <AnimatedPlane
          active={plataforma}
          basePosition={[0, -1, 0]}
          explodeOffset={[0, -explodeDist, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          color={COLORS.plataforma}
          exploded={exploded}
        />

        {/* Cubierta (techo: Y = +1) */}
        <AnimatedPlane
          active={cubierta}
          basePosition={[0, 1, 0]}
          explodeOffset={[0, explodeDist, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          color={COLORS.cubierta}
          exploded={exploded}
        />

        {/* Muro Norte (fondo: Z = -1) */}
        <AnimatedPlane
          active={muroNorte}
          basePosition={[0, 0, -1]}
          explodeOffset={[0, 0, -explodeDist]}
          rotation={[0, 0, 0]}
          color={COLORS.muro}
          exploded={exploded}
        />

        {/* Muro Sur (frente: Z = +1) */}
        <AnimatedPlane
          active={muroSur}
          basePosition={[0, 0, 1]}
          explodeOffset={[0, 0, explodeDist]}
          rotation={[0, 0, 0]}
          color={COLORS.muro}
          exploded={exploded}
        />

        {/* Muro Este (derecha: X = +1) */}
        <AnimatedPlane
          active={muroEste}
          basePosition={[1, 0, 0]}
          explodeOffset={[explodeDist, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          color={COLORS.muro}
          exploded={exploded}
        />

        {/* Muro Oeste (izquierda: X = -1) */}
        <AnimatedPlane
          active={muroOeste}
          basePosition={[-1, 0, 0]}
          explodeOffset={[-explodeDist, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          color={COLORS.muro}
          exploded={exploded}
        />
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={3.2}
        maxDistance={9}
        autoRotate={autoRotate}
        autoRotateSpeed={0.9}
      />
    </>
  );
}

/**
 * Visor 3D Paramétrico de Planos (Three.js + @react-three/fiber)
 * Recibe props booleanas para cada uno de los 6 planos del cubo base.
 */
export default function IsometricPlaneViewer({
  plataforma = false,
  cubierta = false,
  muroNorte = false,
  muroSur = false,
  muroEste = false,
  muroOeste = false,
  exploded = false,
  autoRotate = false,
  className = 'w-full h-full',
}) {
  return (
    <div className={`relative select-none ${className}`}>
      <Canvas
        camera={{ position: [3.6, 3.1, 3.8], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneContent
          plataforma={plataforma}
          cubierta={cubierta}
          muroNorte={muroNorte}
          muroSur={muroSur}
          muroEste={muroEste}
          muroOeste={muroOeste}
          exploded={exploded}
          autoRotate={autoRotate}
        />
      </Canvas>
    </div>
  );
}
