import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';


export default function Navbar({cart}) {
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,0
    );
    return (
        <nav className={styles.navbar}>
            <h1 className={styles.title}>🛍️ Odin Store</h1>

            <ul className={styles.links}>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/shop">Shop</Link>
                </li>
                <li>
                    <Link to="/cart" className={styles.cartLink}>🛒 Cart ({totalItems})</Link>
                </li>
            </ul>
        </nav>
    )
}