import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Voice2Law</h3>
          <p>AI-Powered Urdu Legal Assistant</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/law-library">Law Library</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/find-lawyers">Find Lawyers</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@voice2law.com</p>
          <p>Phone: +92 (XXX) XXX-XXXX</p>
          <p>Location: Pakistan</p>
        </div>

        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#disclaimer">Disclaimer</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Voice2Law. All rights reserved. | Powered by AI for Legal Justice</p>
      </div>
    </footer>
  )
}
