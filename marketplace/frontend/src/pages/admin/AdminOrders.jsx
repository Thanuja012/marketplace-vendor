import { useState, useEffect } from 'react';
import { adminAPI } from '../../api';
import { Spinner, EmptyState } from '../../components/UI';

const STATUS_COLORS = {
  PENDING: '#f39c12', CONFIRMED: '#3498db',
  SHIPPED: '#9b59b6', DELIVERED: '#27ae60', CANCELLED: '#e74c3c'
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.orders()
      .then(r => setOrders(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <h1>All Orders ({orders.length})</h1>
      {orders.length === 0 ? (
        <EmptyState message="No orders found." />
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.items?.length}</td>
                  <td>${order.totalAmount?.toFixed(2)}</td>
                  <td>
                    <span
                      className="status-pill"
                      style={{ background: STATUS_COLORS[order.status] || '#999' }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
