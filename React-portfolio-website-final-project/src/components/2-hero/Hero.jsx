import "./Hero.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* Background Shapes */}
      <div className="hero-bg">
        <span className="blur blur1"></span>
        <span className="blur blur2"></span>
        <span className="grid"></span>
      </div>

      <div className="hero-container">

        {/* ================= LEFT ================= */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          {/* Badge */}

          <div className="hero-badge">
            <span className="circle"></span>
            Available for Opportunities
          </div>

          {/* Heading */}

          <h1 className="hero-title">

            Hi, I'm

            <span> Alyaa Al Ali</span>

          </h1>

          {/* Typing */}

          <TypeAnimation
            sequence={[
              "Software Engineer",
              2000,
              "Frontend Developer",
              2000,
              "Technical Support",
              2000,
              "Backend Developer",
              2000,
              "API Integration",
              2000,
            ]}
            wrapper="h2"
            speed={60}
            repeat={Infinity}
            className="typing"
          />

          {/* Description */}

          <p className="hero-text">
Passionate Software Engineering graduate dedicated to building reliable, user-focused software solutions. Eager to learn, 
solve real-world problems, and contribute to innovative technology projects.

          </p>

          {/* Buttons */}

   {/* Buttons */}

<div className="hero-buttons">



  {/* يظهر في جميع الأجهزة */}
  <a href="#contact" className="btn-secondary">
    <FaEnvelope />
    Contact Me
  </a>

</div>
          {/* Social */}

          <div className="hero-social">

            <a
              href="https://github.com/alyaa2004"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/alyaa-al-ali-51b4192b2"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a href="#projects">

              <FaArrowRight />

            </a>

          </div>
                 {/* End Left Section */}
        </motion.div>

        {/* ================= RIGHT ================= */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Glow Effects */}
          <div className="glow glow-one"></div>
          <div className="glow glow-two"></div>

          {/* Glass Card */}
          <div className="hero-card">

            {/* Profile Image */}
            <div className="hero-image">
           
              <img src={`${import.meta.env.BASE_URL}images/me.png`} alt="Alyaa" />
              
            
            </div>

            {/* Floating Technologies */}

            <div className="floating react">
              ⚛ React
            </div>

            <div className="floating js">
              🟨 JavaScript
            </div>

            <div className="floating api">
              🔗 REST API
            </div>

            <div className="floating git">
              🐙 GitHub
            </div>

            <div className="floating testing">
              ✅ Testing
            </div>

          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}

      <div className="scroll-down">

        <span></span>

      </div>

    </section>
  );
};

export default Hero;   