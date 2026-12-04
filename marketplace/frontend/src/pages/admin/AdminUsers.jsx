import { useState, useEffect } from 'react';
import { adminAPI } from '../../api';
import { Spinner, EmptyState } from '../../components/UI';

const ROLE_COLORS = { ADMIN: '#e74c3c', VENDOR: '#3498db', CUSTOMER: '#27ae60' };

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.users().then(r => setUsers(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <h1>All Users ({users.length})</h1>
      {users.length === 0 ? <EmptyState message="No users found." /> : (
        <div className="table-container">
          <table className="data-table">
            <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className="role-badge" style={{ background: ROLE_COLORS[u.role] }}>{u.role}</span></td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
