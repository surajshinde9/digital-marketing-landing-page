import styles from "./Hero.module.css";


export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
            <h1>Grow Your Business With Digital Marketing</h1>
            <p>We help businesses increase sales, build brand awareness , and grow visibility with targeted online marketing strategies.

            </p>
            <div className={styles.buttons}>
                <button className={styles.primaryBtn}>Get Free Consultation </button>
                <button className={styles.secondaryBtn}>View Services</button>

            </div>
            </div>
            <div className={styles.imageBox}> 
                <img src="/marketing.png" alt="Marketing illustration" />
            </div>
        </section>
    );
}