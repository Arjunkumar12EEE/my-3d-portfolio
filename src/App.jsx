
import { useState, useEffect, useMemo } from "react";
import SpaceIntro from "./SpaceIntro";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  Mail,
  ArrowDown,
  Code2,
  Menu,
  X,
  ExternalLink,
  Award,
  Briefcase,
  Calendar,
  Phone,
  MessageCircle,
  Download,
} from "lucide-react";

import "./App.css";

/* ======================================
   INTERACTIVE EFFECT STYLES
====================================== */

const interactiveStyles = `
.primary-btn,
.secondary-btn,
.nav-button,
.social-links a,
.mobile-menu,
.certificate-view {
  translate: var(--mag-x, 0px) var(--mag-y, 0px);
  transition: translate 0.18s ease, box-shadow 0.3s ease;
  will-change: translate;
}

.space-star {
  translate: var(--particle-x, 0px) var(--particle-y, 0px);
  transition: translate 0.16s ease-out;
  will-change: translate;
}

.project-tilt-inner {
  transform:
    perspective(900px)
    rotateX(var(--tilt-x, 0deg))
    rotateY(var(--tilt-y, 0deg));
  transform-style: preserve-3d;
  transition: transform 0.18s ease-out;
  width: 100%;
  height: 100%;
}

.orbit-project-card {
  --mx: 50%;
  --my: 50%;
}

.orbit-project-card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(
    220px circle at var(--mx) var(--my),
    rgba(34, 211, 238, 0.16),
    rgba(139, 92, 246, 0.08) 45%,
    transparent 75%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.orbit-project-card:hover::after {
  opacity: 1;
}

.skill-card,
.orbit-project-card {
  transform-style: preserve-3d;
}

@media (hover: none) {
  .primary-btn,
  .secondary-btn,
  .nav-button,
  .social-links a,
  .mobile-menu,
  .certificate-view,
  .space-star {
    translate: none;
    will-change: auto;
  }

  .project-tilt-inner {
    transform: none;
    transition: none;
  }

  .orbit-project-card::after {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .space-star,
  .project-tilt-inner,
  .primary-btn,
  .secondary-btn {
    transition: none !important;
  }
}
`;

/* ======================================
   CERTIFICATES DATA
====================================== */

const certificates = [
  {
    title: "Industrial Automation",
    image: "/Industrial-Automation.png.jpeg",
  },
  {
    title: "Web Development Internship",
    image: "/Web-Development-Internship.png.jpeg",
  },
  {
    title: "PLC Course",
    image: "/PLC-Course.png.jpeg",
  },
  {
    title: "Embedded Systems",
    image: "/Embedded-Systems.png.jpeg",
  },
  {
    title: "NPTEL Certificate",
    image: "/NPTEL-Certificate-1.png.jpeg",
  },
];

/* ======================================
   SKILL CARD
====================================== */

function SkillCard({ skill, index }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(rawX, {
    stiffness: 180,
    damping: 18,
  });

  const rotateY = useSpring(rawY, {
    stiffness: 180,
    damping: 18,
  });

  const handlePointerMove = (event) => {
    // Do not calculate 3D effects on touch devices
    if (event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rawX.set((0.5 - y) * 16);
    rawY.set((x - 0.5) * 18);

    event.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    event.currentTarget.style.setProperty("--my", `${y * 100}%`);
  };

  const resetCard = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -9, scale: 1.035 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
    >
      <div className="hud-card-top">
        <span>SKILL_{String(index + 1).padStart(2, "0")}</span>
        <span className="hud-status">● ACTIVE</span>
      </div>

      <div className="skill-icon">{skill.icon}</div>

      <h3>{skill.name}</h3>
      <p>{skill.desc}</p>

      <div className="hud-card-bottom">
        <span>TECH MODULE</span>
        <span className="hud-arrow">↗</span>
      </div>

      <div className="card-glow" />
    </motion.div>
  );
}

/* ======================================
   PROJECT CARD
====================================== */

