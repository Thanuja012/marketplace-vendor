import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productAPI, categoryAPI } from '../../api';
import { Spinner, Toast } from '../../components/UI';

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' });

  useEffect(() => {
    categoryAPI.getAll().then(r => setCategories(r.data)).catch(() => {});
    if (isEdit) {
      productAPI.getOne(id)
        .then(r => {
          const p = r.data;
          setForm({ name: p.name, description: p.description || '', price: p.price, stock: p.stock, imageUrl: p.imageUrl || '', categoryId: p.categoryId || '' });
        })
        .catch(() => navigate('/vendor/products'))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock), categoryId: form.categoryId || null };
    try {
      if (isEdit) await productAPI.update(id, payload);
      else await productAPI.create(payload);
      navigate('/vendor/products');
    } catch (err) {
      setToast({ msg: err.response?.data?.error || 'Save failed', type: 'error' });
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-container">
      <Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
      <h1>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name *</label>
            <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required placeholder="Product name" />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} placeholder="Product description" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Price ($) *</label>
              <input type="number" step="0.01" min="0" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required placeholder="0.00" />
            </div>
            <div className="form-group">
              <label>Stock *</label>
              <input type="number" min="0" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required placeholder="0" />
            </div>
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})}>
              <option value="">Select category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} placeholder="https://..." />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate('/vendor/products')}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
