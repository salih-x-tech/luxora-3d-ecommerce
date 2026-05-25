import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

/**
 * Stylized 3D shoe model built from primitives
 */
function ShoeMesh({ color = "#ef4444", mouse }) {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005;
      if (mouse?.current) {
        group.current.rotation.x = mouse.current.y * 0.3;
        group.current.rotation.z = mouse.current.x * 0.2;
      }
    }
  });

  return (
    <group ref={group} scale={1.2}>
      {/* Sole */}
      <mesh position={[0, -0.35, 0.1]} castShadow>
        <boxGeometry args={[1.4, 0.15, 0.6]} />
        <meshStandardMaterial color="#1e293b" metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Midsole */}
      <mesh position={[0, -0.22, 0.05]} castShadow>
        <boxGeometry args={[1.3, 0.12, 0.55]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.1} roughness={0.5} />
      </mesh>
      {/* Upper body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.1, 0.5, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.3} />
      </mesh>
      {/* Toe cap */}
      <mesh position={[0.55, -0.05, 0]} castShadow>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.2} />
      </mesh>
      {/* Heel */}
      <mesh position={[-0.45, 0.1, -0.05]} castShadow>
        <boxGeometry args={[0.35, 0.55, 0.45]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.3} />
      </mesh>
      {/* Swoosh accent */}
      <mesh position={[0.1, 0.05, 0.28]} rotation={[0, 0, -0.3]} castShadow>
        <torusGeometry args={[0.25, 0.04, 8, 24, Math.PI]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.3} />
      </mesh>
      {/* Laces area */}
      <mesh position={[0.2, 0.2, 0.15]} castShadow>
        <boxGeometry args={[0.4, 0.15, 0.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
    </group>
  );
}

export default function RotatingShoe({ color, mouse }) {
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <ShoeMesh color={color} mouse={mouse} />
    </Float>
  );
}
