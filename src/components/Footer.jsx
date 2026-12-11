import './Footer.css';
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>ORO <span>&</span> OLIVE</h2>
          <p>
            Where fine dining meets unforgettable moments.
            Experience the art of exceptional food.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#story">Our Story</a>
          <a href="#menu">Our Menu</a>
          <a href="#reservation">Reservation</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Lucknow, India</p>
          <p>hello@oroandolive.com</p>
          <p>+91 98765 43210</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ORO & OLIVE. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;