import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function ParticlesBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: 0 },
        background: { color: "transparent" },
        particles: {
          number: { value: 120, density: { enable: true, area: 1000 } },
          color: { value: ["#ffffff", "#a855f7"] },
          opacity: { value: { min: 0.1, max: 0.4 } },
          size: { value: { min: 0.5, max: 1.5 } },
          move: { enable: true, speed: 0.4, outModes: "out" },
        },
      }}
    />
  );
}