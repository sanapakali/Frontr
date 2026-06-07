import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>Flipcart</h3>
          <p>Your one-stop destination for beauty and fashion.</p>
        </div>

        <div className="footer-section">
          <h3>About Us</h3>
          <ul>
            <li>Our Story</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📧 support@flipkart.com</p>
          <p>📞 +91 9742411870</p>
          <p>📍 Bengaluru, India</p>
        </div>

        <div className="footer-section">
          <h3>Scan & Download App</h3>
          <img
            src="data:image/png;base64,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"
            alt="QR Code"
            className="qr-code"
          />
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Flipcart. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;