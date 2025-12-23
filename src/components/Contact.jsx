import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <h2>Get In Touch</h2>
      <p className={styles.subtitle}>
        Have questions or need a custom plan? Send us a message — we reply within minutes.
      </p>

      <form className={styles.form}>
        <div className={styles.row}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
        </div>

        <input type="text" placeholder="Your Business / Brand Name" required />

        <textarea placeholder="Tell us about your goals…" required></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
