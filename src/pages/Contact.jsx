import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import EarthScene from "../components/EarthScene";

const ContactTile = ({ icon, label, value, color, link }) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, background: "rgba(255, 255, 255, 0.1)" }}
      className="contact-tile-3d"
    >
      <div className="tile-icon" style={{ color: color }}>
        <i className={icon}></i>
      </div>
      <div className="tile-info">
        <span>{label}</span>
        <p>{value}</p>
      </div>
    </motion.a>
  );
};

export default function Contact() {
  const form = useRef();
  const cardRef = useRef(null);
  const [status, setStatus] = useState("SEND MESSAGE");

  // 3D Tilt Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 20 };
  const xSpring = useSpring(mouseX, springConfig);
  const ySpring = useSpring(mouseY, springConfig);

  const rotateX = useTransform(ySpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // 🚀 Email Send Logic
  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("SENDING...");

    emailjs.sendForm(
      "service_57vkl3u",     // Unnoda Service ID (Verified from Screenshot)
      "template_uz9wp2a",    // Inga un Template ID-ah replace pannu macha
      form.current,
      "4zv9zQ38wYHQXpMlr"      // Inga un Account Public Key-ah replace pannu
    )
      .then(() => {
        setStatus("MESSAGE SENT!");
        form.current.reset();
        setTimeout(() => setStatus("SEND MESSAGE"), 3000);
      }, (error) => {
        console.log(error.text);
        setStatus("FAILED!");
        setTimeout(() => setStatus("SEND MESSAGE"), 3000);
      });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      id="contact"
      className="contact-3d-mega-wrapper"
    >
      <div className="contact-bg-earth">
        <EarthScene />
      </div>

      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />

      <div className="content-container">
        <header className="contact-header-lux">
          <h2 className="main-3d-title">Get In <span className="gradient-text">Touch</span></h2>
        </header>

        <div className="contact-main-grid">
          <motion.div variants={itemVariants} className="sidebar-tiles">
            <ContactTile icon="devicon-google-plain colored" label="Email" value="lohivu999@gmail.com" color="#ea4335" link="mailto:lohivu999@gmail.com" />
            <ContactTile icon="devicon-github-original" label="GitHub" value="View Projects" color="#fff" link="https://github.com/lohithvu" />
            <ContactTile icon="devicon-linkedin-plain colored" label="LinkedIn" value="Let's Connect" color="#0077b5" link="https://linkedin.com/lohithvu" />
          </motion.div>

          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="contact-terminal-3d"
            variants={itemVariants}
          >
            <div className="terminal-inner" style={{ transformStyle: "preserve-3d" }}>
              <div className="terminal-controls">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
                <span className="msg">Messages</span>
              </div>

              <form ref={form} className="contact-3d-form" onSubmit={sendEmail}>
                <div className="input-group-3d">
                  <input type="text" name="from_name" required placeholder=" " />
                  <label>Name</label>
                  <div className="input-line"></div>
                </div>

                <div className="input-group-3d">
                  <input type="email" name="user_email" required placeholder=" " />
                  <label>Your Email</label>
                  <div className="input-line"></div>
                </div>

                <div className="input-group-3d">
                  <textarea name="message" required placeholder=" " rows="4"></textarea>
                  <label>Messages</label>
                  <div className="input-line"></div>
                </div>

                <motion.button
                  type="submit"
                  className="luxury-liquid-button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="btn-content">{status} <i className="devicon-match-plain"></i></span>
                  <div className="liquid-glow"></div>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}