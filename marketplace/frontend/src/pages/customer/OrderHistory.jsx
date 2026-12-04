import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../../api';
import { Spinner, EmptyState } from '../../components/UI';

const STATUS_COLORS = { PENDING: 'orange', CONFIRMED: 'blue', SHIPPED: 'purple', DELIVERED: 'green', CANCELLED: 'red' };

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.myOrders().then(r => setOrders(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <h1>My Orders</h1>
      {orders.length === 0 ? <EmptyState message="No orders yet. Start shopping!" /> : (
        <div className="orders-list">
          {orders.map(order => (
            <Link to={`/orders/${order.id}`} key={order.id} className="order-card">
              <div className="order-card-header">
                <span className="order-id">Order #{order.id}</span>
                <span className="order-status" style={{ color: STATUS_COLORS[order.status] || 'gray' }}>
                  {order.status}
                </span>
              </div>
              <div className="order-card-body">
                <span>{order.items?.length} item(s)</span>
                <span className="order-total">${order.totalAmount?.toFixed(2)}</span>
              </div>
              <div className="order-card-footer">
                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                <span className="link-text">View Details →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
