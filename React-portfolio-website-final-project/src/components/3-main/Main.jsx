import { useState } from "react";
import "./main.css";
import { myProjects } from "./myProjects";
import { AnimatePresence, motion } from "framer-motion";

const Main = () => {
  const [currentActive, setcurrentActive] = useState("all");
  const [arr, setArr] = useState(myProjects);

  // فلترة نظيفة وبسيطة
  const handleClick = (category) => {
    setcurrentActive(category);

    if (category === "all") {
      setArr(myProjects);
    } else {
      setArr(myProjects.filter(item => item.category.includes(category)));
    }
  };

  return (
    <main className="flex">
      {/* الأزرار */}
      <section className="flex left-section " id="projects">
        <button
          onClick={() => handleClick("all")}
          className={currentActive === "all" ? "active" : null}
        >
          All Projects
        </button>

        <button
          onClick={() => handleClick("fullstack")}
          className={currentActive === "fullstack" ? "active" : null}
        >
          Full-Stack
        </button>

        <button
          onClick={() => handleClick("frontend")}
          className={currentActive === "frontend" ? "active" : null}
        >
          Frontend
        </button>

        <button
          onClick={() => handleClick("backend")}
          className={currentActive === "backend" ? "active" : null}
        >
          Backend & APIs
        </button>

        <button
          onClick={() => handleClick("automation")}
          className={currentActive === "automation" ? "active" : null}
        >
          Automation
        </button>
      </section>

      {/* المشاريع */}
      <section className="flex right-section">
        <AnimatePresence>
          {arr.map((item) => {
            return (
              <motion.article
                layout
                initial={{ transform: "scale(0.4)" }}
                animate={{ transform: "scale(1)" }}
                transition={{ type: "spring", damping: 8, stiffness: 50 }}
                key={item.projectTitle}
                className="card"
              >
                {/* صورة المشروع */}
                <img
                  width={266}
                  src={item.imgPath}
                  alt={item.projectTitle}
                />

                <div style={{ width: "266px" }} className="box">
                  <h1 className="title">{item.projectTitle}</h1>

                  <p className="sub-title">{item.description}</p>

                  <div className="flex icons">
                    <div style={{ gap: "10px" }} className="flex">
                      {/* GitHub */}
                      <a
                        href="https://github.com/alyaa2004"
                        target="_blank"
                        className="icon-github"
                      ></a>

                      {/* Demo */}
                      <a
                        href={item.demoLink}
                        target="_blank"
                        className="icon-link"
                      ></a>
                    </div>

                    {/* زر more */}
                    <a
                      className="link flex"
                      href={item.demoLink}
                      target="_blank"
                    >
                      more
                      <span
                        style={{ alignSelf: "end" }}
                        className="icon-arrow-right"
                      ></span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </section>
    </main>
  );
};

export default Main;