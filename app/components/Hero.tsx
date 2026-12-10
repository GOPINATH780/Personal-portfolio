
"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
  Database,
  Terminal,
  Globe,
  Braces,
} from "lucide-react";

const technologies = [
  { name: "React"},
  { name: "Next.js" },
  { name: "TypeScript" },
  { name: "Java"},
];

export default function Hero() {
  return (
    <section className="hero-section" id="home">

      {/* Background */}
      <div className="hero-background">
        <div className="hero-gradient gradient-one" />
        <div className="hero-gradient gradient-two" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-container">
        <div className="row align-items-center gy-5">

          {/* LEFT CONTENT */}
          <motion.div
            className="col-lg-6 hero-content"
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >

            <p className="hero-eyebrow">
             I'M GOPINATH
            </p>

            <h1 className="hero-heading">
              Turning Ideas
              <br />
              Into <span>Digital</span>
              <br />
              Experiences.
            </h1>

            <p className="hero-description">
              I'm a software developer passionate about creating
              beautiful digital experiences, building modern
              applications and solving real-world problems
              through technology.
            </p>

            {/* Technology badges */}
            <div className="hero-tech-list">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="hero-tech-item"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.12 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  {tech.name}
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <div className="hero-buttons">
              <a href="#projects" className="hero-primary-btn">
                Explore Projects
              </a>

              <a
                href="/GOPINATH_RESUME.pdf"
                className="hero-secondary-btn"
                download
              >
                Download Resume
                <ArrowDown size={17} />
              </a>
            </div>

            {/* Social links */}
            <div className="hero-socials">
              <a
                href="https://github.com/GOPINATH780"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <span />

              <a
                href="https://www.linkedin.com/in/gopinath-d-117b96263/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              
            </div>
          </motion.div>

          {/* RIGHT CREATIVE VISUAL */}
          <div className="col-lg-6">
            <motion.div
              className="creative-visual"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >

              {/* Orbit circles */}
              <div className="creative-orbit orbit-a" />
              <div className="creative-orbit orbit-b" />
              <div className="creative-orbit orbit-c" />

              {/* Main glass card */}
              <motion.div
                className="creative-main-card"
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 1, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                {/* Card header */}
                <div className="creative-window-header">
                  <div className="creative-window-dots">
                    <i />
                    <i />
                    <i />
                  </div>

                  <span>Gopi.dev — Workspace</span>
                  <Code2 size={20} />
                </div>

                {/* ANIMATED DEVELOPER */}
                         
<div className="developer-animation">

  {/* Monitor */}
  <div className="developer-screen">
    <div className="screen-content">
      <div className="code-row">
        <span className="code-keyword">const</span> developer = {"{"}
      </div>

      <div className="code-row">
        <span className="code-variable">name</span>: <span className="code-string">"Gopinath"</span>,
      </div>

      <div className="code-row">
        <span className="code-variable">role</span>: <span className="code-string">"Software Engineer"</span>,
      </div>

      <div className="code-row">
        <span className="code-variable">skills</span>: <span className="code-string">"React, Next.js"</span>
      </div>

      <div className="code-row">
        {"}"}
        <span className="typing-cursor"></span>
      </div>
    </div>
  </div>
                  {/* Developer character */}
                  <div className="developer-character">
                    <div className="character-hair" />

                    <div className="character-head">
                      <div className="character-ear left-ear" />
                      <div className="character-ear right-ear" />

                      <div className="character-eyes">
                        <span />
                        <span />
                      </div>

                      <div className="character-smile" />
                    </div>

                    <div className="character-neck" />

                    <div className="character-body">
                      <div className="character-shirt">
                        <span>G</span>
                      </div>
                    </div>

                    <div className="character-arm left-arm">
                      <div className="character-hand" />
                    </div>

                    <div className="character-arm right-arm">
                      <div className="character-hand" />
                    </div>
                  </div>

                  {/* Desk and keyboard */}
                  <div className="developer-desk">
                    <div className="keyboard">
                      {Array.from({ length: 9 }).map((_, index) => (
                        <span key={index} />
                      ))}
                    </div>

                    <div className="desk-front" />
                  </div>
                </div>

                {/* Card footer */}
                <div className="creative-card-footer">
                  <span>
                    <span className="status-dot" />
                    SYSTEM ONLINE
                  </span>
                </div>
              </motion.div>

              {/* Floating technology cards */}
              <motion.div
                className="floating-tech-card floating-react"
                animate={{ y: [0, -15, 0], rotate: [0, 7, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <span className="floating-react-icon">⚛</span>
                <span>React.js</span>
              </motion.div>

              <motion.div
                className="floating-tech-card floating-database"
                animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <Database size={25} />
                <span>Database</span>
              </motion.div>

              <motion.div
                className="floating-tech-card floating-code"
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
              >
                <Braces size={35} />
                <span>Clean Code</span>
              </motion.div>

              {/* Floating icons */}
              <motion.div
                className="floating-icon floating-sparkle"
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
              >
                <Sparkles size={50} />
              </motion.div>

              <motion.div
                className="floating-icon floating-terminal"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Terminal size={30} />
              </motion.div>

              <motion.div
                className="floating-icon floating-globe"
                animate={{ rotate: [0, 20, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <Globe size={25} />
              </motion.div>

              {/* Bottom label */}
              <motion.div
                className="creative-bottom-label"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Layers3 size={20} />

                <div>
                  <strong>Creative Developer</strong>
                  <span>Design · Develop · Deliver</span>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          className="hero-scroll"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={16} />
        </motion.a>

      </div>
    </section>
  );
}
