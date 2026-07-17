import "./Contact.css";
import { motion } from "framer-motion";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

import {
  FaClock,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaDownload,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_v1y39mo",
        "template_9dqp4d9",
        form.current,
        "kuggR0mTcM3ci08_R"
      )
      .then(() => {
        alert("✅ Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.log(error);
        alert("❌ Failed to send message.");
      });
  };

  return (
    <section className="contact section" id="contact">
      {/* ================= TITLE ================= */}

      <div className="section-title">
        <div className="contact-badge">
          <span className="dot"></span>
          Available for Opportunities
        </div>

        <h2>
          Let's <span>Connect</span>
        </h2>

        <p>
          Have a question, opportunity, or just want to say hello?
          I'd love to hear from you!
        </p>

        <div className="line"></div>
      </div>

      {/* ================= CONTENT ================= */}

      <div className="contact-container">

        {/* LEFT */}

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <div className="info-card">
            <div className="icon cyan">
              <FaClock />
            </div>

            <div>
              <small>Response Time</small>
              <h4>Usually within 24 hours</h4>
            </div>
          </div>

          <div className="about-contact">
            <p>
              I'm currently open to
              <span> internship, graduate, and full-time opportunities </span>
              in software engineering, technical support,
              frontend development, and related technology roles.
            </p>
          </div>

          <div className="info-card">
            <div className="icon cyan">
              <FaEnvelope />
            </div>

            <div>
              <small>Email</small>
              <h4>allylya470@gmail.com</h4>
            </div>
          </div>

          <div className="info-card">
            <div className="icon purple">
              <FaPhoneAlt />
            </div>

            <div>
              <small>Phone</small>
              <h4>+966 53 619 9273</h4>
            </div>
          </div>

          <div className="info-card">
            <div className="icon orange">
              <FaMapMarkerAlt />
            </div>

            <div>
              <small>Location</small>
              <h4>Saudi Arabia</h4>
            </div>
          </div>

          <a
            href={`${import.meta.env.BASE_URL}Alyaa-Software Engineering.docx`}
            download="Alyaa-Software Engineering.docx"
            className="btn-primary"
          >
            <FaDownload />
            Download Resume
          </a>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="contact-form"
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3>
            <FaPaperPlane />
            Send a Message
          </h3>

          <form ref={form} onSubmit={sendEmail}>

            <label>Your Name</label>

            <input
              type="text"
              name="user_name"
              placeholder="Enter your full name"
              required
            />

            <label>Your Email</label>

            <input
              type="email"
              name="user_email"
              placeholder="Enter your email address"
              required
            />

            <label>Message</label>

            <textarea
              name="message"
              rows="7"
              placeholder="Tell me about your project, opportunity, or anything else..."
              required
            ></textarea>

            <button type="submit">
              <FaPaperPlane />
              Send Message
            </button>

          </form>

          <small>
            Your information will only be used to respond to your message.
          </small>

        </motion.div>

      </div>
    </section>
  );
};

export default Contact;