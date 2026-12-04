import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { vendorAPI } from '../../api';
import { Spinner } from '../../components/UI';
import { useAuth } from '../../context/AuthContext';

export default function VendorDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ products: 0, orders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([vendorAPI.products(), vendorAPI.orders()])
      .then(([p, o]) => setStats({ products: p.data.length, orders: o.data.length }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <div className="dashboard-header">
        <h1>Vendor Dashboard</h1>
        <p>Welcome back, {user?.name}</p>
      </div>
      {loading ? <Spinner /> : (
        <div className="stats-grid">
          <div className="stat-card"><span className="stat-number">{stats.products}</span><span className="stat-label">My Products</span></div>
          <div className="stat-card"><span className="stat-number">{stats.orders}</span><span className="stat-label">Orders</span></div>
        </div>
      )}
      <div className="dashboard-grid">
        <Link to="/vendor/products/new" className="dashboard-card">
          <span className="dashboard-icon">➕</span>
          <h3>Add Product</h3>
          <p>List a new product</p>
        </Link>
        <Link to="/vendor/products" className="dashboard-card">
          <span className="dashboard-icon">📦</span>
          <h3>My Products</h3>
          <p>Manage your inventory</p>
        </Link>
        <Link to="/vendor/orders" className="dashboard-card">
          <span className="dashboard-icon">📋</span>
          <h3>Orders</h3>
          <p>View and update orders</p>
        </Link>
      </div>
    </div>
  );
}
