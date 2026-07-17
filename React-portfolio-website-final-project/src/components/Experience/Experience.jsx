import "./Experience.css";
import { motion } from "framer-motion";

import {
  FaBriefcase,
  FaCalendarAlt,
  FaCheckCircle,
  FaBuilding,
} from "react-icons/fa";

const experiences = [
  {
    id: 1,
    side: "left",
    color: "cyan",
    title: "Software & AI Engineering Intern",
    company: "Turquoic Consulting FZC",
    date: "January 2026 – Present",
    skills: [
      "API Integration",
      "Testing",
      "Documentation",
      "Cross-functional",
    ],
    points: [
      "Investigated and resolved software issues during workflow implementation and system integration.",
      "Supported REST API integrations and validated successful communication between backend services.",
      "Performed functional testing before deployment to ensure software quality and stability.",
      "Diagnosed application behavior and collaborated with developers to resolve technical issues.",
      "Produced technical documentation and troubleshooting guides.",
      "Worked closely with cross-functional teams.",
      "Assisted in analyzing structured datasets to support business operations.",
    ],
  },

  {
    id: 2,
    side: "right",
    color: "purple",
    title: "Software Engineering Trainee",
    company: "ABC Horizon Academy",
    date: "2022 – 2024",
    skills: [
      "Testing",
      "Debugging",
      "Documentation",
      "Agile",
    ],
    points: [
      "Participated in software testing, debugging, and application validation.",
      "Assisted in identifying software defects and verifying issue resolution.",
      "Prepared technical documentation for software modules.",
      "Collaborated within Agile teams during software development projects.",
      "Strengthened frontend development using HTML, CSS, JavaScript and React.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="experience section" id="experience">
      {/* ================= TITLE ================= */}

      <div className="section-title">

        <div className="experience-badge">
          <FaBriefcase />
          Career Journey
        </div>

        <h2>
          Professional <span>Experience</span>
        </h2>

        <p>
          My hands-on experience in software engineering,
          from internships to real-world projects.
        </p>

        <div className="line"></div>

      </div>

      {/* ================= TIMELINE ================= */}

      <div className="timeline">

        {experiences.map((item, index) => (

          <motion.div
            key={item.id}
            className={`timeline-item ${item.side}`}
            initial={{
              opacity: 0,
              x: item.side === "left" ? -80 : 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: .7,
              delay: index * .2,
            }}
          >

            <div className="timeline-dot"></div>

            <div className="experience-card">

              <div className={`card-icon ${item.color}`}>
                <FaBriefcase />
              </div>

              <h3>{item.title}</h3>

              <h4>
                <FaBuilding />
                {item.company}
              </h4>

              <div className="date">
                <FaCalendarAlt />
                {item.date}
              </div>

              <ul>

                {item.points.map((point, i) => (

                  <li key={i}>

                    <FaCheckCircle />

                    {point}

                  </li>

                ))}

              </ul>

              <div className="tags">

                {item.skills.map((skill) => (

                  <span key={skill}>
                    {skill}
                  </span>

                ))}

              </div>

              <div className="card-line"></div>

            </div>

          </motion.div>

        ))}

      </div>
    </section>
  );
};

export default Experience;