import React from "react";
import "./footer.css";
const Footer = () => {
  return (
    <footer className="flex">
      <ul className="flex">
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        
       
      </ul>

      <p><footer style={{ marginTop: "2rem", textAlign: "center", color: "#888", fontSize: "0.9rem" }}>
  © {new Date().getFullYear()} Alyaa Al Ali. All rights reserved.
</footer></p>
    </footer>
  );
};

export default Footer;
