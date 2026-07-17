import "./Skills.css";
import { motion } from "framer-motion";

import {
  FaHeadset,
  FaPlug,
  FaLayerGroup,
  FaCode,
  FaTools,
  FaComments,
} from "react-icons/fa";

const skills = [
  {
    id: 1,
    icon: <FaHeadset />,
    color: "cyan",
    title: "Technical Support & SaaS",
    description:
      "Software troubleshooting, incident investigation, root cause analysis, and customer-focused SaaS application support.",
    tags: ["Support", "SaaS", "RCA"],
  },

  {
    id: 2,
    icon: <FaPlug />,
    color: "purple",
    title: "API Integration & Testing",
    description:
      "REST API integration, Postman testing, software debugging, and functional testing to ensure system reliability.",
    tags: ["REST API", "Postman", "Testing"],
  },

  {
    id: 3,
    icon: <FaLayerGroup />,
    color: "pink",
    title: "Full-Stack Development",
    description:
      "React, Node.js, Express, MongoDB, Redux Toolkit, JWT Authentication and responsive UI development.",
    tags: ["React", "Node.js", "MongoDB"],
  },

  {
    id: 4,
    icon: <FaCode />,
    color: "orange",
    title: "Programming & Databases",
    description:
      "JavaScript, Python, SQL, HTML5, CSS3 and database management using MongoDB & MySQL.",
    tags: ["JavaScript", "Python", "SQL"],
  },

  {
    id: 5,
    icon: <FaTools />,
    color: "green",
    title: "DevOps & Collaboration",
    description:
      "Git, GitHub, VS Code, Vercel, Linux basics, Agile methodologies and teamwork.",
    tags: ["Git", "GitHub", "Vercel"],
  },

  {
    id: 6,
    icon: <FaComments />,
    color: "blue",
    title: "Documentation & Communication",
    description:
      "Technical documentation, troubleshooting guides, customer communication, Arabic & English.",
    tags: ["Documentation", "Communication", "English"],
  },
];

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <div className="section-title">
        <h2>
          My <span>Skills</span>
        </h2>

        <p>
          A comprehensive set of technical skills spanning software support,
          frontend development, backend systems, API integration, and
          collaboration.
        </p>

        <div className="line"></div>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            className={`skill-card ${skill.color}`}
            key={skill.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.12,
            }}
            viewport={{ once: true }}
          >
            <div className="icon-box">{skill.icon}</div>

            <h3>{skill.title}</h3>

            <p>{skill.description}</p>

            <div className="tags">
              {skill.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="card-line"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;