import React from "react";
import { motion } from "framer-motion";
import "./Projects.css";
import portfolioImg from "../assets/portfolio.png";

const projects = [
  {
    title: "Portfolio Website",
    tech: "REACT • FRAMER",
    image: portfolioImg
  },
  {
    title: "E-Commerce App",
    tech: "NODE • MONGODB",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=500"
  },
  {
    title: "Django Portal",
    tech: "PYTHON • DJANGO",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=500"
  },

];

export default function Projects() {
  return (
    <section id="projects" className="projects-luxury-wrap">
      <div className="container">
        <header className="projects-header">
          <motion.span 
            initial={{ opacity: 0, letterSpacing: "0px" }}
            whileInView={{ opacity: 1, letterSpacing: "6px" }}
            transition={{ duration: 1 }}
            className="pre-title"
          >
            SELECTED WORKS
          </motion.span>
          <h2 className="main-title">Crafting Digital <span className="tint">Products</span></h2>
        </header>

        <div className="projects-grid-premium">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              viewport={{ once: true }}
              className="project-card-luxury"
            >
              <div className="image-wrapper">
                <img src={project.image} alt={project.title} className="p-img" />
                <div className="luxury-overlay">
                   <div className="overlay-content">
                      <p>View Case Study</p>
                      <div className="arrow-icon">→</div>
                   </div>
                </div>
              </div>
              
              
              <div className="info-wrapper">
                <div className="tech-stack-row">
                    <span className="dot"></span>
                    <span className="p-tech-lux">{project.tech}</span>
                </div>
                <h3 className="p-name-lux">{project.title}</h3>
                <div className="card-line"></div>
              </div>
              
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}