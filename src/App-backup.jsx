
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import {
  Mail,
  ArrowDown,
  Code2,
  Menu
} from "lucide-react";
import "./App.css";

function Avatar() {
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <group position={[0, -0.1, 0]}>
        {/* Body */}
        <mesh position={[0, -0.85, 0]}>
          <capsuleGeometry args={[0.65, 1.1, 8, 16]} />
          <meshStandardMaterial
            color="#172554"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.19, 0.22, 0.35, 32]} />
          <meshStandardMaterial color="#b9a0a0" />
        </mesh>

        {/* Head */}
        <mesh position={[0, 0.65, 0]}>
          <sphereGeometry args={[0.48, 40, 40]} />
          <meshStandardMaterial
            color="#d9a58c"
            metalness={0.15}
            roughness={0.5}
          />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 0.92, 0]}>
          <sphereGeometry
            args={[0.49, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.55]}
          />
          <meshStandardMaterial color="#15101e" />
        </mesh>

        {/* Eyes */}
        {[-0.16, 0.16].map((x) => (
          <mesh key={x} position={[x, 0.68, 0.435]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        ))}

        {/* Glowing chest core */}
        <mesh position={[0, -0.55, 0.57]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={3}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={1.5} />
      <pointLight position={[3, 3, 4]} intensity={45} color="#8b5cf6" />
      <pointLight position={[-3, 0, 3]} intensity={35} color="#06b6d4" />
      <Stars radius={80} depth={50} count={2500} factor={4} fade />
      <Sparkles count={100} scale={6} size={3} speed={0.5} color="#67e8f9" />
      <Avatar />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}

function App() {
  return (
    <main className="portfolio">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="navbar">
        <a href="#home" className="logo">
          AR<span>K.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
        <Menu className="mobile-menu" />
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            className="status-pill"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES
          </motion.div>

          <motion.p
            className="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            HELLO, I'M ARJUN KUMAR R.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            BUILDING
            <br />
            <span>THE FUTURE</span>
            <br />
            WITH CODE<span className="cyan-dot">.</span>
          </motion.h1>

          <p className="hero-description">
            Electrical Engineering student exploring software
            development, modern web technologies and innovative
            digital experiences.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-btn">
              Explore My Work <Code2 size={18} />
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me <ArrowDown size={17} />
            </a>
          </div>

          <div className="social-links">
  <a
    href="https://github.com/Arjunkumar12EEE"
    target="_blank"
    rel="noreferrer"
    title="GitHub"
  >
    <Code2 />
  </a>

  <a
    href="https://www.linkedin.com/in/arjun-kumar-87b9a1328/"
    target="_blank"
    rel="noreferrer"
    title="LinkedIn"
  >
    <span className="linkedin-mark">in</span>
  </a>

  <a href="mailto:arjunsutha12@gmail.com" title="Email">
    <Mail />
  </a>
</div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="avatar-glow" />
          <Scene />

          <div className="floating-tag tag-top">
            <span>✦</span> CREATIVE DEVELOPER
          </div>
          <div className="floating-tag tag-bottom">
            <span>⌘</span> CODE. CREATE. INNOVATE.
          </div>
        </div>

        <div className="scroll-indicator">
          <span /> SCROLL TO EXPLORE
        </div>

        <div className="hero-index">01 / 05</div>
      </section>

      <section className="about-preview" id="about">
        <p className="section-label">01 — ABOUT ME</p>
        <h2>
          Engineering ideas into
          <span> digital experiences.</span>
        </h2>
        <p>
          I'm Arjun Kumar R., a B.E. Electrical Engineering student
          at K.S.R. College of Engineering. I'm passionate about
          Java, software development, frontend technologies and
          building useful real-world projects.
        </p>
        <a href="#skills" className="text-link">
          Discover my skills ↗
        </a>
      </section>

      <section className="skills-preview" id="skills">
        <p className="section-label">02 — MY SKILLS</p>
        <div className="skill-list">
          {["Java", "Python", "JavaScript", "React", "HTML", "CSS", "Node.js", "MongoDB", "Git & GitHub"].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="projects-preview" id="projects">
        <p className="section-label">03 — SELECTED PROJECTS</p>
        <h2>Things I've <span>built.</span></h2>
        <div className="project-list">
          <article>01 — SyncDoc <span>Collaborative document platform</span></article>
          <article>02 — FleetDash <span>Vehicle tracking and telemetry</span></article>
          <article>03 — Animal Detection <span>Arduino-based detection system</span></article>
          <article>04 — Theft Detection <span>ESP32-CAM security system</span></article>
          <article>05 — Solar EV Charging <span>Renewable energy project</span></article>
        </div>
      </section>

      <section className="contact-preview" id="contact">
        <p className="section-label">04 — GET IN TOUCH</p>
        <h2>Let's build something <span>great.</span></h2>
        <a href="mailto:arjunsutha12@gmail.com" className="primary-btn">
          Say Hello <Mail size={18} />
        </a>
        <p>6380134300 · arjunsutha12@gmail.com</p>
      </section>

      <footer>
        © 2026 ARJUN KUMAR R. · DESIGNED WITH PASSION
      </footer>
    </main>
  );
}

export default App;
