import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MarketPlace</h1>
          <p>Discover products from multiple vendors. Shop smarter, shop better.</p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">Browse Products</Link>
            {!user && <Link to="/register" className="btn-secondary">Get Started</Link>}
          </div>
        </div>
      </section>
      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">🏪</span>
          <h3>Multiple Vendors</h3>
          <p>Shop from a wide range of verified vendors all in one place.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔒</span>
          <h3>Secure Shopping</h3>
          <p>Your data is protected with industry-standard security.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">📦</span>
          <h3>Easy Orders</h3>
          <p>Track your orders and manage your purchases effortlessly.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">💼</span>
          <h3>Sell Your Products</h3>
          <p>Register as a vendor and start selling to thousands of customers.</p>
        </div>
      </section>
    </div>
  );
}
