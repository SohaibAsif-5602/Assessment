import { useState, useEffect, useCallback } from 'react';
import { getProducts } from '../api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const CATEGORIES = ['Electronics', 'Furniture', 'Kitchen', 'Footwear'];

export default function HomePage() {
    const [products, setProducts] = useState([]);
    const [meta, setMeta]         = useState(null);
    const [page, setPage]         = useState(1);
    const [search, setSearch]     = useState('');
    const [category, setCategory] = useState('');
    const [loading, setLoading]   = useState(false);
    const [error, setError]       = useState('');

    const load = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getProducts({
                page,
                search:   search   || undefined,
                category: category || undefined,
            });
            setProducts(data.data);
            setMeta(data.meta);
        } catch {
            setError('Failed to load products. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [page, search, category]);

    useEffect(() => { load(); }, [load]);

    const handleSearch = (e) => { setPage(1); setSearch(e.target.value); };
    const handleCat    = (e) => { setPage(1); setCategory(e.target.value); };

    return (
        <div className="container">
            <h1 className="page-title">Products</h1>

            <div className="filters">
                <input
                    type="search"
                    className="input"
                    placeholder="Search products…"
                    value={search}
                    onChange={handleSearch}
                />
                <select className="input select" value={category} onChange={handleCat}>
                    <option value="">All Categories</option>
                    {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>

            {loading && <LoadingSpinner />}
            {error   && <ErrorMessage message={error} onRetry={load} />}

            {!loading && !error && products.length === 0 && (
                <p className="empty">No products found.</p>
            )}

            <div className="product-grid">
                {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>

            {meta && meta.last_page > 1 && (
                <div className="pagination">
                    <button className="btn btn-ghost" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                        ← Prev
                    </button>
                    <span>Page {meta.current_page} of {meta.last_page}</span>
                    <button className="btn btn-ghost" disabled={page >= meta.last_page} onClick={() => setPage((p) => p + 1)}>
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
}
