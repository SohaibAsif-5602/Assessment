import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../api';

const EMPTY_FORM = {
    customer_name: '', customer_email: '', customer_phone: '',
    shipping_address: '', notes: '',
};

export default function CartPage() {
    const { items, removeItem, updateQty, clearCart, totalAmount } = useCart();
    const navigate = useNavigate();

    const [form, setForm]               = useState(EMPTY_FORM);
    const [fieldErrors, setFieldErrors] = useState({});
    const [apiError, setApiError]       = useState('');
    const [submitting, setSubmitting]   = useState(false);

    const change = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
        setFieldErrors((f) => ({ ...f, [e.target.name]: '' }));
    };

    const validate = () => {
        const errs = {};
        if (!form.customer_name.trim())    errs.customer_name    = 'Name is required.';
        if (!form.customer_email.trim())   errs.customer_email   = 'Email is required.';
        else if (!/\S+@\S+\.\S+/.test(form.customer_email))
            errs.customer_email = 'Enter a valid email.';
        if (!form.shipping_address.trim()) errs.shipping_address = 'Address is required.';
        return errs;
    };

    const submit = async (e) => {
        e.preventDefault();
        setApiError('');
        const errs = validate();
        if (Object.keys(errs).length) { setFieldErrors(errs); return; }

        setSubmitting(true);
        try {
            const data = await createOrder({
                ...form,
                items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
            });
            clearCart();
            navigate(`/orders/${data.data.id}`);
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                (err.response?.data?.errors
                    ? Object.values(err.response.data.errors).flat().join(' ')
                    : 'Failed to place order. Please try again.');
            setApiError(msg);
        } finally {
            setSubmitting(false);
        }
    };

    if (items.length === 0) return (
        <div className="container center-col">
            <h1 className="page-title">Your Cart</h1>
            <p className="empty">Your cart is empty.</p>
            <Link to="/" className="btn btn-primary">Browse Products</Link>
        </div>
    );

    return (
        <div className="container">
            <h1 className="page-title">Your Cart</h1>
            <div className="cart-layout">

                {/* Cart items */}
                <section>
                    <div className="cart-items">
                        {items.map(({ product, quantity }) => (
                            <div key={product.id} className="cart-row">
                                {product.image_url && (
                                    <img src={product.image_url} alt={product.name}
                                        className="cart-thumb"
                                        onError={(e) => (e.currentTarget.style.display = 'none')} />
                                )}
                                <div className="cart-row-info">
                                    <Link to={`/products/${product.id}`} className="cart-name">
                                        {product.name}
                                    </Link>
                                    <span className="cart-unit">${product.price.toFixed(2)} each</span>
                                </div>
                                <div className="qty-ctrl">
                                    <button className="qty-btn" onClick={() => updateQty(product.id, quantity - 1)}>−</button>
                                    <span className="qty-val">{quantity}</span>
                                    <button className="qty-btn" disabled={quantity >= product.stock}
                                        onClick={() => updateQty(product.id, quantity + 1)}>+</button>
                                </div>
                                <span className="cart-sub">${(product.price * quantity).toFixed(2)}</span>
                                <button className="remove-btn" onClick={() => removeItem(product.id)} aria-label="Remove">✕</button>
                            </div>
                        ))}
                    </div>
                    <div className="cart-total-row">
                        <span>Total</span>
                        <span className="cart-total-val">${totalAmount.toFixed(2)}</span>
                    </div>
                </section>

                {/* Checkout form */}
                <section className="checkout-box">
                    <h2>Customer Details</h2>
                    <form onSubmit={submit} noValidate>
                        {[
                            { name: 'customer_name',    label: 'Full Name *',       type: 'text',  placeholder: 'Jane Doe' },
                            { name: 'customer_email',   label: 'Email *',           type: 'email', placeholder: 'jane@example.com' },
                            { name: 'customer_phone',   label: 'Phone',             type: 'tel',   placeholder: '+1 555 000 0000' },
                        ].map(({ name, label, type, placeholder }) => (
                            <div className="form-group" key={name}>
                                <label htmlFor={name}>{label}</label>
                                <input id={name} name={name} type={type}
                                    className={`input${fieldErrors[name] ? ' input-err' : ''}`}
                                    value={form[name]} onChange={change} placeholder={placeholder} />
                                {fieldErrors[name] && <span className="field-err">{fieldErrors[name]}</span>}
                            </div>
                        ))}

                        <div className="form-group">
                            <label htmlFor="shipping_address">Shipping Address *</label>
                            <textarea id="shipping_address" name="shipping_address" rows={3}
                                className={`input textarea${fieldErrors.shipping_address ? ' input-err' : ''}`}
                                value={form.shipping_address} onChange={change}
                                placeholder="123 Main St, City, Country" />
                            {fieldErrors.shipping_address && <span className="field-err">{fieldErrors.shipping_address}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="notes">Order Notes</label>
                            <textarea id="notes" name="notes" rows={2} className="input textarea"
                                value={form.notes} onChange={change} placeholder="Any special instructions…" />
                        </div>

                        {apiError && <div className="error-box">{apiError}</div>}

                        <button type="submit" className="btn btn-primary btn-large w-full" disabled={submitting}>
                            {submitting ? 'Placing Order…' : `Place Order · $${totalAmount.toFixed(2)}`}
                        </button>
                    </form>
                </section>
            </div>
        </div>
    );
}
