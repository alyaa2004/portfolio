import "./footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h3 className="logo">
          Alyaa<span>.</span>
        </h3>

        <nav>

          <a href="#about">About</a>

          <a href="#skills">Skills</a>

          <a href="#experience">Experience</a>

          <a href="#projects">Projects</a>

          <a href="#contact">Contact</a>

        </nav>

        <div className="footer-icons">

          <a
            href="https://github.com/alyaa2004"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:allylya470@gmail.com">
            <FaEnvelope />
          </a>

          <a href="#home" className="top">
            <FaArrowUp />
          </a>

        </div>

      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Alyaa Al Ali • All Rights Reserved
      </p>

    </footer>
  );
}