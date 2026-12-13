"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code, Lightbulb, Rocket } from "lucide-react";

export default function About() {
  const items = [
    {
      icon: <Code />,
      title: "Development",
      text: "Building responsive and functional web applications.",
    },
    {
      icon: <Lightbulb />,
      title: "Problem Solving",
      text: "Turning complex problems into simple solutions.",
    },
    {
      icon: <Rocket />,
      title: "Continuous Learning",
      text: "Exploring modern technologies and improving every day.",
    },
  ];

  return (
    <section className="section-padding" id="about">
      <div className="container">
        <div className="section-heading">
          <span> ABOUT ME</span>
          <h2>More Than Just <span>Code.</span></h2>
          <p>A little introduction about my journey and passion.</p>
        </div>

        <div className="row g-4">
          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-panel about-main">
              <div className="about-number">01</div>
              <h3>Curious Mind. Creative Builder.</h3>
              <p>
                I am passionate about software development and creating
                digital products that combine functionality with elegant
                design.
              </p>
              <p>
                I enjoy learning new technologies, developing applications
                and finding better ways to solve real-world problems.
              </p>
              <a href="#contact" className="text-link">
                Let's work together <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          <div className="col-lg-7">
            <div className="row g-3 h-100">
              {items.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="col-md-12"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className="glass-panel about-feature">
                    <div className="feature-icon">{item.icon}</div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}