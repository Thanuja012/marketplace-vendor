import { useState, useEffect } from 'react';
import { vendorAPI } from '../../api';
import { Spinner, EmptyState, Toast } from '../../components/UI';

const STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
const STATUS_COLORS = { PENDING: 'orange', CONFIRMED: 'blue', SHIPPED: 'purple', DELIVERED: 'green', CANCELLED: 'red' };

export default function VendorOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    vendorAPI.orders().then(r => setOrders(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const res = await vendorAPI.updateOrderStatus(orderId, status);
      setOrders(orders.map(o => o.id === orderId ? res.data : o));
      setToast({ msg: 'Status updated', type: 'success' });
    } catch (err) {
      setToast({ msg: err.response?.data?.error || 'Update failed', type: 'error' });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
      <h1>Vendor Orders</h1>
      {orders.length === 0 ? <EmptyState message="No orders yet." /> : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <span className="order-id">Order #{order.id}</span>
                <span className="order-status" style={{ color: STATUS_COLORS[order.status] }}>{order.status}</span>
              </div>
              <p>Customer: {order.customerName}</p>
              <div className="order-items-mini">
                {order.items?.map(item => (
                  <span key={item.id} className="order-item-tag">{item.productName} ×{item.quantity}</span>
                ))}
              </div>
              <div className="order-card-footer">
                <span className="order-total">${order.totalAmount?.toFixed(2)}</span>
                <select value={order.status} onChange={e => updateStatus(order.id, e.target.value)} className="status-select">
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
