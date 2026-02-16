import React, { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function Earth({ isMobile }) {
  const earthRef = useRef();
  const cloudsRef = useRef();

  // High Resolution NASA Textures
  const [colorMap, normalMap, specularMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png",
  ]);

  // 📱 Mobile-la Earth size-ah konjam kuraikirom
  const size = isMobile ? 1.1 : 1.5;

  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();
    earthRef.current.rotation.y = elapsedTime / 12;
    cloudsRef.current.rotation.y = elapsedTime / 10;
  });

  return (
    <group rotation={[0, 0, 0.4]}> {/* Axial Tilt for Realism */}
      
      {/* 🌍 1. Main Earth Body */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(2, 2)}
          roughnessMap={specularMap}
          metalness={0.4}
          roughness={0.7}
        />
      </mesh>

      {/* ☁️ 2. Floating Cloud Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[size + 0.02, 64, 64]} />
        <meshStandardMaterial
          map={cloudsMap}
          transparent={true}
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>

      {/* 🌌 3. Atmospheric Glow (Blue Rim) */}
      <mesh>
        <sphereGeometry args={[size + 0.05, 64, 64]} />
        <meshPhongMaterial
          color="black"
          transparent={true}
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

    </group>
  );
}