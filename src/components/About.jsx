import { useEffect, useRef, useState } from "react";
import "./About.css";

function About() {
  const cricketImg = "/cricketImg.jpeg";
  const chessImg = "/chessImg.jpeg";

  const aboutRefs = useRef([]);
  const headingRefs = useRef([]);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
          }
        });
      },
      { threshold: 0.3 }
    );

    aboutRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    headingRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      aboutRefs.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
      headingRefs.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <section id="about" className="about-section">
      <h2 className="about-heading" ref={(el) => headingRefs.current.push(el)}>About Me</h2>
      <div className="about-content" ref={(el) => aboutRefs.current.push(el)}>
        <p>
          I'm a passionate CSE undergraduate with a keen interest in AI and web development.
          I love solving problems and building applications that create an impact.
        </p>
      </div>

      <h2 className="about-heading" ref={(el) => headingRefs.current.push(el)}>Education</h2>
      <div className="about-content" ref={(el) => aboutRefs.current.push(el)}>
        <p>
          I am currently pursuing my <strong>Bachelor of Technology (B.Tech) in Computer Science and Engineering</strong> 
          at <strong>R.V.R & J.C College of Engineering</strong> in <strong>Guntur, Andhra Pradesh</strong>. As a third-year 
          student, I am actively strengthening my foundation in <strong>algorithms, data structures, artificial intelligence, 
          and web development</strong>.
        </p>
      </div>

      <h2 className="about-heading" ref={(el) => headingRefs.current.push(el)}>Passion & Goals</h2>
      <div className="about-content" ref={(el) => aboutRefs.current.push(el)}>
        <p>
          I have a deep passion for <strong>artificial intelligence and web development</strong>, and I enjoy creating solutions 
          that bridge the gap between AI and real-world applications. My goal is to <strong>develop intelligent systems that enhance 
          user experiences and solve complex problems</strong>.
        </p>
      </div>

      <h2 className="about-heading" ref={(el) => headingRefs.current.push(el)}>Interests</h2>
      <div className="interests-container">
        {/* Cricket Card */}
        <div
          className="interest-card"
          onMouseEnter={() => setHoveredCard("cricket")}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {hoveredCard === "cricket" ? (
            <img src={cricketImg} alt="Cricket" className="interest-img" />
          ) : (
            <h3>Cricket</h3>
          )}
        </div>

        {/* Chess Card */}
        <div
          className="interest-card"
          onMouseEnter={() => setHoveredCard("chess")}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {hoveredCard === "chess" ? (
            <img src={chessImg} alt="Chess" className="interest-img" />
          ) : (
            <h3>Chess</h3>
          )}
        </div>
      </div>
    </section>
  );
}

export default About;
