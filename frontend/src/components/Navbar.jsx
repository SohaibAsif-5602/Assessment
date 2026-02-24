import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { totalItems } = useCart();
    const { pathname }   = useLocation();

    const cls = (path) =>
        'nav-link' + (pathname === path ? ' active' : '');

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">🛒 ShopLite</Link>
            <div className="navbar-links">
                <Link to="/" className={cls('/')}>Products</Link>
                <Link to="/cart" className={cls('/cart') + ' cart-link'}>
                    Cart
                    {totalItems > 0 && (
                        <span className="cart-badge">{totalItems}</span>
                    )}
                </Link>
            </div>
        </nav>
    );
}
