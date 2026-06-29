import "./Skills.css";

const skills = [
  "Java",
  "Python",
  "JavaScript",
  "React",
  "Spring Boot",
  "HTML",
  "CSS",
  "MySQL",
  "MongoDB",
  "Git",
  "GitHub",
  "Machine Learning",
  "NLP",
  "LLMs",
  "Postman",
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="title">
        My <span className="gradient-text">Skills</span>
      </h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;