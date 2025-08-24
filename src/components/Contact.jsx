import { useState } from "react";
import "./Contact.css";
import { 
  FaFacebook, FaLinkedin, FaGithub, FaInstagram, 
  FaPhone, FaEnvelope, FaWhatsapp 
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si"; 

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [buttonText, setButtonText] = useState("Send Message");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    // Change button text
    setButtonText("Sent!");
  
    // Show alert with entered data
    alert(`Message Sent!\n\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
  
    // Reset form after sending
    setFormData({ name: "", email: "", message: "" });
  
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-heading">Get in Touch</h2>

      <div className="contact-container">
        <form onSubmit={handleSubmit} className="contact-form">
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
          <textarea 
            name="message" 
            placeholder="Your Message" 
            value={formData.message} 
            onChange={handleChange} 
            required 
          ></textarea>
          <button type="submit" className="submit-btn">{buttonText}</button>

        </form>

        {/* 📌 Contact Info */}
        <div className="contact-info">
          <p><FaPhone className="contact-icon" /> +91 94419 53261</p>
          <p><FaEnvelope className="contact-icon" /> dereddyphane@gmail.com</p>
        </div>

        {/* 🔗 Social Media Icons */}
        <div className="social-icons">
          <a href="https://www.facebook.com/" className="icon"><FaFacebook /></a>
          <a href="https://www.linkedin.com/feed/" className="icon"><FaLinkedin /></a>
          <a href="https://github.com/" className="icon"><FaGithub /></a>
          <a href="https://www.instagram.com/phani_dereddy/" className="icon"><FaInstagram /></a>
          <a href="https://leetcode.com/u/P_H_A_N_I/" className="icon leetcode-icon"><SiLeetcode /></a>
        </div>
      </div>

      
    </section>
  );
}

export default Contact;
