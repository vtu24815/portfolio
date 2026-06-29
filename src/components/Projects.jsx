import "./Projects.css";

const projects = [
  {
    title: "Vithera",
    tag: "Healthcare AI",
    description:
      "AI-powered cardiovascular risk prediction platform for women in the perimenopausal phase with personalized risk assessment, diet recommendations, precautions, lifestyle guidance, and daily health tracking.",
    tech: ["Python", "Machine Learning", "Flask", "MySQL"],
  },
  {
    title: "VisionGuide AI",
    tag: "Assistive AI",
    description:
      "An AI-powered wearable navigation assistant for visually impaired individuals using Computer Vision, OCR, and Large Language Models to provide real-time voice guidance and obstacle detection.",
    tech: ["Python", "OpenCV", "OCR", "LLMs"],
  },
  {
    title: "Student Project Management System",
    tag: "Full Stack",
    description:
      "A full-stack web application that enables students and faculty to manage projects, assign tasks, monitor progress, update statuses, and collaborate efficiently through an intuitive dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="title">
        Featured <span className="gradient-text">Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card card" key={index}>
            <span className="project-tag">{project.tag}</span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-list">
              {project.tech.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;