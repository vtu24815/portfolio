import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="title">
        Contact <span className="gradient-text">Me</span>
      </h2>

      <div className="contact-card card">
        <p>Have an opportunity, collaboration, or project idea?</p>
        <h3>Let’s build something meaningful together.</h3>

        <div className="contact-links">
          <a href="mailto:tehazeebtara811@gmail.com">
            <FaEnvelope /> Email
          </a>

          <a href="https://github.com/vtu24815" target="_blank">
            <FaGithub /> GitHub
          </a>

          <a href="#" target="_blank">
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;