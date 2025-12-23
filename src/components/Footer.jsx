import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      
      {/* Top Section */}
      <div className={styles.top}>
        
        {/* Brand */}
        <div className={styles.brand}>
          <h2>DigitalServices</h2>
          <p>Your trusted partner in modern digital marketing solutions.</p>
        </div>

        {/* Links */}
        <div className={styles.links}>
          <h3>Quick Links</h3>
          <a href="#services">Services</a>
          <a href="#whyus">Why Us</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Contact */}
        <div className={styles.contact}>
          <h3>Contact</h3>
          <p>Email: support@digitalservices.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Pune, Maharashtra</p>
        </div>

        {/* Social */}
        <div className={styles.social}>
          <h3>Follow Us</h3>
          <div className={styles.icons}>
            <a href="#"><img src="/113369-facebook-111206-109710-.jpg" alt="fb" /></a>
            <a href="#"><img src="/Instagram_icon.png.webp" alt="insta" /></a>
            <a href="#"><img src="/li.png" alt="linkedin" /></a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} DigitalServices. All rights reserved.</p>
      </div>

    </footer>
  );
}
