import "./Education.css";

const education = [
  {
    year: "2023 - Present",
    title: "B.Tech CSE (AI & ML)",
    place: "Vel Tech University",
    detail: "Current CGPA: 9.26",
  },
  {
    year: "2021 - 2023",
    title: "Intermediate",
    place: "Bharathi Junior College",
    detail: "Completed MPC stream",
  },
  {
    year: "2021",
    title: "Schooling",
    place: "Vijaya Bharathi English Medium High School",
    detail: "Completed SSC",
  },
];

function Education() {
  return (
    <section className="education" id="education">
      <h2 className="title">
        Education <span className="gradient-text">Roadmap</span>
      </h2>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-card card" key={index}>
            <span>{item.year}</span>
            <h3>{item.title}</h3>
            <h4>{item.place}</h4>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;