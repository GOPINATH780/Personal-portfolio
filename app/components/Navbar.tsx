
"use client";

import { motion, useAnimationControls } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  const navControls = useAnimationControls();
  const contentControls = useAnimationControls();

  // Find the developer monitor and position the navbar there
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const screen = document.querySelector(".developer-screen");

      if (!screen) {
        console.error("Could not find .developer-screen");
        return;
      }

      const rect = screen.getBoundingClientRect();

      navControls.set({
        position: "fixed",
        left: rect.left + rect.width / 2,
        top: rect.top + rect.height / 2,
        x: "-50%",
        y: "-50%",
        width: 22,
        height: 12,
        borderRadius: 7,
        opacity: 1,
      });

      setReady(true);
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [navControls]);

  // Expand directly from the monitor without moving to the top
  useEffect(() => {
    if (!ready) return;

    let cancelled = false;

    async function startAnimation() {
      await navControls.start({
        width: "min(1100px, calc(100vw - 40px))",
        height: 70,
        borderRadius: 22,
        transition: {
          duration: 1.1,
          ease: [0.22, 1, 0.36, 1],
        },
      });

      if (cancelled) return;

      await contentControls.start({
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          ease: "easeOut",
        },
      });
    }

    startAnimation();

    return () => {
      cancelled = true;
    };
  }, [ready, navControls, contentControls]);

  if (!ready) return null;

  return (
    <motion.nav
      className="navbar-glass navbar-emerging"
      initial={false}
      animate={navControls}
    >
      <motion.div
        className="navbar-inner"
        initial={{ opacity: 0, y: 8 }}
        animate={contentControls}
      >
        <a href="#home" className="brand">
          Portfolio
        </a>

        <div className={`nav-links ${open ? "show" : ""}`}>
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk
        </a>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </motion.div>
    </motion.nav>
  );
}
