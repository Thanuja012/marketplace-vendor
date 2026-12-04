import { useState, useEffect } from 'react';
import { productAPI } from '../../api';
import { Spinner, EmptyState } from '../../components/UI';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getAll({}).then(r => setProducts(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <h1>All Products ({products.length})</h1>
      {products.length === 0 ? <EmptyState message="No products found." /> : (
        <div className="table-container">
          <table className="data-table">
            <thead><tr><th>Image</th><th>Name</th><th>Vendor</th><th>Category</th><th>Price</th><th>Stock</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td><img src={p.imageUrl || 'https://via.placeholder.com/50'} alt={p.name} className="table-img" onError={e => e.target.src='https://via.placeholder.com/50'} /></td>
                  <td>{p.name}</td>
                  <td>{p.vendorName}</td>
                  <td>{p.categoryName || '—'}</td>
                  <td>${p.price?.toFixed(2)}</td>
                  <td><span className={p.stock > 0 ? 'stock-ok' : 'stock-low'}>{p.stock}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
