import "./Bio.css";
import { Link } from "react-router-dom";
function Bio() {
  return (
    <section id="bio" className="hero">
      <div className="hero-content">
        <h1>Hi, I'm D Phanendra Reddy</h1>
        <h2>CSE Undergraduate | AI & Web Developer | Python</h2>
        <p>
          Passionate about building intelligent systems and web applications
          that make an impact.
        </p>

        <Link to="/projects" className="btn">View Projects</Link>

      </div>
      <img src="profilepic.jpg" alt="Profile" className="profile-img" />
    </section>
  );
}

export default Bio;
