import { useState } from 'react';
export default function ProductCard({ product, setCart }){
    const [quantity, setQuantity] = useState(1);

    const handleIncrement = () => {
        setQuantity((prev) => prev + 1);
    };

    const handleDecrement = () => {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    };

    const handleChange = (e) => {
        const value = Number(e.target.value);
        if (!isNaN(value) && value >= 1) {
            setQuantity(value);
        }
    }

    const handleAddToCart = () => {
        setCart((prevCart) => {
            const existingItem = prevCart.find(
                (item) => item._id === product._id
            );
            if (existingItem){
                return prevCart.map((item) => item._id === product._id ? {...item, quantity: item.quantity + quantity} : item)
            };
            return [...prevCart, {...product,quantity}];
        });
        setQuantity(1);
    };
    
    return (
        <div>
            <div>
                <img src={product.image} alt={product.title} width="150" />
            </div>
            <div>
                <h2>{product.title}</h2>
                <p>${product.price}</p>
            </div>
            <div>
                <button onClick={handleDecrement}>-</button>
                <input
                    type="number"
                    value={quantity}
                    onChange={handleChange}
                    min="1"
                />
                <button onClick={handleIncrement}>+</button>
            </div>
            <div>
                <button onClick={handleAddToCart}>Add to Cart</button>
            </div>
        </div>
    )
}
