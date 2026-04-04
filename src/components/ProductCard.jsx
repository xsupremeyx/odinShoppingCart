import { useState } from 'react';
import styles from './Product.module.css';

export default function ProductCard({ product, setCart }){
    const [quantity, setQuantity] = useState(1);

    const handleIncrement = () => {
        setQuantity((prev) => prev + 1);
    };

    const handleDecrement = () => {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    };

    const handleChange = (e) => {
        const value = e.target.value;

        if(value === ''){
            setQuantity('');
            return;
        }
        const num = Number(value);

        if (!isNaN(num) && num >= 1) {
            setQuantity(value);
        }
    }

    const handleAddToCart = () => {
        const finalQuantity = quantity === '' ? 1: Number(quantity);
        setCart((prevCart) => {
            const existingItem = prevCart.find(
                (item) => item._id === product._id
            );
            if (existingItem){
                return prevCart.map((item) => item._id === product._id ? {...item, quantity: item.quantity + finalQuantity} : item)
            };
            return [...prevCart, {...product,quantity: finalQuantity}];
        });
        setQuantity(1);
    };
    
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.title} className={styles.image}/>
            </div>
            <h2 className={styles.titleText}>{product.title}</h2>
            <p className={styles.price}>${product.price}</p>
            <div className={styles.controls}>
                <button onClick={handleDecrement}>-</button>
                <input
                    type="number"
                    value={quantity}
                    onChange={handleChange}
                    min="1"
                />
                <button onClick={handleIncrement}>+</button>
            </div>
            <button onClick={handleAddToCart} className={styles.addBtn}>Add to Cart</button>
        </div>
    )
}
