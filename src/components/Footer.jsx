import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>SOORA</h3>
            <p style={{ color: '#94a3b8', marginBottom: '1rem', lineHeight: '1.6' }}>
              Your premium destination for luxury fashion and modern lifestyle electronics. Curated collections built for excellence.
            </p>
          </div>
          <div className="footer-column">
            <h3>Shop</h3>
            <ul className="footer-links">
              <li><Link to="/men" className="footer-link">Men's Collection</Link></li>
              <li><Link to="/women" className="footer-link">Women's Collection</Link></li>
              <li><Link to="/accessories" className="footer-link">Accessories</Link></li>
              <li><Link to="/electronics" className="footer-link">Electronics</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Support</h3>
            <ul className="footer-links">
              <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
              <li><Link to="/faq" className="footer-link">FAQs</Link></li>
              <li><Link to="/shipping" className="footer-link">Shipping & Returns</Link></li>
              <li><Link to="/tracking" className="footer-link">Track Order</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SOORA. All rights reserved. Premium MCA Project.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
