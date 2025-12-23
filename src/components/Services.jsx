import styles from "./Services.module.css";
 export default function(){
    return (
        <section id="sercices" className={styles.services}>
            <h2>Our Digital Marketing Services</h2>

            <div className={styles.cards}>
                <div className={styles.card}>
                    <h3>Social Media Marketing</h3>
                    <p>Grow your brand presence and audience engagment with stategic content and ads.</p>

                </div>
                 <div className={styles.card}>
          <h3>Google Ads Management</h3>
          <p>Run high-performing ad campaigns to maximize ROI and reach your target audience.</p>
        </div>

        <div className={styles.card}>
          <h3>Content Marketing</h3>
          <p>Create powerful content that attracts, educates, and converts customers.</p>
        </div>
        <div className={styles.card}>
          <h3>SEO Optimization</h3>
          <p>Improve your search rankings and gain more organic traffic through optimized strategies.</p>
        </div>
            </div>
        </section>
    );
 }