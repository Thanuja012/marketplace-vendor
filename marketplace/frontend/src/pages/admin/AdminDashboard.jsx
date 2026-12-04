import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../api';
import { Spinner } from '../../components/UI';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.dashboard().then(r => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <h1>Admin Dashboard</h1>
      {loading ? <Spinner /> : stats && (
        <div className="stats-grid">
          <div className="stat-card"><span className="stat-number">{stats.totalUsers}</span><span className="stat-label">Total Users</span></div>
          <div className="stat-card"><span className="stat-number">{stats.totalVendors}</span><span className="stat-label">Vendors</span></div>
          <div className="stat-card"><span className="stat-number">{stats.totalProducts}</span><span className="stat-label">Products</span></div>
          <div className="stat-card"><span className="stat-number">{stats.totalOrders}</span><span className="stat-label">Orders</span></div>
          <div className="stat-card highlight"><span className="stat-number">${stats.totalSales?.toFixed(2)}</span><span className="stat-label">Total Sales</span></div>
        </div>
      )}
      <div className="dashboard-grid">
        <Link to="/admin/users" className="dashboard-card"><span className="dashboard-icon">👥</span><h3>Users</h3><p>Manage all users</p></Link>
        <Link to="/admin/vendors" className="dashboard-card"><span className="dashboard-icon">🏪</span><h3>Vendors</h3><p>View all vendors</p></Link>
        <Link to="/admin/products" className="dashboard-card"><span className="dashboard-icon">📦</span><h3>Products</h3><p>Monitor all products</p></Link>
        <Link to="/admin/categories" className="dashboard-card"><span className="dashboard-icon">🏷️</span><h3>Categories</h3><p>Manage categories</p></Link>
        <Link to="/admin/orders" className="dashboard-card"><span className="dashboard-icon">📋</span><h3>Orders</h3><p>View all orders</p></Link>
      </div>
    </div>
  );
}
