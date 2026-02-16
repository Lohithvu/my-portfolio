import React from "react";
import { motion } from "framer-motion";
import "./IntroLoader.css";

export default function IntroLoader() {
  const luxe = { ease: [0.16, 1, 0.3, 1] };

  return (
    <motion.div
      className="lux-intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: "blur(20px) brightness(1.2)",
        scale: 1.05,
      }}
      transition={{ duration: 1.1, ...luxe }}
    >
      <div className="lux-bg" />

      <div className="lux-center">
        <motion.h2
          className="lux-welcome"
          initial={{ opacity: 0, scale: 0.7, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          WELCOME
        </motion.h2>

        <motion.h1
          className="lux-name"
          initial={{ opacity: 0, letterSpacing: "40px" }}
          animate={{ opacity: 1, letterSpacing: "14px" }}
          transition={{ delay: 0.5, duration: 1.2 }}
        >
          LOHITH
        </motion.h1>

        <motion.p
          className="lux-role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.2 }}
        >
          FULLSTACK DEVELOPER
        </motion.p>

        <motion.div
          className="lux-line"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ delay: 1.4, duration: 2 }}
        />

        <motion.p
          className="lux-enter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2 }}
        >
          ENTERING PORTFOLIO...
        </motion.p>
      </div>
    </motion.div>
  );
}
