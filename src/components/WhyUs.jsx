import styles from "./WhyUs.module.css";

export default function (){
    return (
         <section className={styles.whyUs} id="whyus">
      <h2>Why Choose Us</h2>

      <div className={styles.cards}>
        
        <div className={styles.card}>
          <h3>Proven Results</h3>
          <p>
            We consistently deliver measurable growth and ROI for businesses through data-driven digital marketing.
          </p>
        </div>

        <div className={styles.card}>
          <h3>Expert Team</h3>
          <p>
            Our specialists bring years of experience in SEO, paid ads, branding, and content strategy.
          </p>
        </div>

        <div className={styles.card}>
          <h3>Modern Tools</h3>
          <p>
            We use AI-powered analytics, automation tools, and industry-leading platforms for maximum performance.
          </p>
        </div>

        <div className={styles.card}>
          <h3>Dedicated Support</h3>
          <p>
            A friendly team that works closely with you — transparent, fast, and always available.
          </p>
        </div>

      </div>
    </section>
    );
}