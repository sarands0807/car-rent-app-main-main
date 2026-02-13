import React from 'react';
import './Footer.css'; // Assuming you have a CSS file for footer styles

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-section">
                <h4>About Us</h4>
                <p>Driven by passion for premium rentals and customer satisfaction.</p>
            </div>
            <div className="footer-section">
                <h4>Services</h4>
                <p>Luxury, economy, and family vehicles for every journey.</p>
            </div>
            <div className="footer-section">
                <h4>Contact</h4>
                <p><span role="img" aria-label="email">📧</span> <a href="mailto:support@rentacar.com" className="footer-link">support@rentacar.com</a></p>
                <p><span role="img" aria-label="phone">📞</span> <a href="tel:1234567890" className="footer-link">(123) 456-7890</a></p>
            </div>
            <div className="footer-section">
                <h4>Follow Us</h4>
                <div className="footer-social">
                    <a href="#" className="footer-social-icon" aria-label="Instagram">🌐</a>
                    <a href="#" className="footer-social-icon" aria-label="Facebook">📘</a>
                    <a href="#" className="footer-social-icon" aria-label="Twitter">🐦</a>
                </div>
            </div>
            <div className="footer-copyright">
                <p>© 2026 Rent a Car. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;