function ProjectCard({ project, index }) {
  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 12;
    const rotateY = (x - 0.5) * 14;

    event.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    event.currentTarget.style.setProperty("--my", `${y * 100}%`);

    const inner = event.currentTarget.querySelector(
      ".project-tilt-inner"
    );

    if (inner) {
      inner.style.setProperty("--tilt-x", `${rotateX}deg`);
      inner.style.setProperty("--tilt-y", `${rotateY}deg`);
    }
  };

  const resetCard = (event) => {
    const inner = event.currentTarget.querySelector(
      ".project-tilt-inner"
    );

    if (inner) {
      inner.style.setProperty("--tilt-x", "0deg");
      inner.style.setProperty("--tilt-y", "0deg");
    }
  };

  return (
    <article
      className="orbit-project-card"
      style={{ "--angle": `${index * 72}deg` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
    >
      <div className="project-tilt-inner">
        <div className="project-card-grid" />

        <div className="orbit-project-content">
          <div className="project-topline">
            <span className="project-number">{project.number}</span>
            <span className="project-live-dot">● ONLINE</span>
          </div>

          <div className="project-icon">{project.icon}</div>

          <span className="project-category">
            {project.category}
          </span>

          <h3>{project.name}</h3>

          <p>{project.description}</p>

          <div className="project-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="project-bottom">
            <span>{project.status}</span>
            <ExternalLink size={17} />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ======================================
   GALAXY BACKGROUND
====================================== */

function GalaxyBackground() {
  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;

  const stars = useMemo(() => {
    const count = isMobile ? 90 : 320;

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 73.17 + 11.3) % 100}%`,
      top: `${(i * 47.91 + 19.7) % 100}%`,
      delay: `${(i % 17) * -0.55}s`,
      duration: `${2.5 + (i % 7)}s`,
      size: `${i % 13 === 0 ? 3 : i % 4 === 0 ? 2 : 1}px`,
      bright: i % 9 === 0,
    }));
  }, [isMobile]);

  return (
    <div className="space-background" aria-hidden="true">
      <div className="space-nebula nebula-one" />
      <div className="space-nebula nebula-two" />
      <div className="space-nebula nebula-three" />

      <div className="planet planet-earth">
        <div className="earth-clouds" />
      </div>

      <div className="planet planet-saturn">
        <div className="saturn-ring" />
      </div>

      <div className="planet planet-mars" />
      <div className="planet planet-purple" />
      <div className="planet planet-neptune" />
      <div className="planet planet-moon" />

      <div className="planetary-orbit orbit-neptune" />
      <div className="planetary-orbit orbit-moon" />

      {stars.map((star) => (
        <span
          key={star.id}
          className="space-star"
          data-star-x={parseFloat(star.left)}
          data-star-y={parseFloat(star.top)}
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            animationDuration: star.duration,
            width: star.size,
            height: star.size,
            opacity: star.bright ? 1 : undefined,
            boxShadow: star.bright
              ? "0 0 7px #fff, 0 0 16px #67e8f9, 0 0 25px #8b5cf6"
              : undefined,
          }}
        />
      ))}

      <span className="shooting-star shooting-one" />
      <span className="shooting-star shooting-two" />
      <span className="shooting-star shooting-three" />
    </div>
  );
}

/* ======================================
   CERTIFICATE CARD
====================================== */

function CertificateCard({ certificate }) {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <>
      <motion.div
        className="certificate-card"
        whileHover={{ y: -12, scale: 1.03 }}
        transition={{ duration: 0.3 }}
      >
        <div className="certificate-glow" />

        <div className="certificate-icon">
          <Award size={55} />
        </div>

        <div className="certificate-info">
          <h3>{certificate.title}</h3>

          <p>Professional Achievement</p>

          <button
            className="certificate-view"
            onClick={() => setShowCertificate(true)}
          >
            <ExternalLink size={16} />
            View Certificate
          </button>
        </div>
      </motion.div>

      {showCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setShowCertificate(false)}
        >
          <button
            className="certificate-close"
            onClick={() => setShowCertificate(false)}
          >
            <X size={25} />
          </button>

          <img
            src={certificate.image}
            alt={certificate.title}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

/* ======================================
   MAIN APP
====================================== */

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const roles = [
    "Java Developer",
    "Frontend Developer",
    "Embedded Systems Engineer",
    "Electrical Engineering Student",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((previous) => (previous + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  /* SKILLS */

  const skills = [
    { icon: "☕", name: "Java", desc: "Programming • Logic" },
    { icon: "🐍", name: "Python", desc: "Coding • Automation" },
    { icon: "🌐", name: "HTML", desc: "Web Structure" },
    { icon: "🎨", name: "CSS", desc: "Web Design" },
    { icon: "🍃", name: "MongoDB", desc: "Database • Storage" },
    { icon: "💻", name: "Git & GitHub", desc: "Version Control" },
    { icon: "⚡", name: "Embedded Systems", desc: "Hardware • Control" },
    { icon: "🔌", name: "Arduino", desc: "Microcontroller" },
    { icon: "🛠️", name: "PLC", desc: "Industrial Automation" },
    { icon: "⚙️", name: "Electrical Engineering", desc: "Electrical Systems" },
  ];

  /* PROJECTS */

  const projects = [
    {
      number: "PROJECT_01",
      icon: "📄",
      category: "FULL STACK DEVELOPMENT",
      name: "SyncDoc",
      description:
        "Collaborative document platform with authentication, real-time editing and document management.",
      technologies: ["Node.js", "MongoDB", "OAuth"],
      status: "COMPLETED MODULE",
    },
    {
      number: "PROJECT_02",
      icon: "🚘",
      category: "REAL-TIME SYSTEM",
      name: "FleetDash",
      description:
        "Vehicle telemetry and tracking dashboard with real-time updates and geofence alerts.",
      technologies: ["React", "Redis", "Socket.IO"],
      status: "DEVELOPMENT PROJECT",
    },
    {
      number: "PROJECT_03",
      icon: "🐾",
      category: "EMBEDDED SYSTEMS",
      name: "Animal Detection",
      description:
        "Arduino-based animal detection system designed for monitoring and detection.",
      technologies: ["Arduino", "Sensors", "Embedded C"],
      status: "ENGINEERING PROJECT",
    },
    {
      number: "PROJECT_04",
      icon: "📷",
      category: "IOT SECURITY",
      name: "Theft Detection",
      description:
        "ESP32-CAM based security project designed to detect suspicious activity.",
      technologies: ["ESP32-CAM", "IoT", "Embedded"],
      status: "ENGINEERING PROJECT",
    },
    {
      number: "PROJECT_05",
      icon: "⚡",
      category: "RENEWABLE ENERGY",
      name: "Solar EV Charging",
      description:
        "Solar-powered EV charging station concept combining renewable energy and electric mobility.",
      technologies: ["Solar Energy", "EV", "Electrical"],
      status: "ENGINEERING PROJECT",
    },
  ];

  const closeMenu = () => setMenuOpen(false);

  const navigation = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Certificates",
    "Experience",
    "Contact",
  ];

  /* CONTACT DETAILS */

  const contactItems = [
    {
      title: "Let's Chat on WhatsApp",
      description: "Message me directly for a quick conversation.",
      icon: <MessageCircle size={27} />,
      link: "https://wa.me/6380134300",
      label: "START A CHAT",
      className: "whatsapp-contact",
    },
    {
      title: "Send a Professional Email",
      description: "For opportunities, collaborations and inquiries.",
      icon: <Mail size={27} />,
      link: "mailto:arjunsutha12@gmail.com",
      label: "SEND EMAIL",
      className: "email-contact",
    },
    {
      title: "Explore My GitHub",
      description: "Discover my projects, code and development work.",
      icon: <Code2 size={27} />,
      link: "https://github.com/Arjunkumar12EEE",
      label: "VIEW GITHUB",
      className: "github-contact",
    },
    {
      title: "Connect on LinkedIn",
      description: "Let's grow our professional network.",
      icon: <span className="linkedin-mark">in</span>,
      link: "https://www.linkedin.com/in/arjun-kumar-87b9a1328/",
      label: "CONNECT",
      className: "linkedin-contact",
    },
    {
      title: "Discuss an Opportunity",
      description: "Call me to discuss a project or professional opportunity.",
      icon: <Phone size={27} />,
      link: "tel:+916380134300",
      label: "CALL 6380134300",
      className: "call-contact",
    },
    {
      title: "Download My Resume",
      description: "Explore my education, technical skills and experience.",
      icon: <Download size={27} />,
      link: "/Arjun-Kumar-Resume.pdf",
      label: "DOWNLOAD RESUME",
      className: "resume-contact",
      download: true,
    },
  ];

  /* ======================================
     MOUSE INTERACTION
  ====================================== */

  const handlePointerMove = (event) => {
    // Important: skip all these effects on mobile touch
    if (event.pointerType !== "mouse") return;

    const portfolio = event.currentTarget;
    const bounds = portfolio.getBoundingClientRect();

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const x = ((mouseX - bounds.left) / bounds.width) * 100;
    const y = ((mouseY - bounds.top) / bounds.height) * 100;

    /* NEON GLOW */

    const background = portfolio.querySelector(".space-background");

    if (background) {
      background.style.setProperty("--pointer-x", `${x}%`);
      background.style.setProperty("--pointer-y", `${y}%`);
    }

    /* GALAXY PARTICLES */

    const stars = portfolio.querySelectorAll(".space-star");

    stars.forEach((star) => {
      const starX = Number(star.dataset.starX);
      const starY = Number(star.dataset.starY);

      const dx = starX - x;
      const dy = starY - y;

      const distance = Math.sqrt(dx * dx + dy * dy);
      const strength = Math.max(0, 1 - distance / 18);

      star.style.setProperty(
        "--particle-x",
        `${dx * strength * 0.7}px`
      );

      star.style.setProperty(
        "--particle-y",
        `${dy * strength * 0.7}px`
      );
    });

    /* MAGNETIC BUTTONS */

    const magneticElements = portfolio.querySelectorAll(
      ".primary-btn, .secondary-btn, .nav-button, .social-links a, .mobile-menu, .certificate-view"
    );

    magneticElements.forEach((element) => {
      const rect = element.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = mouseX - centerX;
      const dy = mouseY - centerY;

      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 110) {
        const strength = 1 - distance / 110;

        element.style.setProperty(
          "--mag-x",
          `${dx * strength * 0.18}px`
        );

        element.style.setProperty(
          "--mag-y",
          `${dy * strength * 0.18}px`
        );
      } else {
        element.style.setProperty("--mag-x", "0px");
        element.style.setProperty("--mag-y", "0px");
      }
    });
  };

  const handlePointerLeave = (event) => {
    const portfolio = event.currentTarget;

    portfolio
      .querySelectorAll(
        ".primary-btn, .secondary-btn, .nav-button, .social-links a, .mobile-menu, .certificate-view"
      )
      .forEach((element) => {
        element.style.setProperty("--mag-x", "0px");
        element.style.setProperty("--mag-y", "0px");
      });

    portfolio.querySelectorAll(".space-star").forEach((star) => {
      star.style.setProperty("--particle-x", "0px");
      star.style.setProperty("--particle-y", "0px");
    });
  };

  return (
    <>
      <style>{interactiveStyles}</style>

      {/* 3D SPACE JOURNEY INTRO */}

      <AnimatePresence>
        {showIntro && (
          <SpaceIntro onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      {/* EXISTING PORTFOLIO */}

      <motion.main
        className="portfolio"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{
          opacity: 0,
          scale: 1.035,
          filter: "blur(18px) brightness(1.9)",
        }}
        animate={
          showIntro
            ? {
                opacity: 0,
                scale: 1.035,
                filter: "blur(18px) brightness(1.9)",
              }
            : {
                opacity: 1,
                scale: 1,
                filter: "blur(0px) brightness(1)",
              }
        }
        transition={{
          duration: 1.25,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <GalaxyBackground />
        <div className="scanline-overlay" />

        {/* NAVBAR */}

        <nav className="navbar">
          <a href="#home" className="logo" onClick={closeMenu}>
            A<span>K.</span>
          </a>

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-button">
            Let's Talk <span>↗</span>
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {/* HERO */}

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

            <motion.h2
              key={roleIndex}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5 }}
              className="typing-role"
            >
              {roles[roleIndex]}
            </motion.h2>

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
                aria-label="GitHub"
              >
                <Code2 />
              </a>

              <a
                href="https://www.linkedin.com/in/arjun-kumar-87b9a1328/"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <span className="linkedin-mark">in</span>
              </a>

              <a
                href="mailto:arjunsutha12@gmail.com"
                title="Email"
                aria-label="Email"
              >
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-system-label label-left">
              <span>SYS_CORE</span>
              <strong>ACTIVE</strong>
            </div>

            <div className="hero-system-label label-right">
              <span>IDENTITY</span>
              <strong>ARJUN_K</strong>
            </div>

            <div className="holo-ring ring-one" />
            <div className="holo-ring ring-two" />
            <div className="holo-ring ring-three" />

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="avatar-glow" />
            <div className="avatar-energy-core" />

            <span className="particle particle-one" />
            <span className="particle particle-two" />
            <span className="particle particle-three" />
            <span className="particle particle-four" />
            <span className="particle particle-five" />
            <span className="particle particle-six" />

            <img
              src="/cyberpunk-avatar.png"
              alt="Arjun Cyberpunk Developer Avatar"
              className="cyberpunk-avatar"
            />

            <div className="floating-tag tag-top">
              <span>✦</span> CREATIVE DEVELOPER
            </div>

            <div className="floating-tag tag-bottom">
              <span>⌘</span> CODE. CREATE. INNOVATE.
            </div>

            <div className="hero-corner corner-one" />
            <div className="hero-corner corner-two" />
            <div className="hero-corner corner-three" />
            <div className="hero-corner corner-four" />
          </div>

          <div className="scroll-indicator">
            <span /> SCROLL TO EXPLORE
          </div>

          <div className="hero-index">01 / 07</div>
        </section>

        {/* ABOUT */}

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

        {/* SKILLS */}

        <section className="skills-preview" id="skills">
          <div className="hud-section-header">
            <span className="hud-line" />
            <p className="section-label">02 — SYSTEM SKILLS</p>
            <span className="hud-line" />
          </div>

          <h2 className="skills-heading">
            TECHNICAL <span>ARSENAL.</span>
          </h2>

          <p className="skills-subtitle">
            SYSTEM MODULES // TECHNOLOGIES & ENGINEERING
          </p>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={index}
              />
            ))}
          </div>

          <div className="skills-footer">
            <span>🏆 PROBLEM SOLVING</span>
            <span>⚡ ENGINEERING MINDSET</span>
            <span>🚀 CONTINUOUS LEARNING</span>
          </div>
        </section>

        {/* PROJECTS */}

        <section className="projects-preview" id="projects">
          <div className="hud-section-header">
            <span className="hud-line" />
            <p className="section-label">03 — PROJECT ARCHIVE</p>
            <span className="hud-line" />
          </div>

          <h2 className="skills-heading">
            FEATURED <span>PROJECTS.</span>
          </h2>

          <p className="skills-subtitle">
            REAL WORLD IDEAS // BUILT WITH TECHNOLOGY
          </p>

          <div className="project-system-status">
            <span><i /> DATABASE CONNECTED</span>
            <span>5 PROJECTS FOUND</span>
            <span>ORBIT SYSTEM // ONLINE</span>
          </div>

          <div className="orbit-scene">
            <div className="orbit-grid-floor" />
            <div className="orbit-center-glow" />

            <div className="energy-core">
              <div className="core-inner" />
              <div className="core-ring core-ring-one" />
              <div className="core-ring core-ring-two" />

              <span className="core-label">
                ARJUN<br />DEV CORE
              </span>
            </div>

            <div className="orbit-ring-decoration orbit-ring-a" />
            <div className="orbit-ring-decoration orbit-ring-b" />
            <div className="orbit-ring-decoration orbit-ring-c" />

            <div className="orbit-track">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  index={index}
                />
              ))}
            </div>

            <div className="orbit-hud orbit-hud-left">
              <span>ORBITAL SCAN</span>
              <strong>360°</strong>
              <small>ROTATION ACTIVE</small>
            </div>

            <div className="orbit-hud orbit-hud-right">
              <span>PROJECT NODES</span>
              <strong>05</strong>
              <small>ALL SYSTEMS READY</small>
            </div>

            <div className="orbit-scan-beam" />
          </div>

          <p className="orbit-hint">
            ✦ PROJECT ORBIT // HOVER TO PAUSE
          </p>
        </section>

        {/* CERTIFICATES */}

        <section className="certificates-preview" id="certificates">
          <div className="hud-section-header">
            <span className="hud-line" />
            <p className="section-label">04 — ACHIEVEMENTS</p>
            <span className="hud-line" />
          </div>

          <h2 className="skills-heading">
            MY <span>CERTIFICATES.</span>
          </h2>

          <p className="skills-subtitle">
            LEARNING JOURNEY // CERTIFICATIONS & ACHIEVEMENTS
          </p>

          <div className="certificates-grid">
            {certificates.map((certificate) => (
              <CertificateCard
                key={certificate.title}
                certificate={certificate}
              />
            ))}
          </div>

          <div className="skills-footer">
            <span><Award size={16} /> 5 CERTIFICATES</span>
            <span>⚡ CONTINUOUS LEARNING</span>
          </div>
        </section>

        {/* INTERNSHIP EXPERIENCE */}

        <section className="experience-preview" id="experience">
          <div className="hud-section-header">
            <span className="hud-line" />
            <p className="section-label">05 — PROFESSIONAL JOURNEY</p>
            <span className="hud-line" />
          </div>

          <h2 className="skills-heading">
            INTERNSHIP <span>EXPERIENCE.</span>
          </h2>

          <p className="skills-subtitle">
            PRACTICAL EXPERIENCE // PROJECT DEVELOPMENT
          </p>

          <motion.div
            className="experience-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <div className="experience-topline">
              <div className="experience-icon">
                <Briefcase size={28} />
              </div>

              <span className="hud-status">● COMPLETED</span>
            </div>

            <h3>Web Development Intern</h3>

            <h4>Infotact Solutions</h4>

            <div className="experience-duration">
              <Calendar size={17} />
              <span>Started: 26 September 2026</span>
              <span className="duration-tag">3 Months</span>
            </div>

            <p className="experience-description">
              Gained practical experience in web development
              through collaborative software projects, working
              on backend development and real-time application
              features.
            </p>

            <div className="experience-projects">
              <h4>PROJECTS WORKED ON</h4>

              <div className="experience-project-item">
                <span className="experience-project-icon">📄</span>
                <div>
                  <strong>SyncDoc</strong>
                  <p>
                    Collaborative document platform with
                    authentication, OAuth and real-time editing.
                  </p>
                </div>
              </div>

              <div className="experience-project-item">
                <span className="experience-project-icon">🚘</span>
                <div>
                  <strong>FleetDash</strong>
                  <p>
                    Vehicle monitoring platform with telemetry,
                    real-time updates and geofence alerts.
                  </p>
                </div>
              </div>
            </div>

            <div className="experience-technologies">
              <span>Node.js</span>
              <span>MongoDB</span>
              <span>Redis</span>
              <span>Socket.IO</span>
              <span>OAuth</span>
            </div>
          </motion.div>
        </section>

        {/* CONTACT */}

        <section className="contact-preview" id="contact">
          <div className="hud-section-header">
            <span className="hud-line" />
            <p className="section-label">06 — GET IN TOUCH</p>
            <span className="hud-line" />
          </div>

          <h2 className="skills-heading">
            LET'S BUILD SOMETHING <span>GREAT.</span>
          </h2>

          <p className="skills-subtitle">
            OPEN TO OPPORTUNITIES // COLLABORATIONS // CONNECTIONS
          </p>

          <p className="contact-description">
            Have an opportunity, project idea, or just want to connect?
            I'd love to hear from you. Let's create something meaningful together.
          </p>

          <div className="contact-grid">
            {contactItems.map((item) => (
              <motion.a
                key={item.title}
                href={item.link}
                className={`contact-card ${item.className}`}
                target={item.download ? undefined : "_blank"}
                rel={item.download ? undefined : "noreferrer"}
                download={item.download ? "Arjun-Kumar-Resume.pdf" : undefined}
                whileHover={{ y: -8, scale: 1.025 }}
                transition={{ duration: 0.25 }}
              >
                <div className="contact-card-icon">
                  {item.icon}
                </div>

                <div className="contact-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="contact-card-action">
                    {item.label} <ExternalLink size={14} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="contact-direct">
            <span>DIRECT CONTACT</span>
            <a href="tel:+916380134300">
              <Phone size={17} /> +91 63801 34300
            </a>
            <a href="mailto:arjunsutha12@gmail.com">
              <Mail size={17} /> arjunsutha12@gmail.com
            </a>
          </div>
        </section>

        {/* FOOTER */}

        <footer>
          <p>© 2026 ARJUN KUMAR R.</p>
          <span>DESIGNED WITH PASSION · BUILT WITH CODE</span>
        </footer>
      </motion.main>
    </>
  );
}

export default App;
