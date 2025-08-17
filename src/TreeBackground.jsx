import React from "react";
import { Particles } from "@tsparticles/react";

const TreeBackground = () => {
  return (
    <Particles
      options={{
        fullScreen: { enable: true, zIndex: 0 },
        background: { color: "#1e1e2f" },
        particles: {
          number: { value: 30, density: { enable: true, area: 800 } },
          shape: { type: "image", image: { src: "/images/leaf.png", width: 20, height: 20 } },
          opacity: { value: 0.9 },
          size: { value: 15, random: true },
          move: { enable: true, direction: "bottom", speed: 2, outModes: "out", random: true, straight: false },
        },
      }}
    />
  );
};

export default TreeBackground;
