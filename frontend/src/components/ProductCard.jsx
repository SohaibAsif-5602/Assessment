import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addItem, items } = useCart();
    const inCart = items.some((i) => i.product.id === product.id);

    return (
        <div className="product-card">
            {product.image_url && (
                <Link to={`/products/${product.id}`}>
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="card-img"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                    />
                </Link>
            )}
            <div className="card-body">
                {product.category && (
                    <span className="badge">{product.category}</span>
                )}
                <h3 className="card-title">
                    <Link to={`/products/${product.id}`}>{product.name}</Link>
                </h3>
                <p className="card-desc">
                    {product.description?.length > 90
                        ? product.description.slice(0, 90) + '…'
                        : product.description}
                </p>
                <div className="card-footer">
                    <span className="price">${product.price.toFixed(2)}</span>
                    <span className={`stock ${product.stock === 0 ? 'oos' : ''}`}>
                        {product.stock === 0 ? 'Out of stock' : `${product.stock} left`}
                    </span>
                </div>
                <button
                    className={`btn ${inCart ? 'btn-ghost' : 'btn-primary'} w-full`}
                    disabled={product.stock === 0}
                    onClick={() => addItem(product)}
                >
                    {inCart ? '✓ Added' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
}
