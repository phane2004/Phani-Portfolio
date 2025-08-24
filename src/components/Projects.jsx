import "./Projects.css";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { 
    opacity: 1,
    transition: {
      staggerChildren: 0.2, 
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      {/* AI-Based Projects */}
      <div className="project-category">
        <h3>AI-ML Projects</h3>
        <motion.div 
          className="project-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div className="project-card" variants={cardVariants} whileHover={{ scale: 1.05 }}>
            <h4>Face Detection using Haar Cascades</h4>
            <p>Implemented a real-time face detection system using OpenCV.</p>
          </motion.div>

          <motion.div className="project-card" variants={cardVariants} whileHover={{ scale: 1.05 }}>
            <h4>Object Detection with YOLOv8</h4>
            <p>Developed an object detection model for real-world applications.</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Web Development Projects */}
      <div className="project-category">
        <h3>Web Development Projects</h3>
        <motion.div 
          className="project-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div className="project-card" variants={cardVariants} whileHover={{ scale: 1.05 }}>
            <h4>ResumeBuilder App</h4>
            <p>Developed a Resume Builder application that allows users to create and download professional resumes dynamically.</p>

          </motion.div>

          <motion.div className="project-card" variants={cardVariants} whileHover={{ scale: 1.05 }}>
            <h4>chat-Bot for College enquries</h4>
            <p>Created an interactive chatbot for automating college enquiry processes using NLP techniques.</p>
          </motion.div>

          <motion.div className="project-card" variants={cardVariants} whileHover={{ scale: 1.05 }}>
            <h4>Personal Portfolio</h4>
            <p>Designed and built my personal portfolio using React.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
