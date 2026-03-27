import { useEffect, useState } from "react";
import "./header.css";

const Header = () => {
  const [showModal, setshowModal] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("currentMode") ?? "dark"
  );
  const [active, setActive] = useState("about");
  const [showHeader, setShowHeader] = useState(true);

  let lastScroll = 0;

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.remove("dark");
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
      document.body.classList.add("dark");
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScroll) {
        setShowHeader(false); // ينزل = يخفي
      } else {
        setShowHeader(true); // يطلع = يظهر
      }
      lastScroll = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActive(id);
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    setshowModal(false);
  };

  return (
  <header className={`flex header ${showHeader ? "show" : "hide"}`}>
   
    
    <button
      onClick={() => setshowModal(true)}
      className="menu icon-menu flex"
    ></button>

    <div />

      {/* Nav */}
      <nav>
        <ul className="flex">
          <li>
            <a
              className={active === "about" ? "active" : ""}
              onClick={() => scrollToSection("about")}
            >
              About
            </a>
          </li>

          <li>
            <a
              className={active === "projects" ? "active" : ""}
              onClick={() => scrollToSection("projects")}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              className={active === "contact" ? "active" : ""}
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Theme */}
      <button
        onClick={() => {
          const newTheme = theme === "dark" ? "light" : "dark";
          localStorage.setItem("currentMode", newTheme);
          setTheme(newTheme);
        }}
        className="mode flex"
      >
        {theme === "dark" ? (
          <span className="icon-moon-o"></span>
        ) : (
          <span className="icon-sun"></span>
        )}
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed">
          <ul className="modal">
            <li>
              <button
                className="icon-close"
                onClick={() => setshowModal(false)}
              />
            </li>

            <li>
              <a onClick={() => scrollToSection("about")}>About</a>
            </li>

            <li>
              <a onClick={() => scrollToSection("projects")}>Projects</a>
            </li>

            <li>
              <a onClick={() => scrollToSection("contact")}>Contact</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;