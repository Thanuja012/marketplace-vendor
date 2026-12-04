import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cartAPI } from '../api';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user?.role === 'CUSTOMER') {
      cartAPI.get().then(r => setCartCount(r.data.items?.length || 0)).catch(() => {});
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🛒 MarketPlace</Link>
      </div>
      <div className="navbar-links">
        <Link to="/products">Products</Link>
        {!user && <>
          <Link to="/login">Login</Link>
          <Link to="/register" className="btn-primary">Register</Link>
        </>}
        {user?.role === 'CUSTOMER' && <>
          <Link to="/cart">Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/dashboard">Dashboard</Link>
        </>}
        {user?.role === 'VENDOR' && <>
          <Link to="/vendor/dashboard">Dashboard</Link>
          <Link to="/vendor/products">My Products</Link>
          <Link to="/vendor/orders">Orders</Link>
        </>}
        {user?.role === 'ADMIN' && <>
          <Link to="/admin/dashboard">Admin</Link>
        </>}
        {user && <button onClick={handleLogout} className="btn-logout">Logout ({user.name})</button>}
      </div>
    </nav>
  );
}
