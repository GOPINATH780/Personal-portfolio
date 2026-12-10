
"use client";

import { motion } from "framer-motion";

import {
  FaJs,
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaDatabase,
  FaCode,
} from "react-icons/fa";

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPostman,
} from "react-icons/si";

const skills = [
  { name: "JavaScript", icon: FaJs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Java", icon: FaJava },
  { name: "React.js", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "Bootstrap", icon: FaBootstrap },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express.js", icon: SiExpress },
  { name: "REST APIs", icon: FaDatabase },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "VS Code", icon: FaCode },
  { name: "Postman", icon: SiPostman },
  { name: "Docker", icon: FaDocker },
];


export default function Skills() {
  return (
    <section className="section-padding skills-section" id="skills">
      <div className="container">
        <div className="section-heading">
          <span>MY SKILLS</span>
          <h2>
            My Technical <span>Toolkit.</span>
          </h2>
          <p>Technologies I use to bring ideas to life.</p>
        </div>

        <div className="floating-skills-area">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                className="floating-skill"
                initial={{ opacity: 0, scale: 0.5, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.06,
                  duration: 0.5,
                }}
                animate={{
                  y: [0, -12, 0],
                  transition: {
                    duration: 3 + (index % 3),
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{
                  scale: 1.12,
                  y: -8,
                }}
              >
                <Icon className="floating-skill-icon" />
                <span>{skill.name}</span>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="core-skills"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
        </motion.div>
      </div>
    </section>
  );
}

