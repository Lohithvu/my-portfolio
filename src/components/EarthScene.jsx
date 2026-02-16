import React, { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import Earth from "./Earth";

export default function EarthScene() {
  const [isMobile, setIsMobile] = useState(false);

  // Screen size check pannura logic
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile(); // Initial check
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section style={{ 
      position: "fixed", 
      top: 0, 
      left: 0, 
      width: "100%", 
      height: "100vh", 
      zIndex: -1, 
      background: "#02000f" 
    }}>
      <Canvas 
        // 📱 Mobile-la camera-va konjam pinadi (7) thalli vaikirom
        camera={{ 
          position: [0, 0, isMobile ? 7 : 5], 
          fov: isMobile ? 55 : 45 
        }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[-5, 3, 5]} intensity={2.5} />
        
        <Suspense fallback={null}>
            <Earth isMobile={isMobile} />
        </Suspense>

        {/* 📉 Mobile-la performance-kaga star count-ah kuraikirom */}
        <Stars 
          radius={300} 
          depth={60} 
          count={isMobile ? 6000 : 20000} 
          factor={7} 
          saturation={0} 
          fade 
          speed={1.5} 
        />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
        />
      </Canvas>
    </section>
  );
}