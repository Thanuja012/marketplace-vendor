import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function CustomerDashboard() {
  const { user } = useAuth();
  return (
    <div className="page-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}!</h1>
        <p>Manage your orders and shopping activity</p>
      </div>
      <div className="dashboard-grid">
        <Link to="/products" className="dashboard-card">
          <span className="dashboard-icon">🛍️</span>
          <h3>Browse Products</h3>
          <p>Explore our marketplace</p>
        </Link>
        <Link to="/cart" className="dashboard-card">
          <span className="dashboard-icon">🛒</span>
          <h3>My Cart</h3>
          <p>View and manage your cart</p>
        </Link>
        <Link to="/orders" className="dashboard-card">
          <span className="dashboard-icon">📦</span>
          <h3>My Orders</h3>
          <p>Track your order history</p>
        </Link>
      </div>
    </div>
  );
}
