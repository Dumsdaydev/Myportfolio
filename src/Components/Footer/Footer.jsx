import React from "react";
import "./Footer.css";
import logo from "../../assets/logo.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-left">
            <img src={logo} alt="Logo" className="footer-logo" />
            <p className="footer-desc">
              I’m a frontend developer from Nigeria with 3 years of experience
              crafting modern, responsive websites.
            </p>
          </div>

          <div className="footer-socials">
            <a
              href="https://github.com/Dumsdaydev"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/dunsin-agboola-144462340/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://x.com/dumsday007"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <FaSquareXTwitter />
            </a>
          </div>
        </div>

        <hr />

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p>© 2025 Dunsin Agboola. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

