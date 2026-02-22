import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Murtaza Tech</h3>
          <p>Building modern digital experiences with React and Node.js.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/cookie-policy" >Cookie Policy</Link>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-of-service">Terms of Service</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Catagery</h4>
          <ul>
            <li>
              <Link to="#">Website SEO</Link>
            </li>
            <li>
              <Link to="#">Web Development</Link>
            </li>
            <li>
              <Link to="#">App Development</Link>
            </li>
            <li>
              <Link to="#">Software Development</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <ul>
            <li>
              <a href="https://www.facebook.com/seoghulammurtaza" target="_blank">
                <i className="fab fa-facebook"></i>Facebook
              </a>
            </li>
            <li>
              <a href="https://x.com/seomurtazabajwa" target="_blank">
                <i className="fab fa-twitter"></i>Twitter
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/seoghulammurtaza" target="_blank">
                <i className="fab fa-instagram"></i>Instagram
              </a>
            </li>
            <li>
              <a href="https://github.com/Ghulammurtazabajwa" target="_blank">
                <i className="fab fa-github"></i>GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Murtaza Tech. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
