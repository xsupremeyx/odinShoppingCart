import { Link } from 'react-router-dom';


export default function Navbar() {
    return (
        <nav className="navbar">
            <h1>Odin Shopping Cart</h1>

            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/shop">Shop</Link>
                </li>
                <li>
                    <Link to="/cart">Cart</Link>
                </li>
            </ul>
        </nav>
    )
}