import styles from "./Pricing.module.css"

export default function Pricing(){
    return (
        <section className={styles.pricing} id="pricing">
  <div className={styles.container}>

    <h2>Our Pricing Plans</h2>
    <p className={styles.subtitle}>
      Simple, transparent pricing. No hidden fees – ever.
    </p>

    <div className={styles.cards}>

      {/* Card 1 */}
      <div className={styles.card}>
        <h3>Starter</h3>
        <p className={styles.price}>₹4,999<span>/month</span></p>
        <ul>
          <li>Social Media Setup</li>
          <li>Basic Content Strategy</li>
          <li>Email Support</li>
          <li>Monthly Reports</li>
        </ul>
        <button className={styles.btn}>Choose Plan</button>
      </div>

      {/* Card 2 (Popular) */}
      <div className={`${styles.card} ${styles.popular}`}>
        <div className={styles.badge}>Most Popular</div>
        <h3>Growth</h3>
        <p className={styles.price}>₹14,999<span>/month</span></p>
        <ul>
          <li>Full Social Media Management</li>
          <li>Content + Ads Strategy</li>
          <li>Priority Support</li>
          <li>Weekly Reports</li>
        </ul>
        <button className={styles.btnPrimary}>Choose Plan</button>
      </div>

      {/* Card 3 */}
      <div className={styles.card}>
        <h3>Business Pro</h3>
        <p className={styles.price}>₹29,999<span>/month</span></p>
        <ul>
          <li>Complete Digital Marketing</li>
          <li>SEO + Google Ads + Branding</li>
          <li>Dedicated Manager</li>
          <li>Full Analytics Dashboard</li>
        </ul>
        <button className={styles.btn}>Choose Plan</button>
      </div>

    </div>
  </div>
</section>

    );
}