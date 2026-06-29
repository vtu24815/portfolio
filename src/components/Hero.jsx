import { Typewriter } from "react-simple-typewriter";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaReact,
  FaJava,
  FaPython,
  FaNodeJs,
  FaGraduationCap,
  FaCode,
  FaTrophy,
  FaStar,
} from "react-icons/fa";

import { SiLeetcode, SiMysql, SiMongodb } from "react-icons/si";
import { FiArrowRight } from "react-icons/fi";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="network-bg"></div>

      {/* LEFT SECTION */}

      <div className="hero-left">
        <p className="hello">Hello 👋, I'm</p>

        <h1>
          Syed <span>Tehazeeb</span>
        </h1>

        <h2>
          <Typewriter
            words={[
              "AI/ML Enthusiast",
              "Full Stack Developer",
              "Java Developer",
              "Machine Learning Enthusiast",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </h2>

        <p className="desc">
          Passionate Computer Science undergraduate specializing in Artificial
          Intelligence and Machine Learning, building impactful AI solutions,
          intelligent healthcare applications, and modern full-stack web
          platforms.
        </p>

        <div className="hero-actions">
          <a
  href={`${import.meta.env.BASE_URL}resume.pdf`}
  download
  className="primary-btn"
>
  Download Resume
</a>
          <a href="#contact" className="secondary-btn">
            Contact Me
            <FiArrowRight />
          </a>
        </div>

        {/* SOCIAL ICONS */}

        <div className="socials">
          <a
            href="https://github.com/vtu24815"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/syed-tehazeeb-12533a2a0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn />
          </a>

          <a href="mailto:tehazeebtara811@gmail.com">
            <FaEnvelope />
          </a>

          <a
            href="https://leetcode.com/u/Tehazeeb/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiLeetcode />
          </a>
        </div>
      </div>

      {/* RIGHT SECTION */}

      <div className="hero-right">
        <div className="orbit">
          <div className="profile-circle">
            <img
  src={`${import.meta.env.BASE_URL}profile.png`}
  alt="Syed Tehazeeb"
/>
          </div>

          <div className="tech-card react">
            <FaReact />
          </div>

          <div className="tech-card java">
            <FaJava />
          </div>

          <div className="tech-card python">
            <FaPython />
          </div>

          <div className="tech-card node">
            <FaNodeJs />
          </div>

          <div className="tech-card mysql">
            <SiMysql />
          </div>

          <div className="tech-card mongo">
            <SiMongodb />
          </div>
        </div>

        {/* STATS */}

        <div className="stat-row">
          <div className="stat-card">
            <FaGraduationCap />
            <h3>9.26</h3>
            <p>CGPA</p>
          </div>

          <div className="stat-card">
            <FaCode />
            <h3>20+</h3>
            <p>Technologies</p>
          </div>

          <div className="stat-card">
            <FaTrophy />
            <h3>4+</h3>
            <p>Certifications</p>
          </div>

          <div className="stat-card">
            <FaStar />
            <h3>IEEE</h3>
            <p>Student Member</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;