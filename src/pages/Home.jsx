import { Link } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <p className={styles.heroIcon}>🛍️</p>
        <h1>Welcome to Odin Store</h1>
        <p className={styles.subtitle}>Discover great products at unbeatable prices.</p>
        <Link to="/shop" className={styles.button}>
          Shop Now
        </Link>
      </div>
    </div>
  );
}