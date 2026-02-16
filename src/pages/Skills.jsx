import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useState, useEffect } from "react";
import "./Skills.css";
import EarthScene from "../components/EarthScene";
import ParticlesBackground from "../components/ParticlesBackground";

const skills = [
  { name: "HTML5 / CSS3", level: "Web Standards", icon: "devicon-html5-plain colored" },
  { name: "JavaScript", level: "Core Logic", icon: "devicon-javascript-plain colored" },
  { name: "React.js", level: "Frontend", icon: "devicon-react-original colored" },
  { name: "Node.js", level: "Runtime", icon: "devicon-nodejs-plain colored" },
  { name: "Django / Python", level: "Backend", icon: "devicon-django-plain colored" },
  { name: "PostgreSQL", level: "Database", icon: "devicon-postgresql-plain colored" },
  { name: "Git & GitHub", level: "Version Control", icon: "devicon-github-original colored" },
  { name: "Tailwind CSS", level: "Styling", icon: "devicon-tailwindcss-original colored" },
];

const Advanced3DCard = ({ skill, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], isMobile ? ["-5deg", "5deg"] : ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], isMobile ? ["-5deg", "5deg"] : ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="card-3d-container"
    >
      <div className="card-3d-base">
        <div className="card-3d-icon">
          <i className={skill.icon}></i>
        </div>
        <div className="card-3d-content">
          <span className="card-3d-tag">{skill.level}</span>
          <h3 className="card-3d-title">{skill.name}</h3>
        </div>
      </div>
    </motion.div>
  );
};

export default function Skills() {
  return (
    <section id="skills" className="skills-3d-section">
      <EarthScene />
      <ParticlesBackground />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />

      <div className="container">
        <header className="skills-3d-header">
          <div className="pro-badge">TECHNICAL STACK</div>
          <h2 className="title-3d">Powering <span className="stroke-text">Innovation</span></h2>
        </header>

        <div className="grid-3d">
          {skills.map((skill, index) => (
            <Advanced3DCard key={index} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}