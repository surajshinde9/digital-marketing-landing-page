import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">
      <h2>What Our Clients Say</h2>
      <p className={styles.subtitle}>
        Real feedback from businesses who trusted our digital marketing services.
      </p>

      <div className={styles.cards}>
        
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.header}>
            <img src="/CEO_adalah_0794842526.jpg" alt="Client" />
            <div>
              <h3 className={styles.name}>Rohan Deshmukh</h3>


              <p className={styles.role}>Founder, TechNova</p>
            </div>
          </div>

          <p className={styles.text}>
            “Their marketing strategies helped us increase our website traffic by 4x in just 3 months.
            Amazing results!”
          </p>

          <div className={styles.stars}>★★★★★</div>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.header}>
            <img src="/images.jpg" alt="Client" />
            <div>
              
<h3 className={styles.name}>Sneha Patil</h3>


              <p className={styles.role}>CEO, BrandStudio</p>
            </div>
          </div>

          <p className={styles.text}>
            “Their content + ads strategy improved our lead generation drastically. Highly recommended!”
          </p>

          <div className={styles.stars}>★★★★★</div>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={styles.header}>
            <img src="/0x0.webp" alt="Client" />
            <div>
              
<h3 className={styles.name}>Amit Kulkarni</h3>

              <p className={styles.role}>Owner, FreshCart</p>
            </div>
          </div>

          <p className={styles.text}>
            “Very professional team. Their weekly reports and transparent process made everything smooth.”
          </p>

          <div className={styles.stars}>★★★★★</div>
        </div>

      </div>
    </section>
  );
}
