
import { useOutletContext, Link } from "react-router-dom"
import { useState } from "react";
import styles from './Cart.module.css';
export default function Cart() {
    const { cart, setCart } = useOutletContext();
    const [ showModal, setShowModal ] = useState(false);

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

    const handleCheckout = () => {
        setShowModal(true);
        setCart([]);
    }

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cart.length === 0 && !showModal) {
        return (
            <div className={styles.container}>
                <div className={styles.emptyState}>
                    <p className={styles.emptyIcon}>🛒</p>
                    <h1>Cart is empty</h1>
                    <p className={styles.emptyText}>Looks like you haven't added anything yet.</p>
                    <Link to="/shop" className={styles.shopLink}>Browse the shop</Link>
                </div>
            </div>
        );
    }
    return (
        <div className={styles.container}>
            {
                showModal && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <p className={styles.modalIcon}>🎉</p>
                        <h2>Items Ordered!</h2>
                        <p className={styles.modalText}>Thank you for your purchase.</p>
                        <Link to="/shop" className={styles.shopLink}>Continue Shopping</Link>
                    </div>
                </div>
            )
            }
            <h1>Your Cart</h1>
            {cart.map((item) => (
                <div key={item._id} className={styles.item}>
                    <div className={styles.imageWrapper}>
                        <img src={item.image} alt={item.title} className={styles.image} />
                    </div>
                    <div className={styles.itemDetails}>
                        <h2>{item.title}</h2>
                        <p className={styles.itemPrice}>
                            Price: ${item.price}
                            {item.quantity > 1 && (
                                <span className={styles.lineTotal}> (Subtotal: ${(item.price * item.quantity).toFixed(2)})</span>
                            )}
                        </p>
                        <div className={styles.controls}>
                            <button onClick={() => handleDecrement(item._id)}>-</button>
                            <span className={styles.quantityLabel}>Quantity: {item.quantity}</span>
                            <button onClick={() => handleIncrement(item._id)}>+</button>
                        </div>
                    </div>
                </div>
            ))}
            <div className={styles.summary}>
                <h2>Total: ${totalPrice.toFixed(2)}</h2>
                <button className={styles.checkoutBtn} onClick={handleCheckout}>Proceed to Checkout</button>
            </div>
        </div>
    )
}