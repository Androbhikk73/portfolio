import { Float, Sphere, MeshDistortMaterial, Stars } from "@react-three/drei";
// import { Trail, Points, PointMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
// import { useMemo,  useState } from "react";
import * as THREE from "three";

const BlinkingStars = () => {
  const starsRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (starsRef.current) {
      const luminance = Math.sin(clock.getElapsedTime() * 4.5) * 0.5 + 0.5;

      // Check if material exists and is a PointsMaterial
      const material = starsRef.current.material as THREE.PointsMaterial;
      if (material) {
        material.opacity = 0.3 + luminance * 0.9; // Ranges from 0.3 to 1.0
        material.transparent = true;
      }
    }
  });

  return (
    <Stars
      ref={starsRef}
      radius={120}
      depth={50}
      count={5000}
      factor={4}
      saturation={0}
      fade
      speed={2} // Native rotation speed
    />
  );
};

// const ShootingStar = () => {
//   const starRef = useRef<THREE.Mesh>(null);
//   const [active, setActive] = useState(false);

//   // Use a stable, high-end position (like top-right) for the start
//   const resetStar = () => {
//     if (starRef.current) {
//       starRef.current.position.set(15, 10, -5); // Top right start
//       starRef.current.visible = false;
//       setActive(false);
//     }
//   };

//   useFrame((state, delta) => {
//     if (!active) {
//       // Small random chance (e.g., once every 10 seconds)
//       if (Math.random() < 0.003) {
//         if (starRef.current) {
//           starRef.current.visible = true;
//           setActive(true);
//         }
//       }
//       return;
//     }

//     if (starRef.current) {
//       // Speed (much faster than a comet)
//       starRef.current.position.x -= delta * 40;
//       starRef.current.position.y -= delta * 20;

//       // If it moves off screen (left side), reset
//       if (starRef.current.position.x < -20) {
//         resetStar();
//       }
//     }
//   });

//   return (
//     <group>
//       <Trail
//         width={0.2}
//         length={5}
//         color={new THREE.Color("#3b82f6")}
//         attenuation={(t) => t * t}
//       >
//         <mesh ref={starRef} visible={false}>
//           <sphereGeometry args={[0.05, 8, 8]} />
//           <meshBasicMaterial color="#ffffff" />
//         </mesh>
//       </Trail>
//     </group>
//   );
// };

// const SparklingComet = () => {
//   const cometRef = useRef<THREE.Mesh>(null);
//   const pointsRef = useRef<any>(null);

//   // Generate a small cloud of sparkles
//   const particles = useMemo(() => {
//     const p = new Float32Array(30); // 10 particles * 3 coordinates
//     for (let i = 0; i < 30; i++) p[i] = (Math.random() - 0.5) * 0.5;
//     return p;
//   }, []);

//   useFrame(({ clock }, delta) => {
//     if (cometRef.current) {
//       // Sweeping curve movement
//       cometRef.current.position.x -= delta * 8;
//       cometRef.current.position.y += delta * 3;

//       // Reset logic
//       if (cometRef.current.position.x < -25) {
//         cometRef.current.position.set(20, -10, -8);
//       }
//     }

//     // Make particles flicker
//     if (pointsRef.current) {
//       pointsRef.current.material.opacity =
//         Math.sin(clock.elapsedTime * 10) * 0.5 + 0.5;
//     }
//   });

//   return (
//     <group>
//       <Trail
//         width={0.8}
//         length={12}
//         color={new THREE.Color("#93c5fd")}
//         attenuation={(t) => t * t * t} // Sharp tapering
//       >
//         <mesh ref={cometRef} position={[20, -10, -8]}>
//           <sphereGeometry args={[0.1, 16, 16]} />
//           <meshBasicMaterial color="#ffffff" />

//           {/* Sparkle debris attached to the head */}
//           <Points ref={pointsRef} positions={particles}>
//             <PointMaterial
//               transparent
//               color="#ffffff"
//               size={0.05}
//               sizeAttenuation={true}
//               depthWrite={false}
//             />
//           </Points>
//         </mesh>
//       </Trail>
//     </group>
//   );
// };

export const Scene = () => (
  <>
    <BlinkingStars />
    {/* <SparklingComet />
    <ShootingStar /> */}

    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere args={[1, 100, 200]} scale={2.2} position={[3, -1, -3]}>
        <MeshDistortMaterial
          color="#1e3a8a"
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.3}
          metalness={0.8}
        />
      </Sphere>
    </Float>
    <ambientLight intensity={0.5} />
    <pointLight position={[10, 10, 10]} intensity={2} />
  </>
);
