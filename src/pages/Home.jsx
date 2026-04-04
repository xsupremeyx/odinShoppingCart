import { Link } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1>Welcome to Odin Shopping Cart</h1>
      <p>Browse products and build your cart.</p>

      <Link to="/shop" className={styles.button}>
        Go to Shop
      </Link>
    </div>
  );
}