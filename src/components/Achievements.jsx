import "./Achievements.css";

const achievements = [
  "IEEE Student Member",
  "Capgemini Buildathon Participant",
  "Atos SRiJAN Participant",
  "JPMorgan Chase Certification",
  "24-Hour Hackathon Participant",
  "9.26 CGPA in B.Tech CSE (AI & ML)",
];

function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <h2 className="title">
        Achievements & <span className="gradient-text">Certifications</span>
      </h2>

      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <div className="achievement-card card" key={index}>
            ✨ {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;