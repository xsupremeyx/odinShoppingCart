import { Link } from 'react-router-dom';


export default function Navbar({cart}) {
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,0
    );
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
                    <Link to="/cart">Cart ({totalItems})</Link>
                </li>
            </ul>
        </nav>
    )
}