import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>CE Solutions</h3>
            <p>Professional Civil Engineering Services</p>
            <p className="footer-text">
              Delivering excellence in construction, structural design, and project management.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              <li>Structural Design</li>
              <li>Construction Management</li>
              <li>Site Planning</li>
              <li>Quality Control</li>
              <li>Consulting</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              <li>📧 info@cesolutions.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 Your City, State</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} CE Solutions. All rights reserved.</p>
          <p>Built with dedication to excellence in civil engineering</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

