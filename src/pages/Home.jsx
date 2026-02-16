import { motion } from "framer-motion";
import Projects from "../components/Projects";
import Footer from "../components/Footer";
import EarthScene from "../components/EarthScene";
// Icons
import ReactIcon from "../assets/icons/react.svg";
import JsIcon from "../assets/icons/js.svg";
import TsIcon from "../assets/icons/ts.svg";
import NodeIcon from "../assets/icons/node.svg";
import GitIcon from "../assets/icons/github.svg";
import HtmlIcon from "../assets/icons/html.svg";
import CssIcon from "../assets/icons/css.svg";

import "../App.css";

export default function Home() {
    // Premium Smooth Curve
    const smoothTransition = {
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1], // Luxury "Out-Expo" curve
    };

    return (
        <main className="portfolio-content home-page">
            <section className="hero">
                <div className="hero-inner">
                    <motion.div
                        className="hero-left"
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={smoothTransition}
                    >
                        <div className="hero-badge"><span>✮⋆˙Fullstack Developer Portfolio</span></div>
                        <h1 className="hero-title">Elevating <span>Digital</span><br /> Experiences</h1>
                        <p className="hero-subtitle-cursive">Crafting seamless code and aesthetic designs</p>
                        <a href="#projects"><button className="luxury-btn">Learn More!</button></a>
                    </motion.div>

                    <motion.div
                        className="hero-right"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ ...smoothTransition, delay: 0.2 }}
                    >
                        <div className="orbit-grid-luxury">
                            <div className="grid-line line-outer"></div>
                            <div className="grid-line line-inner"></div>
                            <div className="lohi">
                                <div className="react-center-glow">
                                    <img src={ReactIcon} width="70" alt="react" />
                                </div>
                            </div>

                            <div className="outer-wrapper">
                                <div className="orbit-item pos-html"><img src={HtmlIcon} alt="html" /></div>
                                <div className="orbit-item pos-css"><img src={CssIcon} alt="css" /></div>
                                <div className="orbit-item pos-node"><img src={NodeIcon} alt="node" /></div>
                                <div className="orbit-item pos-git"><img src={GitIcon} alt="git" /></div>
                            </div>

                            <div className="inner-wrapper">
                                <div className="orbit-item pos-js"><img src={JsIcon} alt="js" /></div>
                                <div className="orbit-item pos-ts"><img src={TsIcon} alt="ts" /></div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <h2 className="code-large">CODE</h2>
            </section>
            
            <EarthScene />
            <Projects />
            <Footer />
        </main>
    );
}