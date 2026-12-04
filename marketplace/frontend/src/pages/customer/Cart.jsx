import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI } from '../../api';
import { Spinner, EmptyState, Toast } from '../../components/UI';

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const fetchCart = () => {
    cartAPI.get().then(r => setCart(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCart(); }, []);

  const updateQty = async (itemId, qty) => {
    if (qty < 1) return;
    try {
      const r = await cartAPI.updateItem(itemId, { productId: 0, quantity: qty });
      setCart(r.data);
    } catch (err) {
      setToast({ msg: err.response?.data?.error || 'Update failed', type: 'error' });
    }
  };

  const removeItem = async (itemId) => {
    try {
      const r = await cartAPI.removeItem(itemId);
      setCart(r.data);
      setToast({ msg: 'Item removed', type: 'success' });
    } catch {
      setToast({ msg: 'Remove failed', type: 'error' });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
      <h1>Shopping Cart</h1>
      {!cart?.items?.length ? <EmptyState message="Your cart is empty. Start shopping!" /> : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.imageUrl || 'https://via.placeholder.com/80'} alt={item.productName} onError={e => e.target.src='https://via.placeholder.com/80'} />
                <div className="cart-item-info">
                  <h4>{item.productName}</h4>
                  <p>${item.unitPrice?.toFixed(2)} each</p>
                </div>
                <div className="quantity-selector">
                  <button onClick={() => updateQty(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, item.quantity + 1)} disabled={item.quantity >= item.availableStock}>+</button>
                </div>
                <span className="cart-item-total">${(item.unitPrice * item.quantity).toFixed(2)}</span>
                <button className="btn-danger-sm" onClick={() => removeItem(item.id)}>✕</button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Items ({cart.items.length})</span><span>${cart.total?.toFixed(2)}</span></div>
            <div className="summary-row total"><span>Total</span><span>${cart.total?.toFixed(2)}</span></div>
            <button className="btn-primary btn-full" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
