import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import RotatingShoe from "./RotatingShoe";
import FloatingHeadphones from "./FloatingHeadphones";
import SmartphoneShowcase from "./SmartphoneShowcase";
import ParticleBackground from "./ParticleBackground";

const MODEL_MAP = {
  shoe: RotatingShoe,
  headphones: FloatingHeadphones,
  phone: SmartphoneShowcase,
};

/**
 * Universal 3D product viewer with mouse-interactive rotation
 */
export default function ProductModel3D({
  type = "shoe",
  color = "#ef4444",
  showParticles = false,
  className = "",
  autoRotate = true,
}) {
  const mouse = useRef({ x: 0, y: 0 });
  const Model = MODEL_MAP[type] || RotatingShoe;

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouse.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  return (
    <div
      className={`canvas-container w-full h-full ${className}`}
      onPointerMove={handlePointerMove}
    >
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={45} />
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-3, 2, -3]} intensity={0.4} color="#a855f7" />
        <pointLight position={[0, 3, 2]} intensity={0.6} color="#ec4899" />

        <Suspense fallback={null}>
          <Model color={color} mouse={mouse} />
          {showParticles && <ParticleBackground count={400} />}
          <Environment preset="city" />
          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.5}
            scale={5}
            blur={2}
            far={2}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={autoRotate}
          autoRotateSpeed={1.5}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}
