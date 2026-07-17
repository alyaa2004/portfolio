import "./About.css";
import { motion } from "framer-motion";

import {
  FaUserCheck,
  FaBriefcase,
  FaGraduationCap,
  FaCertificate,
  FaTools,
  FaLanguage,
  FaMapMarkerAlt,
} from "react-icons/fa";

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="section-title">
        <h2>
          About <span>Me</span>
        </h2>
        <div className="line"></div>
      </div>

      <div className="about-container">
        {/* Left Side */}
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-card">
            <p>
              I'm a <span>Software Engineering graduate</span> based in Saudi
              Arabia with a Bachelor of Science in Software Engineering from
              <strong> Greater Manchester University.</strong>
            </p>

            <p>
              I have practical experience in software development, API
              integration, technical support, software testing, and building
              modern web applications using React and JavaScript.
            </p>

            <div className="highlight-box">
              <p>
                I specialize in
                <span> API Integration</span>,
                <span> Software Testing</span>, and
                <span> Technical Documentation</span>.
              </p>

              <p>
                Passionate about building reliable software and delivering
                excellent user experiences.
              </p>
            </div>
          </div>

          <div className="mini-cards">
            <div className="mini-card">
              <FaGraduationCap className="icon" />

              <div>
                <h4>Education</h4>

                <p>B.Sc. Software Engineering</p>

                <span>Greater Manchester University</span>
              </div>
            </div>

            <div className="mini-card">
              <FaMapMarkerAlt className="icon" />

              <div>
                <h4>Location</h4>

                <p>Saudi Arabia</p>

                <span>Riyadh</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side */}

        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="quick-card">

            <h3>
              <FaUserCheck />
              Quick Facts
            </h3>

            <div className="fact">
              <FaBriefcase className="fact-icon" />

              <div>
                <small>EXPERIENCE</small>

                <h4>Software & AI Engineering Intern</h4>

                <span>2026 – Present</span>
              </div>
            </div>

            <div className="fact">
              <FaGraduationCap className="fact-icon" />

              <div>
                <small>EDUCATION</small>

                <h4>B.Sc. Software Engineering</h4>

                <span>Greater Manchester University</span>
              </div>
            </div>

            <div className="fact">
              <FaCertificate className="fact-icon" />

              <div>
                <small>CERTIFICATIONS</small>

                <h4>Frontend • REST APIs • Python</h4>

                <span>JavaScript • SQL</span>
              </div>
            </div>

            <div className="fact">
              <FaTools className="fact-icon" />

              <div>
                <small>CORE FOCUS</small>

                <h4>Frontend Development</h4>

                <span>React • Testing • APIs</span>
              </div>
            </div>

            <div className="fact">
              <FaLanguage className="fact-icon" />

              <div>
                <small>LANGUAGES</small>

                <h4>Arabic (Native)</h4>

                <span>English (Professional)</span>
              </div>
            </div>

            <div className="progress-area">
              <div className="progress-text">
                <span>Passion for Learning</span>

                <span>100%</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;