import { useEffect, useState } from 'react';
const API_URL = 'https://fakestoreapiserver.reactbd.org/api/walmartproducts';

export default function Shop() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        const fetchProducts = async ()  => {
            try {
                const response = await fetch(API_URL, {
                    signal: controller.signal
                });
                if (!response.ok){
                    throw new Error(`HTTP Error: Status ${response.status}`);
                }
                const productsData = await response.json();
                setProducts(productsData.data);
                setError(null);
            }
            catch (err){
                if (err.name === 'AbortError'){
                    // ignored cancelled request
                    return;
                }
                setError(err.message);
                setProducts([]);
            }
            finally {
                if( !controller.signal.aborted){
                    setLoading(false);
                }
            }
        };
        fetchProducts();

        return () => {
            controller.abort();
        };
    }, []);
    if (loading) return <h1>Loading...</h1>
    if (error) return <h1>Error: {error}</h1>

    return (
        <div>
            <h1>Shop</h1>
            {
                products.map((product) => (
                    <div key={product._id}>
                        <h2>{product.title}</h2>
                        <p>${product.price}</p>
                    </div>
                ))
            }
        </div>
    );
}