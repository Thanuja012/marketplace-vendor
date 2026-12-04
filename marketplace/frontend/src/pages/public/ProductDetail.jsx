import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, cartAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import { Spinner, Toast } from '../../components/UI';

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    productAPI.getOne(id)
      .then(r => setProduct(r.data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id]);

  const addToCart = async () => {
    if (!user) { navigate('/login'); return; }
    if (user.role !== 'CUSTOMER') { setToast({ msg: 'Only customers can add to cart', type: 'error' }); return; }
    try {
      await cartAPI.addItem({ productId: product.id, quantity });
      setToast({ msg: 'Added to cart!', type: 'success' });
    } catch (err) {
      setToast({ msg: err.response?.data?.error || 'Failed to add to cart', type: 'error' });
    }
  };

  if (loading) return <Spinner />;
  if (!product) return null;

  return (
    <div className="page-container">
      <Toast message={toast?.msg} type={toast?.type} onClose={() => setToast(null)} />
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.imageUrl || 'https://via.placeholder.com/500x400'} alt={product.name} onError={e => e.target.src='https://via.placeholder.com/500x400'} />
        </div>
        <div className="product-detail-info">
          <span className="product-category">{product.categoryName}</span>
          <h1>{product.name}</h1>
          <p className="product-vendor">Sold by <strong>{product.vendorName}</strong></p>
          <p className="product-description">{product.description}</p>
          <div className="product-price-large">${product.price?.toFixed(2)}</div>
          <div className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </div>
          {product.stock > 0 && (
            <div className="add-to-cart">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button className="btn-primary" onClick={addToCart}>Add to Cart</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
