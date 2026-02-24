import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function OrderConfirmationPage() {
    const { id }                    = useParams();
    const [order, setOrder]         = useState(null);
    const [loading, setLoading]     = useState(true);
    const [error, setError]         = useState('');

    useEffect(() => {
        getOrder(id)
            .then((d) => setOrder(d.data))
            .catch(() => setError('Could not load order details.'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <LoadingSpinner message="Loading order…" />;
    if (error)   return <div className="container"><ErrorMessage message={error} /></div>;
    if (!order)  return null;

    return (
        <div className="container center-col">
            <div className="confirm-icon">✅</div>
            <h1 className="page-title">Order Confirmed!</h1>
            <p className="confirm-sub">
                Thank you, <strong>{order.customer_name}</strong>. Your order has been placed.
            </p>

            <div className="order-card">
                <dl className="order-meta">
                    <div className="meta-row"><dt>Order ID</dt><dd>#{order.id}</dd></div>
                    <div className="meta-row">
                        <dt>Status</dt>
                        <dd><span className={`status-pill status-${order.status}`}>{order.status}</span></dd>
                    </div>
                    <div className="meta-row"><dt>Email</dt><dd>{order.customer_email}</dd></div>
                    <div className="meta-row"><dt>Ship to</dt><dd>{order.shipping_address}</dd></div>
                </dl>

                <h2 className="summary-title">Order Summary</h2>
                <table className="summary-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th className="r">Qty</th>
                            <th className="r">Unit</th>
                            <th className="r">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {order.items.map((item) => (
                            <tr key={item.id}>
                                <td>{item.product?.name ?? `#${item.product_id}`}</td>
                                <td className="r">{item.quantity}</td>
                                <td className="r">${item.unit_price.toFixed(2)}</td>
                                <td className="r">${item.subtotal.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={3} className="r total-lbl">Total</td>
                            <td className="r total-val">${order.total_amount.toFixed(2)}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <Link to="/" className="btn btn-primary">Continue Shopping</Link>
        </div>
    );
}
