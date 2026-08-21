import { useNavigate } from "react-router-dom";
import "./footer.css";

function Footer() {
    const navigate = useNavigate();

    return (
        <footer className="footer">

            {/* TOP CTA */}
            <div className="footer-cta">
                <div>
                    <span className="footer-cta-small">READY TO RIDE?</span>
                    <h2>Your next adventure<br />starts here.</h2>
                    <p>Book your perfect bike and hit the road today.</p>
                </div>
                <button className="footer-book-btn" onClick={() => navigate('/rentbike')}>
                    Book a Bike →
                </button>
            </div>

            {/* MAIN FOOTER */}
            <div className="footer-main">

                {/* BRAND */}
                <div className="footer-brand">
                    <a href="/home" className="footer-logo">
                        <span className="logo-icon">🏍</span>
                     Bike<span>Hub</span>
                    </a>
                    <p>Your trusted destination for premium bike rentals. Choose your ride, book instantly, and enjoy the freedom of the road.</p>
                    <div className="social-links">
                        <a href="#" aria-label="Instagram">Instagram</a>
                        <a href="#" aria-label="Facebook">Facebook</a>
                        <a href="#" aria-label="Twitter">Twitter</a>
                        <a href="#" aria-label="YouTube">YouTube</a>
                    </div>
                </div>

                {/* QUICK LINKS */}
                <div className="footer-column">
                    <h3>Quick Links</h3>
                    <a href="/home">Home</a>
                    <a href="/rentbike">Rent a Bike</a>
                    <a href="/buybike">Buy a Bike</a>
                    <a href="/about">About Us</a>
                    <a href="/contact">Contact</a>
                </div>

                {/* RENTAL */}
                <div className="footer-column">
                    <h3>Bike Rental</h3>
                    <a href="/rentbike">All Bikes</a>
                    <a href="/rentbike">Sports Bikes</a>
                    <a href="/rentbike">Cruisers</a>
                    <a href="/rentbike">Scooters</a>
                    <a href="/rentbike">Electric Bikes</a>
                </div>

                {/* SUPPORT */}
                <div className="footer-column">
                    <h3>Support</h3>
                    <a href="/faq">FAQ</a>
                    <a href="/terms">Rental Terms</a>
                    <a href="/privacy">Privacy Policy</a>
                    <a href="/refund">Cancellation & Refund</a>
                    <a href="/help">Help Center</a>
                </div>

                {/* CONTACT */}
                <div className="footer-column footer-contact">
                    <h3>Get In Touch</h3>
                    <div className="contact-item"><span>📍</span><p>Hyderabad, Telangana</p></div>
                    <div className="contact-item"><span>📞</span><p>+91 98765 43210</p></div>
                    <div className="contact-item"><span>✉️</span><p>support@ridego.com</p></div>
                    <div className="contact-item"><span>🕐</span><p>Mon - Sun: 8:00 AM - 10:00 PM</p></div>
                </div>

            </div>

            {/* BOTTOM FOOTER */}
            <div className="footer-bottom">
                <p>© 2026 RideGo. All rights reserved.</p>
                <div className="footer-bottom-links">
                    <a href="/privacy">Privacy</a>
                    <a href="/terms">Terms</a>
                    <a href="/cookies">Cookies</a>
                </div>
                <p className="made-with">Built for riders 🏍</p>
            </div>

        </footer>
    );
}

export default Footer;
