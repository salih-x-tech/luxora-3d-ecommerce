import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";

/**
 * Stylized 3D smartphone showcase
 */
function PhoneMesh({ color = "#1e293b", mouse }) {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.3;
      if (mouse?.current) {
        group.current.rotation.x = mouse.current.y * 0.4;
        group.current.rotation.z = mouse.current.x * 0.15;
      }
    }
  });

  return (
    <group ref={group} rotation={[0.2, 0, 0]}>
      {/* Phone body */}
      <RoundedBox args={[0.55, 1.1, 0.08]} radius={0.04} smoothness={4} castShadow>
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.15} />
      </RoundedBox>
      {/* Screen */}
      <mesh position={[0, 0, 0.045]} castShadow>
        <planeGeometry args={[0.48, 1.0]} />
        <meshStandardMaterial
          color="#0a0a0f"
          emissive="#a855f7"
          emissiveIntensity={0.15}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      {/* Screen glow */}
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[0.4, 0.85]} />
        <meshStandardMaterial
          color="#1a1a2e"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Camera module */}
      <mesh position={[0.15, 0.42, 0.05]} castShadow>
        <boxGeometry args={[0.18, 0.18, 0.03]} />
        <meshStandardMaterial color="#27272a" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.15, 0.42, 0.065]}>
        <circleGeometry args={[0.04, 32]} />
        <meshStandardMaterial color="#18181b" metalness={1} roughness={0} />
      </mesh>
      <mesh position={[0.08, 0.42, 0.065]}>
        <circleGeometry args={[0.025, 32]} />
        <meshStandardMaterial color="#18181b" metalness={1} roughness={0} />
      </mesh>
      {/* Side button */}
      <mesh position={[0.29, 0.15, 0]} castShadow>
        <boxGeometry args={[0.02, 0.12, 0.04]} />
        <meshStandardMaterial color="#52525b" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function SmartphoneShowcase({ color, mouse }) {
  return (
    <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.4}>
      <PhoneMesh color={color} mouse={mouse} />
    </Float>
  );
}
