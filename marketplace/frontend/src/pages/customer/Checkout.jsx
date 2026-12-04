import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI, orderAPI } from '../../api';
import { Spinner, EmptyState } from '../../components/UI';

export default function Checkout() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    cartAPI.get().then(r => setCart(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const placeOrder = async () => {
    setPlacing(true);
    setError('');
    try {
      const res = await orderAPI.checkout();
      navigate(`/orders/${res.data.id}`, { state: { success: true } });
    } catch (err) {
      setError(err.response?.data?.error || 'Checkout failed');
      setPlacing(false);
    }
  };

  if (loading) return <Spinner />;
  if (!cart?.items?.length) return (
    <div className="page-container">
      <EmptyState message="Your cart is empty." />
    </div>
  );

  return (
    <div className="page-container">
      <h1>Checkout</h1>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="checkout-layout">
        <div className="checkout-items">
          <h3>Order Items</h3>
          {cart.items.map(item => (
            <div key={item.id} className="checkout-item">
              <span>{item.productName} × {item.quantity}</span>
              <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Order Total</h3>
          <div className="summary-row total"><span>Total</span><span>${cart.total?.toFixed(2)}</span></div>
          <div className="payment-notice">
            <p>🔒 Simulated checkout — no payment required</p>
          </div>
          <button className="btn-primary btn-full" onClick={placeOrder} disabled={placing}>
            {placing ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
