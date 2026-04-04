import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import styles from './Navbar.module.css';


export default function Navbar({cart}) {
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,0
    );
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <nav className={styles.navbar}>
            <h1 className={styles.title}>🛍️ Odin Store</h1>
            <button
                className={styles.hamburger}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle menu"
            >
                {menuOpen ? '✕' : '☰'}
            </button>

            <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? styles.activeLink : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/shop"
                        className={({ isActive }) => isActive ? styles.activeLink : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Shop
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/cart"
                        className={styles.cartLink}
                        onClick={() => setMenuOpen(false)}
                    >
                        🛒 Cart ({totalItems})
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}