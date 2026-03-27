import Lottie from "lottie-react";
import "./hero.css";
import devAnimation from "../../animation/dev.json";
import { useRef } from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const lottieRef = useRef();

  return (
    <section className="hero flex" id="about">
      <div className="left-section  ">
        <div className="parent-avatar flex">
          <motion.img
            initial={{ transform: "scale(0)" }}
            animate={{ transform: "scale(1.1)" }}
            transition={{ damping: 6, type: "spring", stiffness: 100 }}
            src="./me.png"
            className="avatar"
            alt=""
          />
          <div className="icon-verified"></div>
        </div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="title"
        >
         Software Engineer | AI-Driven Systems 
        </motion.h1>

        <p className="sub-title">
         I design and build intelligent software systems that automate processes, integrate services, and transform data into actionable decisions.

I focus on creating scalable, efficient, and production-ready solutions powered by modern software engineering and AI-assisted logic.

📍 Saudi Arabia | Open to Opportunities
        </p>

        <div className="all-icons flex">
          <a href="https://github.com/alyaa2004" target="_blank">
  <div className="icon icon-github"></div>
</a>

<a href="https://www.linkedin.com/in/alyaa-al-ali-51b4192b2" target="_blank">
  <div className="icon icon-linkedin"></div>
</a>
         </div> 
      </div>

      <div className="right-section animation ">
        <Lottie
          lottieRef={lottieRef}
          className=""
          onLoadedImages={() => {
            // @ts-ignore
            // https://lottiereact.com/
            lottieRef.current.setSpeed(0.5);
          }}
          animationData={devAnimation}
        />
      </div>
    </section>
  );
};

export default Hero;
