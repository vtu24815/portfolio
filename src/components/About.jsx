import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <h2 className="title">
        About <span className="gradient-text">Me</span>
      </h2>

      <div className="about-card card">
        <p>
          I am a Computer Science and Engineering undergraduate specializing in
          Artificial Intelligence and Machine Learning. I enjoy building
          AI-driven and full-stack applications that solve real-world problems
          in healthcare, accessibility, and productivity.
        </p>

        <p>
          My focus areas include Machine Learning, Java development, React,
          backend development, and intelligent software solutions.
        </p>

        <div className="stats">
          <div>
            <h3>9.26</h3>
            <span>CGPA</span>
          </div>

          <div>
            <h3>3+</h3>
            <span>Projects</span>
          </div>

          <div>
            <h3>4+</h3>
            <span>Certifications</span>
          </div>

          <div>
            <h3>IEEE</h3>
            <span>Student Member</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;