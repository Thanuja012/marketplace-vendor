import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, categoryAPI } from '../../api';
import { Spinner, EmptyState } from '../../components/UI';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoryAPI.getAll().then(r => setCategories(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (search) params.name = search;
    if (categoryId) params.categoryId = categoryId;
    productAPI.getAll(params)
      .then(r => setProducts(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, categoryId]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>All Products</h1>
        <p>Discover products from our vendors</p>
      </div>
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="filter-select">
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      {loading ? <Spinner /> : products.length === 0 ? <EmptyState message="No products found." /> : (
        <div className="product-grid">
          {products.map(p => (
            <Link to={`/products/${p.id}`} key={p.id} className="product-card">
              <div className="product-image">
                <img src={p.imageUrl || 'https://via.placeholder.com/300x200'} alt={p.name} onError={e => e.target.src='https://via.placeholder.com/300x200'} />
              </div>
              <div className="product-info">
                <span className="product-category">{p.categoryName || 'Uncategorized'}</span>
                <h3>{p.name}</h3>
                <p className="product-vendor">by {p.vendorName}</p>
                <div className="product-footer">
                  <span className="product-price">${p.price?.toFixed(2)}</span>
                  <span className={`stock-badge ${p.stock > 0 ? 'in-stock' : 'out-stock'}`}>
                    {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
