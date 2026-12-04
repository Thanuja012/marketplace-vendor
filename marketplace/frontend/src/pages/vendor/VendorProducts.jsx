import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { vendorAPI, productAPI } from '../../api';
import { Spinner, EmptyState, Toast } from '../../components/UI';

export default function VendorProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const fetchProducts = () => {
    vendorAPI.products().then(r => setProducts(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await productAPI.delete(id);
      setToast({ msg: 'Product deleted', type: 'success' });
      fetchProducts();
    } catch (err) {
      setToast({ msg: err.response?.data?.error || 'Delete failed', type: 'error' });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
      <div className="page-header-row">
        <h1>My Products</h1>
        <Link to="/vendor/products/new" className="btn-primary">+ Add Product</Link>
      </div>
      {products.length === 0 ? <EmptyState message="No products yet. Add your first product!" /> : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td><img src={p.imageUrl || 'https://via.placeholder.com/50'} alt={p.name} className="table-img" onError={e => e.target.src='https://via.placeholder.com/50'} /></td>
                  <td>{p.name}</td>
                  <td>{p.categoryName || '—'}</td>
                  <td>${p.price?.toFixed(2)}</td>
                  <td><span className={p.stock > 0 ? 'stock-ok' : 'stock-low'}>{p.stock}</span></td>
                  <td className="table-actions">
                    <Link to={`/vendor/products/${p.id}/edit`} className="btn-sm">Edit</Link>
                    <button className="btn-sm btn-danger" onClick={() => handleDelete(p.id, p.name)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
