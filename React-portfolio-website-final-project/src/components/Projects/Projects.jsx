import "./Projects.css";
import { motion } from "framer-motion";

import {
  FaCode,
  FaShoppingCart,
  FaDonate,
  FaHotel,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    id: 1,
    icon: <FaShoppingCart />,
    color: "cyan",
    title: "Modern Store – Full-Stack E-commerce",
    description:
      "Modern MERN e-commerce platform with authentication, shopping cart, responsive design, and MongoDB database.",

    tags: ["React.js", "Node.js", "MongoDB", "JWT"],

    demo: "https://modern-store-gamma.vercel.app/",
    github: "https://github.com/alyaa2004/modern-store",
  },

  {
    id: 2,
    icon: <FaDonate />,
    color: "orange",

    title: "Electronic Donation System",

    description:
      "Donation management platform with role-based access, request tracking, dashboard, and secure authentication.",

    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],

    demo: "#",
    github: "#",
  },

  {
    id: 3,
    icon: <FaHotel />,
    color: "blue",

    title: "Search For Me – Tourism & Hotel Booking",

    description:
      "Responsive tourism and hotel reservation website with destination search and booking management.",

    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],

    demo: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section className="projects section" id="projects">
      <div className="section-title">

        <div className="badge">

          <FaCode />

          <span>Featured Work</span>

        </div>

        <h2>
          My <span>Projects</span>
        </h2>

        <p>
          A showcase of my software engineering projects, from full-stack web
          applications to automation workflows.
        </p>

        <div className="line"></div>
      </div>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <motion.div
            key={project.id}
            className={`project-card ${project.color}`}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
          >

            <div className="project-top">

              <div className="project-icon">
                {project.icon}
              </div>

            </div>

            <div className="project-body">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tags">

                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}

              </div>

              <div className="project-links">

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="demo-btn"
                >
                  <FaExternalLinkAlt />

                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github-btn"
                >
                  <FaGithub />

                  Code
                </a>

              </div>

            </div>

          </motion.div>

        ))}

      </div>
    </section>
  );
};

export default Projects;