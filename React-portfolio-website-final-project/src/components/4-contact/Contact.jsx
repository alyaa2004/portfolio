import "./contact.css";
import { useForm, ValidationError } from "@formspree/react";
import Lottie from "lottie-react";
import doneAnimation from "../../animation/done.json";
import contactAnimation from "../../animation/contact.json";

const Contact = () => {
  const [state, handleSubmit] = useForm("xzdkpljk");

  return (
    <section className="contact-us"  id="contact"> 
      <h1 className="title">
        <span className="icon-envelope"></span>
        Contact Me
      </h1>

      <p className="sub-title">
        I’m currently open to opportunities in software engineering, especially
        roles involving intelligent systems, automation, and scalable applications.
      </p>

      <div className="flex" style={{ justifyContent: "space-between" }}>
        
        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="flex">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              name="name"
              id="name"
              required
              autoComplete="off"
              placeholder="Enter your full name"
            />
            <ValidationError
              prefix="Name"
              field="name"
              errors={state.errors}
            />
          </div>

          {/* Email */}
          <div className="flex" style={{ marginTop: "20px" }}>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              id="email"
              required
              autoComplete="off"
              placeholder="your@email.com"
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>

          {/* Subject */}
          <div className="flex" style={{ marginTop: "20px" }}>
            <label htmlFor="subject">Subject:</label>
            <input
              type="text"
              name="subject"
              id="subject"
              required
              placeholder="Subject (e.g., Job Opportunity, Collaboration)"
            />
            <ValidationError
              prefix="Subject"
              field="subject"
              errors={state.errors}
            />
          </div>

          {/* Message */}
          <div className="flex" style={{ marginTop: "20px" }}>
            <label htmlFor="message">Message:</label>
            <textarea
              name="message"
              id="message"
              required
              placeholder="Write your message..."
            ></textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={state.submitting}
            className="submit"
            style={{ marginTop: "25px" }}
          >
            {state.submitting ? "Sending..." : "Send Message"}
          </button>

          {/* Success Message */}
          {state.succeeded && (
            <p
              className="flex"
              style={{
                fontSize: "18px",
                marginTop: "1.7rem",
                alignItems: "center",
              }}
            >
              <Lottie
                loop={false}
                style={{ height: 35, marginRight: "10px" }}
                animationData={doneAnimation}
              />
              Your message has been sent successfully 👌
            </p>
          )}

          {/* Error Message */}
          {state.errors && state.errors.
// @ts-ignore
          length > 0 && (
            <p style={{ color: "red", marginTop: "15px" }}>
              Something went wrong, please try again ❌
            </p>
          )}
        </form>

        {/* Animation */}
        <div className="animation">
          <Lottie
            className="contact-animation"
            style={{ height: 355 }}
            animationData={contactAnimation}
          />
        </div>

      </div>
    </section>
  );
};

export default Contact;