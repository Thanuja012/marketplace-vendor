import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { orderAPI } from '../../api';
import { Spinner } from '../../components/UI';

const STATUS_COLORS = { PENDING: 'orange', CONFIRMED: 'blue', SHIPPED: 'purple', DELIVERED: 'green', CANCELLED: 'red' };

export default function OrderDetail() {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getOne(id).then(r => setOrder(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (!order) return <div className="page-container"><p>Order not found.</p></div>;

  return (
    <div className="page-container">
      {location.state?.success && (
        <div className="alert alert-success">🎉 Order placed successfully!</div>
      )}
      <div className="order-detail-header">
        <h1>Order #{order.id}</h1>
        <span className="order-status-badge" style={{ background: STATUS_COLORS[order.status] || 'gray' }}>
          {order.status}
        </span>
      </div>
      <p className="order-date">Placed on {new Date(order.createdAt).toLocaleString()}</p>
      <div className="order-items-table">
        <h3>Items</h3>
        <table>
          <thead>
            <tr><th>Product</th><th>Vendor</th><th>Qty</th><th>Unit Price</th><th>Subtotal</th></tr>
          </thead>
          <tbody>
            {order.items?.map(item => (
              <tr key={item.id}>
                <td>{item.productName}</td>
                <td>{item.vendorName}</td>
                <td>{item.quantity}</td>
                <td>${item.unitPrice?.toFixed(2)}</td>
                <td>${(item.unitPrice * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="order-total-row">
        <strong>Total: ${order.totalAmount?.toFixed(2)}</strong>
      </div>
    </div>
  );
}
