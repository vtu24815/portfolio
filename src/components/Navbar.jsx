import { FiDownload } from "react-icons/fi";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <img
  src={`${import.meta.env.BASE_URL}favicon.png`}
  alt="logo"
/>
        <h2>Tehazeeb</h2>
      </div>

      <div className="nav-links">
        <a href="#hero" className="active">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#achievements">Achievements</a>
        <a href="#contact">Contact</a>
      </div>

      <a
  href={`${import.meta.env.BASE_URL}resume.pdf`}
  download
  className="resume-btn"
>
  Download Resume
</a>
    </nav>
  );
}

export default Navbar;