import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowDown, FaArrowRight } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import "./Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-container">
        {/* Left */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hello-badge"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="status-dot" aria-hidden="true" />
            <p className="hello">👋 Bonjour, je suis</p>
          </motion.div>

          <h1>
            Mehdi
            <span> El Moussaoui</span>
          </h1>

          <div className="role-row">
            <span className="role-rule" aria-hidden="true" />
            <h2>Développeur Web Full Stack</h2>
          </div>

          <p className="description">
            Je conçois des applications web modernes, responsives et
            performantes en utilisant React, Laravel, PostgreSQL et Docker.
            Passionné par la création d'interfaces soignées et de solutions
            backend évolutives.
          </p>

          <div className="hero-actions-row">
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                <span>Voir mes projets</span>
                <FaArrowRight className="btn-arrow" />
              </a>

              {/* <a
                href="/cv.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Télécharger le CV
              </a> */}
            </div>

            <div className="socials">
              <a
                href="https://github.com/elmoussaoui4"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/mehdi-el-moussaoui-91814933a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a href="mailto:elmoussaouimehdi23@gmail.com" aria-label="Email">
                <HiOutlineMail />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-stage">
            <div className="portrait-offset-block" aria-hidden="true" />
            <div className="portrait-frame">
              <span className="crop-mark crop-tl" aria-hidden="true" />
              <span className="crop-mark crop-tr" aria-hidden="true" />
              <span className="crop-mark crop-bl" aria-hidden="true" />
              <span className="crop-mark crop-br" aria-hidden="true" />
              <img src="/Photo_1.jpg" alt="Profil" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll"
        aria-label="Défiler vers le bas"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <FaArrowDown />
      </motion.a>
    </section>
  );
};

export default Hero;
