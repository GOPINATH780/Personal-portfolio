
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Personal portfolio",
    category: "Website",
    description: "Designed and developed a modern, responsive personal portfolio website.",
    tech: ["React.js", "TypeScript", "Node.js"],
    image: "/images/portfolio.png",
  },
  {
    number: "02",
    title: "FitFlex",
    category: "Fitness Web Application",
    description: "Developed a responsive fitness application featuring exercise discovery and categorized workouts.",
    tech: ["React.js", "JavaScript", "Tailwind CSS"],
    liveLink: "https://fitflexapps.netlify.app",
    image: "/images/fitflex.png",
  },
  {
    number: "03",
    title: "RoyalBites",
    category: "Food Order Application",
    description: "Developed a food delivery application with user authentication, menu browsing, cart management, and order processing.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    liveLink: "https://royal-bites-app.netlify.app/",
    image: "/images/Royalbites.png",
  },
];

export default function Projects() {
  return (
    <section className="section-padding" id="projects">
      <div className="container">
        <div className="section-heading">
          <span>SELECTED WORK</span>
          <h2>Things I've <span>Built.</span></h2>
          <p>A collection of my development projects.</p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <motion.div
              className="col-lg-4"
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <motion.a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel project-card"
                style={{
                  display: "block",
                  height: "100%",
                  color: "inherit",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
             
<div
  className="project-visual"
  style={{
    position: "relative",
    overflow: "hidden",
    padding: 0,
  }}
>
  <img
    src={project.image}
    alt={`${project.title} preview`}
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    }}
  />

  <span style={{ position: "relative", zIndex: 2 }}>
    {project.number}
  </span>

  <ArrowUpRight
    size={24}
    style={{ position: "relative", zIndex: 2 }}
  />
</div>


                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="skill-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
