import { motion } from "framer-motion";
import "./Footer.css";
import ParticlesBackground from "../components/ParticlesBackground";
import { Link } from "react-router-dom";



export default function Footer() {
    return (

        <motion.footer
            className="footer"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
        >
            <ParticlesBackground />
            <div className="footer-inner">

                {/* LEFT */}
                <div className="footer-left">
                    <div className="footer-logo">
                        <span className="logo-box">L</span>
                        <span className="logo-text">Lohith VU</span>
                    </div>

                    <p className="footer-desc">
                        Designing modern, high-performance web experiences with
                        premium UI & smooth animations.
                    </p>
                </div>

                {/* CENTER */}
                <div className="footer-center">
                    <h4>Quick Links</h4>

                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/skills">Skills</Link></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>


                </div>

                {/* RIGHT */}
                <div className="footer-right">
                    <h4>Connect</h4>

                    <div className="footer-icons">

                        {/* Instagram */}
                        <a href="https://instagram.com/lohi_vu" aria-label="Instagram">
                            <svg viewBox="0 0 24 24">
                                <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10z" />
                            </svg>
                        </a>

                        {/* Facebook */}
                        <a href="https://facebook.com/RootWTOH" aria-label="Facebook">
                            <svg viewBox="0 0 24 24">
                                <path d="M13 3h4v4h-4v3h4v4h-4v7h-4v-7H7v-4h2V7a4 4 0 014-4z" />
                            </svg>
                        </a>

                        {/* LinkedIn */}
                        <a href="https://linkedin.com/in/LOHITHVU" aria-label="LinkedIn">
                            <svg viewBox="0 0 24 24">
                                <path d="M4 3a2 2 0 110 4 2 2 0 010-4zm-1 6h4v12H3V9zm6 0h4v2h.1c.6-1 2-2 4-2 4 0 5 3 5 7v5h-4v-5c0-2-.1-4-3-4s-3 2-3 4v5H9V9z" />
                            </svg>
                        </a>

                        {/* WhatsApp */}
                        <a href="https://wa.me/919345226185" aria-label="WhatsApp">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2a10 10 0 00-8.7 15L2 22l5-1.3A10 10 0 1012 2z" />
                            </svg>
                        </a>

                    </div>



                </div>

            </div>

            {/* BOTTOM */}
            <div className="footer-bottom">
                © {new Date().getFullYear()} Lohith. All rights reserved.
            </div>
        </motion.footer>
    );
}
