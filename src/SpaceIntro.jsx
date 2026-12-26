
import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import "./SpaceIntro.css";

// ==========================================
// MILKY WAY PARTICLE GENERATOR
// ==========================================

function GalaxyParticles() {
  const geometry = useMemo(() => {
    const count = 28000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const coreColor = new THREE.Color("#fff3d0");
    const blueColor = new THREE.Color("#48aaff");
    const purpleColor = new THREE.Color("#a45cff");
    const pinkColor = new THREE.Color("#ff72d2");

    for (let i = 0; i < count; i++) {
      const radius = Math.pow(Math.random(), 0.75) * 5.5;
      const arm = i % 5;

      const angle =
        (arm * Math.PI * 2) / 5 +
        radius * 1.35 +
        (Math.random() - 0.5) * 0.65;

      const spread = 0.08 + radius * 0.075;

      const x =
        Math.cos(angle) * radius +
        (Math.random() - 0.5) * spread;

      const y =
        Math.sin(angle) * radius +
        (Math.random() - 0.5) * spread;

      const z =
        (Math.random() - 0.5) * (0.08 + radius * 0.035);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      let color;

      if (radius < 1.1) {
        color = coreColor.clone().lerp(
          pinkColor,
          Math.random() * 0.2
        );
      } else if (radius < 3.2) {
        color = blueColor.clone().lerp(
          pinkColor,
          Math.random() * 0.55
        );
      } else {
        color = purpleColor.clone().lerp(
          blueColor,
          Math.random() * 0.6
        );
      }

      const brightness = 0.65 + Math.random() * 0.65;

      colors[i * 3] = color.r * brightness;
      colors[i * 3 + 1] = color.g * brightness;
      colors[i * 3 + 2] = color.b * brightness;
    }

    const geo = new THREE.BufferGeometry();

    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    geo.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );

    return geo;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.95}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ==========================================
// GALAXY CORE GLOW
// ==========================================

function GalaxyCore() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshBasicMaterial
          color="#fff0d2"
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh scale={0.65}>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshBasicMaterial
          color="#ffb9e8"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        color="#a66bff"
        intensity={16}
        distance={9}
      />

      <pointLight
        position={[0, 0, 1]}
        color="#ffe2c2"
        intensity={8}
        distance={5}
      />
    </group>
  );
}

// ==========================================
// ROTATING MILKY WAY
// ==========================================

function MilkyWay() {
  const galaxyRef = useRef();

  useFrame((state, delta) => {
    if (galaxyRef.current) {
      galaxyRef.current.rotation.z += delta * 0.075;

      galaxyRef.current.rotation.x = THREE.MathUtils.lerp(
        galaxyRef.current.rotation.x,
        -0.18,
        0.015
      );

      const time = state.clock.elapsedTime;
      const zoom = time > 1.1 ? 1.12 : 1;

      galaxyRef.current.scale.lerp(
        new THREE.Vector3(zoom, zoom, zoom),
        0.025
      );
    }
  });

  return (
    <group ref={galaxyRef} rotation={[-0.18, 0, 0]}>
      <GalaxyParticles />
      <GalaxyCore />

      {/* Outer spiral dust rings */}
      {[2.2, 3.5, 4.7].map((radius, index) => (
        <mesh
          key={radius}
          rotation={[0, 0, index * 0.4]}
        >
          <torusGeometry
            args={[radius, 0.012, 8, 180]}
          />
          <meshBasicMaterial
            color={index === 1 ? "#a66aff" : "#55baff"}
            transparent
            opacity={0.15}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

// ==========================================
// SPACE ENVIRONMENT
// ==========================================

function SpaceScene() {
  return (
    <>
      <color attach="background" args={["#02010b"]} />

      <fog attach="fog" args={["#02010b", 12, 35]} />

      <Stars
        radius={100}
        depth={70}
        count={6500}
        factor={4}
        saturation={0.8}
        fade
        speed={1.1}
      />

      <Sparkles
        count={180}
        scale={15}
        size={2.5}
        speed={0.35}
        opacity={0.7}
        color="#bba6ff"
      />

      <ambientLight intensity={0.5} />

      <MilkyWay />
    </>
  );
}

// ==========================================
// MAIN INTRO COMPONENT
// ==========================================

export default function SpaceIntro({ onComplete }) {

  // Automatically open portfolio after 3 seconds
useEffect(() => {
  const timer = window.setTimeout(() => {
    onComplete?.();
  }, 3000);

  return () => window.clearTimeout(timer);
}, []);

  return (
    <motion.div
      className="space-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0 }}
    >
      {/* Nebula background */}
      <div className="galaxy-nebula nebula-one" />
      <div className="galaxy-nebula nebula-two" />
      <div className="galaxy-nebula nebula-three" />

      {/* 3D Galaxy */}
      <Canvas
        camera={{
          position: [0, 0, 12],
          fov: 45,
        }}
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: false,
        }}
      >
        <SpaceScene />
      </Canvas>

      {/* Intro Text */}
      <div className="intro-content">

        <motion.p
          className="intro-label"
          initial={{ opacity: 0, letterSpacing: "3px" }}
          animate={{ opacity: 1, letterSpacing: "7px" }}
          transition={{ duration: 0.65 }}
        >
          WELCOME TO MY UNIVERSE
        </motion.p>

        <motion.h1
          initial={{
            opacity: 0,
            y: 35,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          ARJUN KUMAR
        </motion.h1>

        <motion.p
          className="intro-role"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          WEB DEVELOPER
        </motion.p>

        <motion.div
          className="intro-loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <div className="loading-track">
            <motion.div
              className="loading-progress"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 1.65,
                ease: "linear",
              }}
            />
          </div>

          <p>EXPLORING THE DIGITAL UNIVERSE...</p>
        </motion.div>
      </div>

      {/* Corner Details */}
      <div className="intro-corner">
        <span>EST. 2026</span>
        <span>MILKY WAY EXPERIENCE</span>
      </div>
    </motion.div>
  );
}
