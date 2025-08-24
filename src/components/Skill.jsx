import { useState } from "react";
import "./Skill.css";
import { FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava } from "react-icons/fa";
import { SiC, SiCplusplus, SiNumpy, SiPandas, SiPytorch } from "react-icons/si";

/* 🔹 Categorized Skills */
const skillCategories = {
  "Programming Skills": [
    { name: "Python", level: 90, icon: <FaPython /> },
    { name: "C", level: 80, icon: <SiC /> },
    { name: "C++", level: 40, icon: <SiCplusplus /> },
    { name: "Java", level: 60, icon: <FaJava /> },
  ],
  "Web Development": [
    { name: "HTML", level: 95, icon: <FaHtml5 /> },
    { name: "CSS", level: 90, icon: <FaCss3Alt /> },
    { name: "JavaScript", level: 85, icon: <FaJs /> },
    { name: "React", level: 80, icon: <FaReact /> },
  ],
  "Artificial Intelligence Stack": [
    { name: "Pytorch", level: 50, icon: <SiPytorch /> },
    { name: "NumPy", level: 70, icon: <SiNumpy /> },
    { name: "Pandas", level: 70, icon: <SiPandas /> },
  ],
};

function Skill() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-heading">Skills</h2>
      {Object.entries(skillCategories).map(([category, skills], idx) => (
        <div key={idx} className="skill-category">
          <h3 className="category-heading">{category}</h3>
          <div className="skills-container">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="skill-block"
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div className="skill-icon">
                  {hoveredSkill === skill.name ? `${skill.level}%` : skill.icon}
                </div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skill;
