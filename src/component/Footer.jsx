import React from "react";
import { FaInstagram, FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-center">
        <h3>Madhusmita.</h3>

        <div className="social-icons">
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaGithub /></a>
          <a href="#"><FaEnvelope /></a>
        </div>

        <p>
          Copyright © 2026 Madhusmita Sahoo - All rights reserved
        </p>
      </div>
    </footer>
  )
}

export default Footer;
