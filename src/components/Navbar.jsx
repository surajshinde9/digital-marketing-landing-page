import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>DigitalServices</div>

      <div className={styles.rightMenu}>
        <ul className={styles.menu}>
          <li><a href="#services">Services</a></li>
          <li><a href="#whyus">Why Us</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className={styles.btn}>Get Free Audit</button>
      </div>
    </nav>
  );
}
