import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../api';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductPage() {
    const { id }                    = useParams();
    const [product, setProduct]     = useState(null);
    const [loading, setLoading]     = useState(true);
    const [error, setError]         = useState('');
    const { addItem, items }        = useCart();
    const inCart = items.some((i) => i.product.id === Number(id));

    useEffect(() => {
        setLoading(true);
        setError('');
        getProduct(id)
            .then((data) => setProduct(data.data))
            .catch(() => setError('Product not found.'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <LoadingSpinner />;
    if (error)   return <div className="container"><ErrorMessage message={error} /></div>;
    if (!product) return null;

    return (
        <div className="container">
            <Link to="/" className="back-link">← Back to Products</Link>

            <div className="product-detail">
                {product.image_url && (
                    <div className="detail-img-wrap">
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="detail-img"
                            onError={(e) => (e.currentTarget.style.display = 'none')}
                        />
                    </div>
                )}

                <div className="detail-info">
                    {product.category && <span className="badge">{product.category}</span>}
                    <h1 className="detail-name">{product.name}</h1>
                    <p className="detail-desc">{product.description}</p>

                    <div className="detail-meta">
                        <span className="price lg">${product.price.toFixed(2)}</span>
                        <span className={`stock ${product.stock === 0 ? 'oos' : ''}`}>
                            {product.stock === 0 ? 'Out of stock' : `${product.stock} in stock`}
                        </span>
                    </div>

                    <div className="detail-actions">
                        <button
                            className={`btn btn-large ${inCart ? 'btn-ghost' : 'btn-primary'}`}
                            disabled={product.stock === 0}
                            onClick={() => addItem(product)}
                        >
                            {inCart ? '✓ Added to Cart' : 'Add to Cart'}
                        </button>
                        {inCart && (
                            <Link to="/cart" className="btn btn-large btn-outline">
                                View Cart →
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
