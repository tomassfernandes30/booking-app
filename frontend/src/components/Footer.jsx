import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li>FAQ</li>
            <li>Cancel your booking</li>
            <li>Contact customer service</li>
            <li>Safety resource center</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Discover</h4>
          <ul>
            <li>Genius loyalty program</li>
            <li>Seasonal and holiday deals</li>
            <li>Travel articles</li>
            <li>Traveller Review Awards</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Terms and settings</h4>
          <ul>
            <li>Privacy & cookies</li>
            <li>Terms & conditions</li>
            <li>Partner dispute</li>
            <li>Modern slavery statement</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Partners</h4>
          <ul>
            <li>Extranet login</li>
            <li>Partner help</li>
            <li>List your property</li>
            <li>Become an affiliate</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 StayEasy™. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
