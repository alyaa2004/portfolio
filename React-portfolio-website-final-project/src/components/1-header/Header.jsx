import "./Header.css";
import { useState } from "react";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";

const Header = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="header">

      <div className="logo">
        Alyaa<span>.</span>
      </div>

      <nav className={open ? "nav active" : "nav"}>

        <a href="#home" onClick={closeMenu}>
          Home
        </a>

        <a href="#about" onClick={closeMenu}>
          About
        </a>

        <a href="#experience" onClick={closeMenu}>
          Experience
        </a>

        <a href="#skills" onClick={closeMenu}>
          Skills
        </a>

        <a href="#projects" onClick={closeMenu}>
          Projects
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

      </nav>

      <div className="header-right">

<a
  href={`${import.meta.env.BASE_URL}Alyaa-Software Engineering.docx`}
  download="Alyaa-Software Engineering.docx"
  className="btn-primary resume-btn"
>
  <FaDownload />
  Download Resume
</a>
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

      </div>

    </header>
  );
};

export default Header;