import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

/**
 * Stylized 3D headphones model
 */
function HeadphonesMesh({ color = "#1e293b", mouse }) {
  const group = useRef();

  useFrame(() => {
    if (group.current && mouse?.current) {
      group.current.rotation.y = mouse.current.x * 0.5;
      group.current.rotation.x = mouse.current.y * 0.3;
    }
  });

  return (
    <group ref={group}>
      {/* Headband */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <torusGeometry args={[0.7, 0.06, 16, 48, Math.PI]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
      </mesh>
      {/* Left ear cup */}
      <group position={[-0.7, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.2, 32]} />
          <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.12]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.2} />
        </mesh>
        {/* Cushion */}
        <mesh position={[0, 0, -0.08]}>
          <torusGeometry args={[0.32, 0.08, 16, 32]} />
          <meshStandardMaterial color="#374151" roughness={0.9} />
        </mesh>
      </group>
      {/* Right ear cup */}
      <group position={[0.7, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.2, 32]} />
          <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.12]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, 0, -0.08]}>
          <torusGeometry args={[0.32, 0.08, 16, 32]} />
          <meshStandardMaterial color="#374151" roughness={0.9} />
        </mesh>
      </group>
      {/* Connector arms */}
      <mesh position={[-0.65, 0.35, 0]} rotation={[0, 0, 0.3]} castShadow>
        <boxGeometry args={[0.08, 0.35, 0.08]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[0.65, 0.35, 0]} rotation={[0, 0, -0.3]} castShadow>
        <boxGeometry args={[0.08, 0.35, 0.08]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function FloatingHeadphones({ color, mouse }) {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <HeadphonesMesh color={color} mouse={mouse} />
    </Float>
  );
}
