import { useEffect, useState } from 'react';
const API_URL = 'https://fakestoreapiserver.reactbd.org/api/walmartproducts';
import ProductCard from '../components/ProductCard.jsx';
import { useOutletContext } from 'react-router-dom';
import styles from './Shop.module.css';

export default function Shop() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { cart, setCart } = useOutletContext();

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        const fetchProducts = async () => {
            try {
                const response = await fetch(API_URL, {
                    signal: controller.signal
                });
                if (!response.ok) {
                    throw new Error(`HTTP Error: Status ${response.status}`);
                }
                const productsData = await response.json();
                setProducts(productsData.data);
                setError(null);
            }
            catch (err) {
                if (err.name === 'AbortError') {
                    // ignored cancelled request
                    return;
                }
                setError(err.message);
                setProducts([]);
            }
            finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };
        fetchProducts();

        return () => {
            controller.abort();
        };
    }, []);
    if (loading) return <h1 className={styles.container}>Loading...</h1>
    if (error) return <h1 className={styles.container}>Error: {error}</h1>

    return (
        <div className={styles.container}>
            <h1>Shop</h1>
            <p className={styles.subtitle}>Explore our collection</p>
            <div className={styles.grid}>
                {
                    products.map((product) => (
                        <ProductCard key={product._id} product={product} setCart={setCart} />
                    ))
                }
            </div>
        </div>
    );
}