
import { useOutletContext , Link} from "react-router-dom"
export default function Cart() {
    const { cart, setCart } = useOutletContext();

    const handleIncrement = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item._id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
    };

    const handleDecrement = (id) => {
        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item._id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cart.length === 0) {
        return(
            <div>
                <h1>Cart is empty</h1>
                <Link to="/shop">Browse the shop</Link>
            </div>
        );
    }
    return (
        <div>
            <h1>Cart</h1>
            {
                cart.map((item) => (
                <div key={item._id}>
                    <h2>{item.title}</h2>
                    <p>Price: ${item.price}</p>
                    <div>
                        <button onClick={() => handleDecrement(item._id)}>-</button>
                        <span>Quantity: {item.quantity}</span>
                        <button onClick={() => handleIncrement(item._id)}>+</button>
                    </div>
                </div>
            ))}
            <h2>Total: ${totalPrice.toFixed(2)}</h2>
        </div>
    )
}