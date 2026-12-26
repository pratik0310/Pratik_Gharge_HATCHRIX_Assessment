import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { CanvasTexture, SRGBColorSpace } from 'three';
import { engine } from '../engine/useExperiment';
import { TRACK_LENGTH } from '../engine/localEngine';

const RADIUS = 0.45;
const toX = (metres) => metres - TRACK_LENGTH / 2;

// Keeps the whole track visible on narrow and wide screens
function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const distance = Math.max(10, 19 / (size.width / size.height));
    camera.position.set(0, distance * 0.38, distance);
    camera.lookAt(0, 0, 0);
  }, [camera, size]);
  return null;
}

// Reads engine state every frame, so React does not re-render the 3D tree
function Ball() {
  const ref = useRef();
  useFrame(() => {
    const x = toX(engine.getState().position);
    ref.current.position.x = x;
    ref.current.rotation.z = -x / RADIUS;
  });
  return (
    <group ref={ref} position-y={RADIUS}>
      <mesh castShadow>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshStandardMaterial color="#d9372b" roughness={0.35} />
      </mesh>
      {/* white band makes the rolling visible */}
      <mesh>
        <torusGeometry args={[RADIUS, 0.04, 12, 64]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Label({ metres }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.font = 'bold 38px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#17233c';
    ctx.fillText(metres, 32, 32);
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, [metres]);
  return (
    <sprite position={[toX(metres), -0.3, 1.25]} scale={0.6}>
      <spriteMaterial map={texture} />
    </sprite>
  );
}

function Platform() {
  const marks = Array.from({ length: TRACK_LENGTH + 1 }, (_, i) => i);
  return (
    <group>
      <mesh position-y={-0.3} receiveShadow>
        <boxGeometry args={[TRACK_LENGTH + 1.4, 0.6, 2.4]} />
        <meshStandardMaterial color="#c99a62" roughness={0.8} />
      </mesh>
      {marks.map((m) => (
        <group key={m}>
          <mesh position={[toX(m), 0.005, 0.9]}>
            <boxGeometry args={[0.05, 0.01, 0.5]} />
            <meshStandardMaterial color="#17233c" />
          </mesh>
          <Label metres={m} />
        </group>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (TRACK_LENGTH / 2 + RADIUS + 0.12), 0.35, 0]} castShadow>
          <boxGeometry args={[0.24, 0.7, 2.4]} />
          <meshStandardMaterial color="#17233c" />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ fov: 35 }}>
      <FitCamera />
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 8, 5]} intensity={1.8} castShadow
        shadow-camera-left={-8} shadow-camera-right={8} />
      <Platform />
      <Ball />
    </Canvas>
  );
}
