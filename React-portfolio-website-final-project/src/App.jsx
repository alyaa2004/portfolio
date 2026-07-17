import { useEffect, useState } from "react";

import Header from "./components/1-header/Header";
import Hero from "./components/2-hero/Hero";
import Contact from "./components/4-contact/Contact";
import Footer from "./components/5-footer/Footer";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";

function App() {
  const [showScrollBTN, setShowScrollBTN] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollBTN(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="up" className="container">
      <Header />

      <Hero />

      <div className="divider" />

      <About />

      <div className="divider" />

<Projects />


      <div className="divider" />
<Skills />

<div className="divider" />

<Experience />

<div className="divider" />

      <Contact />

      <div className="divider" />

      <Footer />

      <a
        href="#up"
        style={{
          opacity: showScrollBTN ? 1 : 0,
          transition: "0.4s",
        }}
      >
        <button className="icon-keyboard_arrow_up scroll2Top"></button>
      </a>
    </div>
  );
}

export default App;