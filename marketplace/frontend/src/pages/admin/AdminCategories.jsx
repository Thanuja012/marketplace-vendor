import { useState, useEffect } from 'react';
import { categoryAPI } from '../../api';
import { Spinner, EmptyState, Toast } from '../../components/UI';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchCategories = () => {
    categoryAPI.getAll().then(r => setCategories(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) await categoryAPI.update(editId, form);
      else await categoryAPI.create(form);
      setForm({ name: '', description: '' });
      setEditId(null);
      setToast({ msg: editId ? 'Category updated' : 'Category created', type: 'success' });
      fetchCategories();
    } catch (err) {
      setToast({ msg: err.response?.data?.error || 'Save failed', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (cat) => {
    setEditId(cat.id);
    setForm({ name: cat.name, description: cat.description || '' });
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await categoryAPI.delete(id);
      setToast({ msg: 'Category deleted', type: 'success' });
      fetchCategories();
    } catch (err) {
      setToast({ msg: err.response?.data?.error || 'Delete failed', type: 'error' });
    }
  };

  return (
    <div className="page-container">
      <Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
      <h1>Categories</h1>
      <div className="form-card">
        <h3>{editId ? 'Edit Category' : 'Add Category'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required placeholder="Category name" />
            </div>
            <div className="form-group">
              <label>Description</label>
              <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Optional description" />
            </div>
          </div>
          <div className="form-actions">
            {editId && <button type="button" className="btn-secondary" onClick={() => { setEditId(null); setForm({ name: '', description: '' }); }}>Cancel</button>}
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : editId ? 'Update' : 'Add Category'}</button>
          </div>
        </form>
      </div>
      {loading ? <Spinner /> : categories.length === 0 ? <EmptyState message="No categories yet." /> : (
        <div className="table-container">
          <table className="data-table">
            <thead><tr><th>ID</th><th>Name</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              {categories.map(c => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{c.description || '—'}</td>
                  <td className="table-actions">
                    <button className="btn-sm" onClick={() => handleEdit(c)}>Edit</button>
                    <button className="btn-sm btn-danger" onClick={() => handleDelete(c.id, c.name)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
