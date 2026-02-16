import React from "react";
import { motion } from "framer-motion";
import "./About.css";
import profileImg from "../assets/my-photo.jpg";
import EarthScene from "../components/EarthScene";

export default function About() {
  // 🎭 Luxury Reveal Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="about-master-container">
      {/* 🌍 100% FIXED BACKGROUND EARTH */}
      <div className="about-bg-earth">
        <EarthScene />
      </div>

      <section id="about" className="about-section">
        <div className="bg-noise"></div>
        <div className="ambient-glow-1"></div>

        <div className="container">
          <motion.div
            className="about-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {/* 📸 Animated Photo Wrapper */}
            <motion.div variants={itemVariants} className="about-image-wrapper">
              <div className="glass-frame">
                <motion.img
                  src={profileImg}
                  alt="Lohith Profile"
                  className="about-img"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="image-overlay"></div>
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="experience-badge"
              >
                <div className="badge-content">
                  <span className="exp-num">02</span>
                  <span className="exp-text">Years of<br />Experience</span>
                </div>
              </motion.div>
            </motion.div>

            {/* ✍️ Animated Content Section */}
            <div className="about-content">
              <motion.span variants={itemVariants} className="tagline">
                <span className="line"></span> LOHITH PROFILE
              </motion.span>

              <motion.h2 variants={itemVariants} className="display-text">
                Developing <span className="highlight-text">High-Impact</span> <br />
                Digital Solutions.
              </motion.h2>

              <motion.div variants={itemVariants} className="description-box">
                <p className="about-p">
                  I am a Full-Stack Developer specializing in building scalable web applications with a focus on <strong>performance</strong> and <strong>clean architecture</strong>.
                </p>
                <p className="about-p">
                  My goal is to transform complex business requirements into intuitive, reliable, and modern user experiences that drive results.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="about-stats">
                <div className="stat-item">
                  <span className="stat-label">PORTFOLIO</span>
                  <h4>20+ <span className="plus-sign">Projects</span></h4>
                </div>
                <div className="stat-item">
                  <span className="stat-label">STATUS</span>
                  <h4>100% <span className="plus-sign">Delivery</span></h4>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}